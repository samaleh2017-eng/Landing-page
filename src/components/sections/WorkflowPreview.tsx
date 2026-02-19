import {
  ChevronLeft,
  ChevronRight,
  Search,
  Share2,
  Plus,
  Clock,
  Sparkles,
  Settings,
  Inbox,
  LayoutDashboard,
  Workflow,
  Puzzle,
  Mail,
} from "lucide-react";

export function WorkflowPreview() {
  return (
    <div className="w-full max-w-6xl mx-auto mt-16 scroll-reveal">
      <div className="rounded-2xl border border-white/10 bg-[#07070A] shadow-2xl shadow-black/50 overflow-hidden">
        {/* Window Chrome */}
        <div className="flex items-center justify-between px-4 py-3 bg-[#0c0c10] border-b border-white/5">
          <div className="flex items-center gap-3">
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-[#ff5f57]" />
              <div className="w-3 h-3 rounded-full bg-[#febc2e]" />
              <div className="w-3 h-3 rounded-full bg-[#28c840]" />
            </div>
            <div className="flex items-center gap-1 ml-3 text-zinc-500">
              <ChevronLeft size={14} />
              <ChevronRight size={14} />
            </div>
          </div>
          <div className="flex items-center gap-2 bg-zinc-900/80 rounded-full px-3 py-1.5">
            <span className="text-[10px] font-medium bg-sky-500/20 text-sky-400 px-1.5 py-0.5 rounded">Prod</span>
            <span className="text-xs text-zinc-400">nexus.ai / builder</span>
          </div>
          <div className="flex items-center gap-2 text-zinc-500">
            <Search size={14} />
            <Share2 size={14} />
            <Plus size={14} />
          </div>
        </div>

        <div className="flex min-h-[500px] md:min-h-[560px]">
          {/* Left Sidebar */}
          <div className="hidden md:flex flex-col w-50 border-r border-white/5 bg-[#07070A] shrink-0">
            <div className="p-4 space-y-4">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-sky-400 to-indigo-500 flex items-center justify-center">
                  <svg width="12" height="12" viewBox="0 0 14 14" fill="none">
                    <path d="M7 1L12 4.5V9.5L7 13L2 9.5V4.5L7 1Z" fill="white" fillOpacity="0.9" />
                  </svg>
                </div>
                <span className="text-sm font-semibold text-white">Looper</span>
              </div>
              <div className="flex items-center gap-2 bg-white/5 rounded-lg px-2.5 py-1.5 text-xs text-zinc-500">
                <Search size={12} />
                <span>Search</span>
                <span className="ml-auto text-[10px] text-zinc-600 bg-white/5 px-1.5 py-0.5 rounded">⌘K</span>
              </div>
            </div>

            <div className="px-3 space-y-1">
              <p className="text-[10px] uppercase tracking-wider text-zinc-600 px-2 mb-2">Workspace</p>
              <a href="#" className="flex items-center gap-2 px-2 py-1.5 rounded-lg text-xs text-zinc-400 hover:bg-white/5 transition">
                <LayoutDashboard size={14} />
                Overview
              </a>
              <a href="#" className="flex items-center gap-2 px-2 py-1.5 rounded-lg text-xs text-zinc-400 hover:bg-white/5 transition">
                <Inbox size={14} />
                Inbox
                <span className="ml-auto text-[10px] bg-sky-500/20 text-sky-400 px-1.5 py-0.5 rounded-full">4</span>
              </a>
            </div>

            <div className="px-3 mt-4 space-y-1">
              <p className="text-[10px] uppercase tracking-wider text-zinc-600 px-2 mb-2">Automation</p>
              <a href="#" className="flex items-center gap-2 px-2 py-1.5 rounded-lg text-xs text-white bg-white/5 border-l-2 border-sky-400">
                <Workflow size={14} />
                Workflows
              </a>
              <a href="#" className="flex items-center gap-2 px-2 py-1.5 rounded-lg text-xs text-zinc-400 hover:bg-white/5 transition">
                <Puzzle size={14} />
                Integrations
              </a>
              <a href="#" className="flex items-center gap-2 px-2 py-1.5 rounded-lg text-xs text-zinc-400 hover:bg-white/5 transition">
                <Settings size={14} />
                Settings
              </a>
            </div>

            <div className="mt-auto p-4 border-t border-white/5">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-full bg-gradient-to-br from-sky-400 to-indigo-500 flex items-center justify-center text-[10px] font-bold text-white">
                  SJ
                </div>
                <div>
                  <p className="text-xs text-white">Sarah Jenkins</p>
                  <p className="text-[10px] text-zinc-500">sarah@nexus.ai</p>
                </div>
              </div>
            </div>
          </div>

          {/* Main Canvas */}
          <div className="flex-1 flex flex-col min-w-0">
            {/* Toolbar */}
            <div className="flex items-center justify-between px-4 py-2.5 border-b border-white/5">
              <div className="flex items-center gap-2 text-xs">
                <span className="text-zinc-500">Workflows</span>
                <span className="text-zinc-600">/</span>
                <span className="text-white">Customer Onboarding v2</span>
              </div>
              <div className="flex items-center gap-2">
                <button className="text-xs px-3 py-1.5 rounded-lg bg-white/5 text-zinc-400 hover:text-white transition">
                  Test run
                </button>
                <button className="text-xs px-3 py-1.5 rounded-lg bg-sky-500 text-white hover:bg-sky-400 transition">
                  Deploy
                </button>
              </div>
            </div>

            {/* Canvas Area */}
            <div
              className="flex-1 relative overflow-hidden"
              style={{
                backgroundImage: "radial-gradient(rgba(255,255,255,0.08) 1px, transparent 1px)",
                backgroundSize: "26px 26px",
              }}
            >
              {/* SVG Connections */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <marker id="arrowhead" markerWidth="6" markerHeight="4" refX="5" refY="2" orient="auto">
                    <polygon points="0 0, 6 2, 0 4" fill="rgba(56,189,248,0.4)" />
                  </marker>
                </defs>
                {/* Trigger → Send email */}
                <path d="M 200 130 C 260 130, 280 80, 340 80" stroke="rgba(56,189,248,0.15)" strokeWidth="1.5" fill="none" markerEnd="url(#arrowhead)" />
                {/* Trigger → Wait */}
                <path d="M 200 130 C 260 130, 280 200, 340 200" stroke="rgba(56,189,248,0.15)" strokeWidth="1.5" fill="none" markerEnd="url(#arrowhead)" />
                {/* Send email → Add tag */}
                <path d="M 530 80 C 590 80, 600 100, 660 100" stroke="rgba(56,189,248,0.15)" strokeWidth="1.5" fill="none" markerEnd="url(#arrowhead)" />
                {/* Wait → Check activity */}
                <path d="M 530 200 C 590 200, 600 190, 660 190" stroke="rgba(56,189,248,0.15)" strokeWidth="1.5" fill="none" markerEnd="url(#arrowhead)" />
              </svg>

              {/* Workflow Nodes */}
              <div className="relative w-full h-full min-h-[360px] md:min-h-[420px]">
                <div className="absolute inset-0 scale-[0.55] sm:scale-[0.65] md:scale-[0.75] lg:scale-90 xl:scale-100 origin-top-left">
                  {/* Node 1: Trigger */}
                  <div className="absolute left-[50px] top-[80px] w-[170px]">
                    <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-3 shadow-lg hover:border-sky-400/40 transition group">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-5 h-5 rounded-md bg-sky-500/20 flex items-center justify-center">
                          <Mail size={10} className="text-sky-400" />
                        </div>
                        <span className="text-[10px] text-sky-400 font-medium">Trigger</span>
                      </div>
                      <p className="text-xs font-medium text-white mb-1">New subscriber</p>
                      <div className="flex items-center gap-1">
                        <span className="text-[9px] text-zinc-500">Source:</span>
                        <span className="text-[9px] text-zinc-400">Newsletter / Main</span>
                      </div>
                      <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 w-2.5 h-2.5 rounded-full bg-sky-400 border-2 border-[#07070A]" />
                    </div>
                  </div>

                  {/* Node 2: Send email */}
                  <div className="absolute left-[340px] top-[30px] w-[200px]">
                    <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-3 shadow-lg hover:border-sky-400/40 transition group">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-5 h-5 rounded-md bg-violet-500/20 flex items-center justify-center">
                          <Mail size={10} className="text-violet-400" />
                        </div>
                        <span className="text-[10px] text-violet-400 font-medium">Action</span>
                        <span className="ml-auto text-[8px] bg-emerald-500/20 text-emerald-400 px-1.5 py-0.5 rounded">AI drafted</span>
                      </div>
                      <p className="text-xs font-medium text-white mb-1">Send email</p>
                      <p className="text-[9px] text-zinc-500 truncate">Subject: Welcome to the platform</p>
                      <div className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-violet-400 border-2 border-[#07070A]" />
                      <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 w-2.5 h-2.5 rounded-full bg-violet-400 border-2 border-[#07070A]" />
                    </div>
                  </div>

                  {/* Node 3: Wait */}
                  <div className="absolute left-[340px] top-[170px] w-[200px]">
                    <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-3 shadow-lg hover:border-sky-400/40 transition group">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-5 h-5 rounded-md bg-amber-500/20 flex items-center justify-center">
                          <Clock size={10} className="text-amber-400" />
                        </div>
                        <span className="text-[10px] text-amber-400 font-medium">Logic</span>
                      </div>
                      <p className="text-xs font-medium text-white mb-1">Wait</p>
                      <p className="text-sm font-mono text-sky-300">24h</p>
                      <div className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-amber-400 border-2 border-[#07070A]" />
                      <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 w-2.5 h-2.5 rounded-full bg-amber-400 border-2 border-[#07070A]" />
                    </div>
                  </div>

                  {/* Node 4: Add tag */}
                  <div className="absolute left-[660px] top-[50px] w-[180px]">
                    <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-3 shadow-lg hover:border-sky-400/40 transition group">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-5 h-5 rounded-md bg-emerald-500/20 flex items-center justify-center">
                          <Sparkles size={10} className="text-emerald-400" />
                        </div>
                        <span className="text-[10px] text-emerald-400 font-medium">Integration</span>
                      </div>
                      <p className="text-xs font-medium text-white mb-1">Add tag</p>
                      <span className="text-[9px] bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded-full">Onboarded</span>
                      <div className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-emerald-400 border-2 border-[#07070A]" />
                    </div>
                  </div>

                  {/* Node 5: Check activity */}
                  <div className="absolute left-[660px] top-[160px] w-[180px]">
                    <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-3 shadow-lg hover:border-sky-400/40 transition group">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-5 h-5 rounded-md bg-blue-500/20 flex items-center justify-center">
                          <Sparkles size={10} className="text-blue-400" />
                        </div>
                        <span className="text-[10px] text-blue-400 font-medium">Condition</span>
                      </div>
                      <p className="text-xs font-medium text-white mb-1">Check activity</p>
                      <div className="flex items-center gap-1">
                        <span className="text-[9px] text-zinc-500">If:</span>
                        <span className="text-[9px] text-zinc-300">Clicked link</span>
                      </div>
                      <div className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-blue-400 border-2 border-[#07070A]" />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Status Bar */}
            <div className="flex items-center justify-between px-4 py-2 border-t border-white/5 text-[10px]">
              <div className="flex items-center gap-3">
                <span className="text-zinc-500">Runs</span>
                <span className="text-zinc-400">Success rate <span className="text-emerald-400">99.2%</span></span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-zinc-500">Last run: 2m ago</span>
                <span className="flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  <span className="text-emerald-400">Operational</span>
                </span>
              </div>
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="hidden lg:flex flex-col w-72 border-l border-white/5 bg-[#07070A] shrink-0">
            <div className="p-4 border-b border-white/5">
              <p className="text-sm font-medium text-white">Send email</p>
              <p className="text-[10px] text-zinc-500 mt-0.5">Node &bull; Action</p>
            </div>

            <div className="p-4 space-y-3 border-b border-white/5">
              <div className="flex items-center gap-2">
                <Sparkles size={12} className="text-sky-400" />
                <span className="text-[10px] text-sky-400 font-medium">AI Assistant</span>
              </div>
              <div className="bg-white/5 rounded-lg p-2">
                <p className="text-[10px] text-zinc-500 mb-2">Describe changes...</p>
                <textarea
                  readOnly
                  className="w-full bg-transparent text-[10px] text-zinc-300 resize-none outline-none h-12"
                  defaultValue="Make the subject line more personalized based on subscriber's name"
                />
              </div>
              <button className="w-full text-[10px] py-1.5 rounded-lg bg-sky-500 text-white">Apply</button>
            </div>

            <div className="p-4 space-y-3 border-b border-white/5">
              <p className="text-[10px] text-zinc-500 uppercase tracking-wider">Config</p>
              <div className="space-y-2">
                <div>
                  <p className="text-[9px] text-zinc-500 mb-1">Subject</p>
                  <div className="bg-white/5 rounded-md px-2 py-1.5 text-[10px] text-zinc-300">
                    Welcome to the platform
                  </div>
                </div>
                <div>
                  <p className="text-[9px] text-zinc-500 mb-1">From</p>
                  <div className="bg-white/5 rounded-md px-2 py-1.5 text-[10px] text-zinc-300">
                    team@nexus.ai
                  </div>
                </div>
              </div>
              <div className="flex gap-2">
                <button className="flex-1 text-[10px] py-1.5 rounded-lg bg-white/5 text-zinc-400">Preview</button>
                <button className="flex-1 text-[10px] py-1.5 rounded-lg bg-white/5 text-zinc-400">Variables</button>
              </div>
            </div>

            <div className="mt-auto p-4 border-t border-white/5">
              <div className="flex items-center justify-between text-[10px]">
                <span className="text-amber-400">1 warning</span>
                <span className="text-zinc-500">Nodes: 14</span>
                <span className="text-zinc-500">~550ms</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
