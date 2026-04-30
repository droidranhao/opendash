import React, { useState, useMemo } from 'react';
import { 
  Search, 
  Book, 
  Code, 
  Settings as SettingsIcon, 
  Atom, 
  Bird, 
  Wind, 
  Cpu, 
  Layers,
  ChevronLeft,
  ChevronRight,
  Clipboard,
  ExternalLink,
  Plus,
  Terminal,
  Clock
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { MOCK_DOCSETS, MOCK_RESULTS, MOCK_SNIPPETS, Docset, SearchResult, Snippet } from './types.ts';

const iconMap: Record<string, any> = {
  Atom,
  Bird,
  Wind,
  Cpu,
  Code
};

export default function App() {
  const [activeTab, setActiveTab] = useState<'docs' | 'snippets' | 'generator' | 'settings'>('docs');
  const [selectedDocsetId, setSelectedDocsetId] = useState<string | null>(null);
  const [searchText, setSearchText] = useState('');
  const [selectedResult, setSelectedResult] = useState<SearchResult | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  // Search Logic
  const filteredResults = useMemo(() => {
    if (!searchText && !selectedDocsetId) return MOCK_RESULTS;
    
    let base = MOCK_RESULTS;
    if (selectedDocsetId) {
      base = base.filter(r => r.docset_id === selectedDocsetId);
    }
    
    if (searchText) {
      const q = searchText.toLowerCase();
      base = base.filter(r => 
        r.title.toLowerCase().includes(q) || 
        r.content_preview.toLowerCase().includes(q)
      );
    }
    
    return base;
  }, [searchText, selectedDocsetId]);

  return (
    <div className="flex h-screen bg-[#F5F5F5] font-sans overflow-hidden text-[#1A1A1A]">
      {/* Sidebar - Docsets & Category */}
      <motion.aside 
        initial={false}
        animate={{ width: isSidebarOpen ? 200 : 0, opacity: isSidebarOpen ? 1 : 0 }}
        className="bg-[#F2F2F2] border-r border-[#D1D1D1] flex flex-col pt-3"
      >
        <div className="flex gap-2 px-4 py-3 mb-2">
          <div className="w-3 h-3 rounded-full bg-[#FF5F57]"></div>
          <div className="w-3 h-3 rounded-full bg-[#FFBD2E]"></div>
          <div className="w-3 h-3 rounded-full bg-[#28C840]"></div>
        </div>

        <nav className="flex-1 overflow-y-auto space-y-6">
          <div>
            <h3 className="px-4 text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-2">Profiles</h3>
            <div className="space-y-0">
              <SidebarItem 
                icon={Book} 
                label="All Documentation" 
                active={activeTab === 'docs' && selectedDocsetId === null} 
                onClick={() => { setActiveTab('docs'); setSelectedDocsetId(null); }}
              />
              <SidebarItem 
                icon={Plus} 
                label="Generator" 
                active={activeTab === 'generator'} 
                onClick={() => setActiveTab('generator')}
              />
              <SidebarItem 
                icon={Code} 
                label="Snippets" 
                active={activeTab === 'snippets'} 
                onClick={() => setActiveTab('snippets')}
              />
            </div>
          </div>

          <div>
            <h3 className="px-4 text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-2">My Docsets</h3>
            <div className="space-y-0">
              {MOCK_DOCSETS.map(doc => (
                <SidebarItem 
                  key={doc.id}
                  icon={iconMap[doc.icon] || Book} 
                  label={doc.name} 
                  active={selectedDocsetId === doc.id}
                  onClick={() => { setActiveTab('docs'); setSelectedDocsetId(doc.id); }}
                />
              ))}
            </div>
          </div>
        </nav>

        <div className="p-4 border-t border-[#D1D1D1]">
          <SidebarItem 
            icon={SettingsIcon} 
            label="Settings" 
            active={activeTab === 'settings'} 
            onClick={() => setActiveTab('settings')}
          />
        </div>
      </motion.aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col bg-white overflow-hidden">
        {activeTab === 'docs' ? (
          <div className="flex h-full">
            {/* Results List */}
            <div className="w-[320px] border-r border-[#E5E5E5] flex flex-col bg-white">
              <header className="p-3 border-b border-[#E5E5E5]">
                <div className="relative group">
                  <Search size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input 
                    type="text" 
                    placeholder="Search API..." 
                    className="w-full bg-[#F2F2F2] border border-[#D1D1D1] rounded-md py-1 pl-8 pr-3 text-sm focus:bg-white focus:ring-2 focus:ring-blue-500/20 focus:outline-none focus:border-blue-500 transition-all"
                    value={searchText}
                    onChange={(e) => setSearchText(e.target.value)}
                    onKeyDown={(e) => {
                       if (e.key === 'ArrowDown' && filteredResults.length > 0 && !selectedResult) {
                         setSelectedResult(filteredResults[0]);
                       }
                    }}
                  />
                </div>
              </header>

              <div className="flex-1 overflow-y-auto">
                <div className="text-[11px] font-bold text-gray-400 uppercase px-4 py-2 border-b border-gray-50 tracking-wider">Results</div>
                <div className="divide-y divide-gray-100">
                  {filteredResults.length === 0 ? (
                    <div className="p-8 text-center text-gray-400 text-sm">No results found</div>
                  ) : (
                    filteredResults.map(result => (
                      <ResultItem 
                        key={result.id} 
                        result={result} 
                        active={selectedResult?.id === result.id} 
                        onClick={() => setSelectedResult(result)}
                      />
                    ))
                  )}
                </div>
              </div>
            </div>

            {/* Detail View / Viewer */}
            <div className="flex-1 flex flex-col bg-white">
              <header className="h-11 border-b border-gray-100 flex items-center justify-between px-6 bg-white shrink-0">
                <div className="flex items-center gap-4 text-gray-500">
                  <button className="hover:text-gray-800 disabled:opacity-30">
                    <ChevronLeft size={20} strokeWidth={1.5} />
                  </button>
                  <button className="hover:text-gray-800 disabled:opacity-30">
                    <ChevronRight size={20} strokeWidth={1.5} />
                  </button>
                </div>
                <div className="text-[11px] font-medium text-gray-500 uppercase tracking-wide">
                  {selectedResult ? `${selectedResult.docset_id} / ${selectedResult.type} / ${selectedResult.title}` : 'OpenDash'}
                </div>
                <div className="flex items-center gap-2 text-blue-500">
                  <Plus size={18} />
                </div>
              </header>

              <div className="flex-1 overflow-y-auto bg-white p-12">
                <AnimatePresence mode="wait">
                  {selectedResult ? (
                    <motion.article
                      key={selectedResult.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="max-w-3xl mx-auto"
                    >
                      <div className="flex items-center gap-3 mb-6">
                         <span className="bg-blue-100 text-blue-700 px-2 py-0.5 rounded text-xs font-bold uppercase">{selectedResult.docset_id}</span>
                         <h1 className="text-3xl font-bold text-gray-900 tracking-tight">{selectedResult.title}</h1>
                      </div>

                      <div className="prose prose-slate max-w-none">
                        <section className="mb-10">
                          <h2 className="text-xl font-semibold mb-4 border-b pb-2">Overview</h2>
                          <p className="text-gray-600 leading-relaxed text-lg">
                            {selectedResult.content_preview}
                          </p>
                          <p className="mt-4 text-gray-600">
                            This is a managed documentation entry from the <strong>{selectedResult.docset_id}</strong> docset. OpenDash ensures you have offline access to this information with low-latency search.
                          </p>
                        </section>

                        <section className="mb-10">
                          <h2 className="text-xl font-bold text-gray-800 mb-4 border-b border-gray-100 pb-2">Example Usage</h2>
                          <div className="code-block p-5 font-mono text-[13px] text-gray-700 shadow-sm group relative">
                            <button className="absolute right-4 top-4 opacity-0 group-hover:opacity-100 transition-opacity bg-gray-100 hover:bg-gray-200 p-2 rounded">
                              <Clipboard size={14} className="text-gray-500" />
                            </button>
                            <pre className="whitespace-pre-wrap leading-[1.45]">
{`// ${selectedResult.title} usage example
import { ${selectedResult.title} } from '${selectedResult.docset_id}';

function Demo() {
  // Logic involving ${selectedResult.title}
  console.log("Demoing ${selectedResult.title}");
}

export default Demo;`}
                            </pre>
                          </div>
                        </section>

                        <div className="bg-blue-50 border-l-4 border-blue-400 p-4 rounded-r-md">
                          <div className="flex">
                            <div className="flex-shrink-0">
                              <Search size={20} className="text-blue-400" />
                            </div>
                            <div className="ml-3">
                              <p className="text-sm text-blue-700 leading-relaxed">
                                <strong>Note:</strong> Effects only run on the client. They don't run during server rendering.
                              </p>
                            </div>
                          </div>
                        </div>

                        <section>
                          <h2 className="text-xl font-semibold mb-4 border-b pb-2">Related Information</h2>
                          <div className="grid grid-cols-2 gap-4">
                            <div className="p-4 border rounded-xl hover:border-blue-200 transition-colors cursor-pointer group">
                               <div className="flex justify-between items-start mb-2">
                                  <span className="text-xs font-bold text-gray-400 uppercase tracking-wide">Tutorial</span>
                                  <ExternalLink size={12} className="text-gray-300 group-hover:text-blue-400" />
                               </div>
                               <h4 className="font-semibold text-gray-800">Introduction to {selectedResult.docset_id}</h4>
                            </div>
                            <div className="p-4 border rounded-xl hover:border-blue-200 transition-colors cursor-pointer group">
                               <div className="flex justify-between items-start mb-2">
                                  <span className="text-xs font-bold text-gray-400 uppercase tracking-wide">Guide</span>
                                  <ExternalLink size={12} className="text-gray-300 group-hover:text-blue-400" />
                               </div>
                               <h4 className="font-semibold text-gray-800">Advanced {selectedResult.title} patterns</h4>
                            </div>
                          </div>
                        </section>
                      </div>
                    </motion.article>
                  ) : (
                    <div className="h-full flex flex-col items-center justify-center text-gray-300">
                       <div className="w-24 h-24 rounded-full bg-gray-50 flex items-center justify-center mb-6">
                         <Search size={40} />
                       </div>
                       <h2 className="text-xl font-medium text-gray-400">Search to see documentation</h2>
                       <p className="text-sm mt-2">Press <kbd className="bg-gray-100 px-1.5 py-0.5 rounded border border-gray-200 shadow-sm text-gray-500 font-mono text-xs">Cmd + Space</kbd> to search anywhere</p>
                    </div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        ) : activeTab === 'snippets' ? (
          <SnippetManager />
        ) : activeTab === 'generator' ? (
          <DocsetGeneratorView />
        ) : (
          <SettingsView />
        )}
      </main>

      {/* Footer / Status Bar */}
      <footer className="fixed bottom-0 right-0 py-1.5 px-3 bg-white/80 backdrop-blur-md border-t border-gray-100 text-[10px] text-gray-400 flex items-center gap-4 z-50">
        <div className="flex items-center gap-1">
          <Layers size={10} />
          <span>FTS Index: 1,248 items</span>
        </div>
        <div className="flex items-center gap-1">
          <Clock size={10} />
          <span>Last indexed: 2 mins ago</span>
        </div>
      </footer>
    </div>
  );
}

function SidebarItem({ icon: Icon, label, active, onClick }: { icon: any, label: string, active?: boolean, onClick: () => void, key?: any }) {
  const emojiMap: Record<string, string> = {
    'All Documentation': '🌐',
    'Generator': '🏗️',
    'Snippets': '📋',
    'React': '⚛️',
    'Python': '🐍',
    'Tailwind CSS': 'Wind',
    'Swift': 'Bird',
    'Node.js': 'Cpu',
    'Settings': '⚙️'
  };

  return (
    <button 
      onClick={onClick}
      className={`w-full flex items-center gap-2 px-4 py-1.5 text-[13px] transition-all cursor-pointer ${
        active 
          ? 'bg-[#007AFF] text-white' 
          : 'text-gray-700 hover:bg-[#E5E5E5]'
      }`}
    >
      <span className="w-4 text-center mr-0.5">
        {emojiMap[label] || '📄'}
      </span>
      <span className="truncate">{label}</span>
    </button>
  );
}

function DocsetGeneratorView() {
  const [url, setUrl] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState('');

  const handleGenerate = () => {
    if (!url) return;
    setIsGenerating(true);
    setProgress(0);
    setStatus('Starting crawler...');
    
    // Simple mock sequence
    const steps = [
      { p: 10, s: 'Fetching robots.txt...' },
      { p: 30, s: 'Downloading HTML assets...' },
      { p: 55, s: 'Extracting headings for index...' },
      { p: 80, s: 'Building SQLite FTS5 database...' },
      { p: 100, s: 'Docset generated successfully!' }
    ];

    steps.forEach((step, index) => {
      setTimeout(() => {
        setProgress(step.p);
        setStatus(step.s);
        if (index === steps.length - 1) {
          setTimeout(() => setIsGenerating(false), 2000);
        }
      }, (index + 1) * 1500);
    });
  };

  return (
    <div className="h-full flex flex-col p-12 max-w-4xl mx-auto w-full">
      <header className="mb-12">
        <h1 className="text-3xl font-bold tracking-tight text-gray-900 mb-2">Docset Generator</h1>
        <p className="text-gray-500">Convert any documentation website into a high-speed, offline OpenDash docset.</p>
      </header>

      <div className="bg-white border border-gray-200 rounded-2xl p-8 shadow-sm">
        <div className="space-y-6">
          <div>
            <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">Website URL</label>
            <div className="flex gap-3">
              <div className="relative flex-1">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                   <ExternalLink size={16} />
                </div>
                <input 
                  type="text" 
                  placeholder="https://docs.example.com"
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 pl-12 pr-4 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-mono"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  disabled={isGenerating}
                />
              </div>
              <button 
                onClick={handleGenerate}
                disabled={isGenerating || !url}
                className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-200 text-white px-8 rounded-xl font-bold transition-all shadow-lg shadow-blue-600/20 active:scale-95"
              >
                {isGenerating ? 'Generating...' : 'Generate Docset'}
              </button>
            </div>
          </div>

          {isGenerating && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-10 p-6 bg-blue-50/50 rounded-2xl border border-blue-100"
            >
              <div className="flex justify-between items-center mb-4">
                <span className="text-sm font-semibold text-blue-900">{status}</span>
                <span className="text-sm font-bold text-blue-600">{progress}%</span>
              </div>
              <div className="h-2 w-full bg-blue-100 rounded-full overflow-hidden">
                <motion.div 
                  className="h-full bg-blue-600"
                  initial={{ width: '0%' }}
                  animate={{ width: `${progress}%` }}
                />
              </div>
              <div className="mt-4 flex items-center gap-3 text-xs text-blue-600/60 font-medium">
                <div className="w-4 h-4 border-2 border-blue-600/30 border-t-blue-600 rounded-full animate-spin"></div>
                <span>This may take a few minutes depending on the site size...</span>
              </div>
            </motion.div>
          )}

          {!isGenerating && status.includes('successfully') && (
            <motion.div 
               initial={{ opacity: 0, scale: 0.95 }}
               animate={{ opacity: 1, scale: 1 }}
               className="p-4 bg-green-50 border border-green-200 rounded-xl flex items-center gap-3 text-green-700"
            >
               <Plus className="bg-green-600 text-white rounded-full p-0.5" size={16} />
               <span className="text-sm font-medium">New Docset "<strong>{new URL(url).hostname}</strong>" added to your library.</span>
            </motion.div>
          )}

          <div className="grid grid-cols-2 gap-4 mt-8">
            <div className="p-4 rounded-xl border border-gray-100 bg-gray-50/50">
              <h4 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">Scraping Logic</h4>
              <p className="text-xs text-gray-500 leading-relaxed">
                OpenDash uses a recursive crawler to follow internal links up to a depth of 5, ensuring all documentation subpages are captured.
              </p>
            </div>
            <div className="p-4 rounded-xl border border-gray-100 bg-gray-50/50">
              <h4 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">Indexing Pattern</h4>
              <p className="text-xs text-gray-500 leading-relaxed">
                Headings represent searchable keywords. Standard text is indexed for full-text search content retrieval.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ResultItem({ result, active, onClick }: { result: SearchResult, active: boolean, onClick: () => void, key?: any }) {
  return (
    <div 
      onClick={onClick}
      className={`px-4 py-3 cursor-pointer transition-all border-b border-gray-100 ${
        active 
          ? 'bg-[#007AFF] text-white' 
          : 'hover:bg-gray-50'
      }`}
    >
      <div className="flex justify-between items-center">
        <h4 className={`text-[13px] font-medium truncate ${active ? 'text-white' : 'text-gray-800'}`}>
          {result.title}
        </h4>
        <span className={`text-[10px] uppercase font-bold tracking-tight opacity-70 ${active ? 'text-white/80' : 'text-gray-400'}`}>
          {result.type}
        </span>
      </div>
    </div>
  );
}

function SnippetManager() {
  const [snippets, setSnippets] = useState<Snippet[]>(MOCK_SNIPPETS);
  const [editingSnippet, setEditingSnippet] = useState<Partial<Snippet> | null>(null);
  const [isEditorOpen, setIsEditorOpen] = useState(false);

  const saveSnippet = () => {
    if (!editingSnippet?.trigger || !editingSnippet?.content) return;

    if (editingSnippet.id) {
      setSnippets(prev => prev.map(s => s.id === editingSnippet.id ? (editingSnippet as Snippet) : s));
    } else {
      const newSnippet: Snippet = {
        id: Math.random().toString(36).substr(2, 9),
        trigger: editingSnippet.trigger!,
        content: editingSnippet.content!,
        language: editingSnippet.language || 'Plain Text'
      };
      setSnippets(prev => [newSnippet, ...prev]);
    }
    setIsEditorOpen(false);
    setEditingSnippet(null);
  };

  const deleteSnippet = (id: string) => {
    setSnippets(prev => prev.filter(s => s.id !== id));
  };

  return (
    <div className="h-full flex flex-col relative overflow-hidden">
      <div className="flex-1 flex flex-col p-10 max-w-5xl mx-auto w-full overflow-y-auto">
        <header className="flex justify-between items-end mb-10 border-b border-gray-100 pb-8">
          <div>
            <h1 className="text-4xl font-bold tracking-tight text-gray-900 mb-2">My Snippets</h1>
            <p className="text-gray-500">Manage global code templates and text expansion triggers.</p>
          </div>
          <button 
            onClick={() => { setEditingSnippet({ language: 'JavaScript' }); setIsEditorOpen(true); }}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl font-semibold shadow-lg shadow-blue-600/20 transition-all active:scale-95"
          >
            <Plus size={18} />
            <span>New Snippet</span>
          </button>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-10">
          {snippets.map(snippet => (
            <div key={snippet.id} className="bg-white border border-gray-200 rounded-2xl p-6 hover:shadow-xl hover:border-blue-100 transition-all group relative">
              <div className="flex justify-between items-start mb-4">
                <div className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-xs font-bold font-mono tracking-wide">
                  {snippet.trigger}
                </div>
                <div className="flex items-center gap-2">
                  <button 
                    onClick={() => { setEditingSnippet(snippet); setIsEditorOpen(true); }}
                    className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-md transition-colors"
                  >
                    <Plus size={14} className="rotate-45" style={{ transform: 'rotate(0deg)' }} /> {/* Using Plus as Edit icon replacement */}
                    <SettingsIcon size={14} />
                  </button>
                  <button 
                    onClick={() => deleteSnippet(snippet.id)}
                    className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-md transition-colors"
                  >
                    <Plus size={14} className="rotate-45" />
                  </button>
                </div>
              </div>
              <div className="bg-gray-50 rounded-xl p-4 font-mono text-[13px] text-gray-700 border border-gray-100 min-h-[120px] max-h-[200px] overflow-hidden relative">
                <pre className="whitespace-pre-wrap">{snippet.content}</pre>
                <div className="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-gray-50 to-transparent" />
              </div>
              <div className="mt-3 text-[10px] font-bold text-gray-300 uppercase tracking-widest">
                {snippet.language}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Slide-over Editor */}
      <AnimatePresence>
        {isEditorOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setIsEditorOpen(false)}
              className="absolute inset-0 bg-black/20 backdrop-blur-sm z-40"
            />
            <motion.div 
              initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="absolute right-0 inset-y-0 w-[450px] bg-white shadow-2xl border-l border-gray-200 z-50 flex flex-col"
            >
              <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
                <h2 className="text-xl font-bold">{editingSnippet?.id ? 'Edit Snippet' : 'New Snippet'}</h2>
                <button onClick={() => setIsEditorOpen(false)} className="p-2 hover:bg-gray-200 rounded-full transition-colors">
                  <Plus size={20} className="rotate-45" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-8 space-y-8">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Trigger Keyword</label>
                  <input 
                    type="text" 
                    placeholder="e.g. !html"
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 px-4 text-sm font-mono focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                    value={editingSnippet?.trigger || ''}
                    onChange={e => setEditingSnippet(prev => ({ ...prev!, trigger: e.target.value }))}
                  />
                  <p className="text-[10px] text-gray-400">This word will be replaced automatically as you type.</p>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Language</label>
                  <select 
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 px-4 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                    value={editingSnippet?.language || 'Plain Text'}
                    onChange={e => setEditingSnippet(prev => ({ ...prev!, language: e.target.value }))}
                  >
                    <option>JavaScript</option>
                    <option>TypeScript</option>
                    <option>Python</option>
                    <option>HTML</option>
                    <option>CSS</option>
                    <option>Plain Text</option>
                  </select>
                </div>

                <div className="space-y-2 flex-1 flex flex-col">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Code Content</label>
                  <textarea 
                    placeholder="Enter your snippet content..."
                    className="flex-1 w-full bg-gray-50 border border-gray-200 rounded-xl py-4 px-4 text-[13px] font-mono focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all resize-none min-h-[300px]"
                    value={editingSnippet?.content || ''}
                    onChange={e => setEditingSnippet(prev => ({ ...prev!, content: e.target.value }))}
                  />
                </div>
              </div>

              <div className="p-6 border-t border-gray-100 bg-gray-50/50 flex gap-4">
                <button 
                  onClick={() => setIsEditorOpen(false)}
                  className="flex-1 py-3 border border-gray-200 rounded-xl font-bold text-gray-600 hover:bg-gray-100 transition-colors"
                >
                  Cancel
                </button>
                <button 
                  onClick={saveSnippet}
                  className="flex-1 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold shadow-lg shadow-blue-600/20 transition-all active:scale-95"
                >
                  Save Snippet
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

function SettingsView() {
  return (
    <div className="h-full p-12 max-w-3xl mx-auto w-full">
      <h1 className="text-3xl font-bold mb-10">App Settings</h1>
      
      <div className="space-y-12">
        <section>
          <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-6">General</h3>
          <div className="space-y-4">
            <SettingRow 
              label="Global Shortcut" 
              value="Option + Space"
              action="Change..."
            />
            <SettingRow 
              label="Theme" 
              value="System Default"
              action="Switch"
            />
          </div>
        </section>

        <section>
          <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-6">Database</h3>
          <div className="space-y-4">
            <SettingRow 
              label="Docset Directory" 
              value="~/Library/Application Support/OpenDash/Docsets"
              action="Browse"
            />
            <div className="flex items-center justify-between p-4 bg-blue-50/50 rounded-xl border border-blue-100">
               <div>
                 <h4 className="font-semibold text-blue-900">Index Update</h4>
                 <p className="text-sm text-blue-700 opacity-70">Last update: 2 hours ago. 1.2GB total space used.</p>
               </div>
               <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-blue-700 transition shadow-md shadow-blue-600/10">Re-index All</button>
            </div>
          </div>
        </section>

        <section>
          <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-6">Native Integration</h3>
          <p className="text-sm text-gray-500 mb-4 bg-orange-50 p-4 rounded-lg border border-orange-100 flex items-start gap-3">
             <span className="text-orange-500 mt-0.5 font-bold">!</span>
             <span>For global text expansion and snippet injection, please ensure <strong>Accessibility Permissions</strong> are granted in macOS System Settings.</span>
          </p>
        </section>
      </div>
    </div>
  );
}

function SettingRow({ label, value, action }: { label: string, value: string, action: string }) {
  return (
    <div className="flex items-center justify-between py-2 border-b border-gray-100">
      <div>
        <h4 className="text-sm font-semibold text-gray-800">{label}</h4>
        <p className="text-xs text-gray-400">{value}</p>
      </div>
      <button className="text-xs font-bold text-blue-600 hover:text-blue-700 px-3 py-1 bg-blue-50 rounded-full transition-colors">{action}</button>
    </div>
  );
}
