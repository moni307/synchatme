import { createFileRoute, Link } from '@tanstack/react-router'
import { useThemeStore } from '@/store/themeStore'
import { useAuthStore } from '@/store/authStore'

export const Route = createFileRoute('/')({
  component: LandingPage,
})

const features = [
  { icon: '💬', title: 'Group Messaging', desc: 'Create and join groups for seamless team communication with real-time messages.' },
  { icon: '🤖', title: 'AI Smart Replies', desc: 'Get intelligent reply suggestions powered by AI to respond faster.' },
  { icon: '😊', title: 'Sentiment Analysis', desc: 'See the emotional tone of messages with automatic sentiment indicators.' },
  { icon: '🔍', title: 'Message Search', desc: 'Find any message instantly with powerful in-chat search functionality.' },
  { icon: '🎙️', title: 'Voice to Text', desc: 'Dictate messages hands-free with built-in voice input support.' },
  { icon: '📎', title: 'File Sharing', desc: 'Share files, images, and documents directly in your group chats.' },
]

function LandingPage() {
  const { isDark, toggle } = useThemeStore()
  const { user } = useAuthStore()

  return (
    <div className="min-h-screen bg-gray-950 text-white overflow-x-hidden">
      {/* Animated background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute top-1/3 -left-40 w-96 h-96 bg-indigo-500/15 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute bottom-0 right-1/3 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />
      </div>

      {/* Nav */}
      <nav className="relative z-10 flex items-center justify-between px-6 py-5 max-w-7xl mx-auto">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-purple-500 to-indigo-500 flex items-center justify-center">
            <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20"><path d="M2 5a2 2 0 012-2h7a2 2 0 012 2v4a2 2 0 01-2 2H9l-3 3v-3H4a2 2 0 01-2-2V5z"/><path d="M15 7v2a4 4 0 01-4 4H9.828l-1.766 1.767c.28.149.599.233.938.233h2l3 3v-3h2a2 2 0 002-2V9a2 2 0 00-2-2h-1z"/></svg>
          </div>
          <span className="font-bold text-xl bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent">SyncChat</span>
        </div>
        <div className="flex items-center gap-3">
          <button onClick={toggle} className="w-9 h-9 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center transition-colors" title="Toggle theme">
            {isDark ? '☀️' : '🌙'}
          </button>
          {user ? (
            <Link to="/dashboard" className="px-5 py-2 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white text-sm font-medium transition-all shadow-lg shadow-purple-500/25">
              Open App →
            </Link>
          ) : (
            <>
              <Link to="/login" className="px-4 py-2 text-sm text-gray-300 hover:text-white transition-colors">Sign In</Link>
              <Link to="/signup" className="px-5 py-2 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white text-sm font-medium transition-all shadow-lg shadow-purple-500/25">
                Get Started
              </Link>
            </>
          )}
        </div>
      </nav>

      {/* Hero */}
      <section className="relative z-10 text-center px-6 pt-20 pb-24 max-w-5xl mx-auto">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-sm mb-8">
          <span className="w-2 h-2 rounded-full bg-purple-400 animate-pulse" />
          AI-Powered Group Messaging Platform
        </div>
        <h1 className="text-5xl sm:text-7xl font-black mb-6 leading-tight">
          Chat Smarter<br />
          <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-indigo-400 bg-clip-text text-transparent">Together</span>
        </h1>
        <p className="text-gray-400 text-lg sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
          SyncChat combines the power of AI with seamless group messaging to transform the way your team communicates. Smart replies, sentiment analysis, and real-time collaboration — all in one place.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link to={user ? "/dashboard" : "/signup"} className="px-8 py-4 rounded-2xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-semibold text-lg transition-all shadow-2xl shadow-purple-500/30 hover:shadow-purple-500/50 hover:scale-105">
            Start for Free →
          </Link>
          <Link to="/login" className="px-8 py-4 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 text-white font-semibold text-lg transition-all hover:scale-105">
            Sign In
          </Link>
        </div>

        {/* Stats */}
        <div className="flex flex-wrap justify-center gap-8 mt-16">
          {[['10K+', 'Active Users'], ['50K+', 'Messages/Day'], ['99.9%', 'Uptime'], ['< 100ms', 'Latency']].map(([val, label]) => (
            <div key={label} className="text-center">
              <div className="text-2xl font-black text-white">{val}</div>
              <div className="text-sm text-gray-500">{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="relative z-10 px-6 py-20 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">Everything you need to communicate</h2>
          <p className="text-gray-400 max-w-xl mx-auto">Powerful features designed to enhance team productivity and bring your conversations to life.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f) => (
            <div key={f.title} className="p-6 rounded-2xl bg-white/5 hover:bg-white/[0.08] border border-white/10 hover:border-purple-500/30 transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/10 group">
              <div className="text-3xl mb-4">{f.icon}</div>
              <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-purple-300 transition-colors">{f.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="relative z-10 px-6 py-20 max-w-4xl mx-auto text-center">
        <div className="p-12 rounded-3xl bg-gradient-to-br from-purple-500/10 to-indigo-500/10 border border-white/10">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">Ready to sync up?</h2>
          <p className="text-gray-400 mb-8">Join thousands of teams using SyncChat to communicate smarter.</p>
          <Link to={user ? "/dashboard" : "/signup"} className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-semibold text-lg transition-all shadow-2xl shadow-purple-500/30 hover:scale-105">
            Get Started Free →
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/10 px-6 py-8 text-center text-gray-600 text-sm">
        <p>© 2024 SyncChat. Built with React & TanStack.</p>
      </footer>
    </div>
  )
}
