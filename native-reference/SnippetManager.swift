import Cocoa
import ApplicationServices

/// Global Snippet Manager for macOS.
/// Requires Accessibility permissions.
class SnippetManager {
    static let shared = SnippetManager()
    
    // In production, load these from local JSON or CoreData
    private var snippets: [String: String] = [
        "!html": "<!DOCTYPE html>\n<html>\n<body>\n  <h1>Hello</h1>\n</body>\n</html>",
        "!react": "import React from 'react';\n\nexport default function Component() {\n  return <div></div>;\n}"
    ]

    func startListening() {
        // Accessibility check must be passed first
        NSEvent.addGlobalMonitorForEvents(matching: .keyDown) { [weak self] event in
            // Basic logic: Accumulate a buffer and check for trigger suffix
            print("Key tracked: \(event.characters ?? "")")
        }
    }

    /// The "Magic" injection logic
    func injectSnippet(trigger: String, content: String) {
        let source = CGEventSource(stateID: .hidSystemState)
        
        // 1. Delete the trigger word
        for _ in 0..<trigger.count {
            let delDown = CGEvent(keyboardEventSource: source, virtualKey: 0x33, keyDown: true)
            let delUp = CGEvent(keyboardEventSource: source, virtualKey: 0x33, keyDown: false)
            delDown?.post(tap: .cghidEventTap)
            delUp?.post(tap: .cghidEventTap)
        }

        // 2. Put content on clipboard
        NSPasteboard.general.clearContents()
        NSPasteboard.general.setString(content, forType: .string)
        
        // 3. Command + V
        let vDown = CGEvent(keyboardEventSource: source, virtualKey: 0x09, keyDown: true)
        vDown?.flags = .maskCommand
        vDown?.post(tap: .cghidEventTap)
        
        let vUp = CGEvent(keyboardEventSource: source, virtualKey: 0x09, keyDown: false)
        vUp?.post(tap: .cghidEventTap)
    }
}
