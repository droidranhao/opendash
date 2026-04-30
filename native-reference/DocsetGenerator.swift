import Foundation
import WebKit

/// Docset Generator Service.
/// Handles crawling documentation websites and converting them to Dash-compatible docsets.
class DocsetGenerator: NSObject, WKNavigationDelegate {
    private var webView: WKWebView!
    private var urlQueue: [URL] = []
    private var processedUrls: Set<URL> = []
    private var currentDepth = 0
    private let maxDepth = 5

    override init() {
        super.init()
        let config = WKWebViewConfiguration()
        self.webView = WKWebView(frame: .zero, configuration: config)
        self.webView.navigationDelegate = self
    }

    /// Entry point for generation
    func startGenerating(rootUrl: URL) {
        urlQueue.append(rootUrl)
        processNextUrl()
    }

    private func processNextUrl() {
        guard let nextUrl = urlQueue.first else {
            finalizeDocset()
            return
        }
        urlQueue.removeFirst()
        processedUrls.insert(nextUrl)

        // Load page to scrape internal links
        webView.load(URLRequest(url: nextUrl))
    }

    // WKNavigationDelegate: Called when page finish loading
    func webView(_ webView: WKWebView, didFinish navigation: WKNavigation!) {
        webView.evaluateJavaScript("Array.from(document.querySelectorAll('a')).map(a => a.href)") { [weak self] (result, error) in
            guard let self = self, let links = result as? [String] else { return }
            
            for link in links {
                if let url = URL(string: link), 
                   self.isInternal(url: url), 
                   !self.processedUrls.contains(url) {
                    self.urlQueue.append(url)
                }
            }

            // Extract content for indexing
            self.scrapePageContent()
            self.processNextUrl()
        }
    }

    private func scrapePageContent() {
        webView.evaluateJavaScript("""
            ({
                title: document.querySelector('h1')?.innerText || 'Untitled',
                content: document.querySelector('article, main, .content')?.innerText || ''
            })
        """) { (result, error) in
            guard let data = result as? [String: String] else { return }
            
            // Send to SearchManager for indexing
            SearchManager.shared.dbQueue.write { db in
                try! db.execute(sql: "INSERT INTO doc_index(title, content, path, docset_id) VALUES (?, ?, ?, ?)", 
                               arguments: [data["title"], data["content"], self.webView.url?.path, "generated"])
            }
        }
    }

    private func isInternal(url: URL) -> Bool {
        // Logic to check if URL belongs to the same domain
        return true 
    }

    private func finalizeDocset() {
        print("Docset generation complete.")
        // Additional packaging logic (generating Info.plist, etc.) goes here
    }
}
