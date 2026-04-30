import Foundation
import GRDB

/// Pro-level Search Engine using SQLite FTS5.
/// This is the "Brain" of the macOS app.
class SearchManager {
    static let shared = SearchManager()
    var dbQueue: DatabaseQueue!

    init() {
        setupDatabase()
    }

    private func setupDatabase() {
        // Shared directory for the database
        let path = NSSearchPathForDirectoriesInDomains(.applicationSupportDirectory, .userDomainMask, true).first! + "/opendash.db"
        dbQueue = try! DatabaseQueue(path: path)

        try! dbQueue.write { db in
            // Schema designed for speed
            try db.execute(sql: "CREATE VIRTUAL TABLE IF NOT EXISTS doc_index USING fts5(title, content, path, docset_id)")
        }
    }

    /// Full-Text Search with ranking
    func search(query: String, docsetId: String? = nil) -> [SearchResult] {
        return try! dbQueue.read { db in
            var sql = "SELECT title, path, docset_id FROM doc_index WHERE doc_index MATCH ? "
            if let id = docsetId {
                sql += " AND docset_id = '\(id)'"
            }
            sql += " ORDER BY rank LIMIT 100"
            
            let rows = try Row.fetchAll(db, sql: sql, arguments: [query])
            return rows.map { SearchResult(title: $0["title"], path: $0["path"], docsetId: $0["docset_id"]) }
        }
    }
}

struct SearchResult: Identifiable, Hashable {
    let id = UUID()
    let title: String
    let path: String
    let docsetId: String
}
