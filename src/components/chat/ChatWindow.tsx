import { useEffect, useRef, useState, useCallback } from 'react'
import { useChatStore } from '@/store/chatStore'
import { useAuthStore } from '@/store/authStore'
import { MessageBubble } from './MessageBubble'
import { MessageInput } from './MessageInput'
import { TypingIndicator } from './TypingIndicator'
import { Avatar } from '@/components/ui/Avatar'
import { cn } from '@/utils/cn'

export function ChatWindow({ onOpenSidebar }: { onOpenSidebar?: () => void }) {
  const { groups, activeGroupId, sendMessage, typingUsers, setTyping, removeMember } = useChatStore()
  const { user } = useAuthStore()
  const [search, setSearch] = useState('')
  const [showSearch, setShowSearch] = useState(false)
  const [showMembers, setShowMembers] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const group = groups.find(g => g.id === activeGroupId)
  const typing = activeGroupId ? (typingUsers[activeGroupId] || []).filter(n => n !== user?.name) : []

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [group?.messages.length, typing.length])

  const handleSend = useCallback((content: string, type: 'text' | 'file' = 'text', fileName?: string) => {
    if (!activeGroupId || !user) return
    sendMessage(activeGroupId, { userId: user.id, userName: user.name, userAvatar: user.avatar, content, type, fileName })
    // Simulate bot reply
    const botNames = group?.members.filter(m => m.id !== user.id) || []
    if (botNames.length > 0) {
      const bot = botNames[Math.floor(Math.random() * botNames.length)]
      setTimeout(() => {
        setTyping(activeGroupId, bot.name, true)
        setTimeout(() => {
          setTyping(activeGroupId, bot.name, false)
          const replies = ['Got it! 👍', 'Thanks for the update!', 'Interesting point 🤔', 'Let me check on that', 'Sounds good!', 'I agree with that 💯']
          sendMessage(activeGroupId, { userId: bot.id, userName: bot.name, userAvatar: bot.avatar, content: replies[Math.floor(Math.random() * replies.length)], type: 'text' })
        }, 1500 + Math.random() * 1000)
      }, 500)
    }
  }, [activeGroupId, user, group, sendMessage, setTyping])

  const handleTyping = useCallback((isTyping: boolean) => {
    if (!activeGroupId || !user) return
    setTyping(activeGroupId, user.name, isTyping)
  }, [activeGroupId, user, setTyping])

  const filteredMessages = search
    ? (group?.messages || []).filter(m => m.content.toLowerCase().includes(search.toLowerCase()))
    : (group?.messages || [])

  if (!group) {
    return (
      <div className="flex-1 flex items-center justify-center bg-gray-950/50">
        <div className="text-center space-y-4">
          {onOpenSidebar && (
            <button onClick={onOpenSidebar} className="mb-6 flex items-center gap-2 text-gray-400 hover:text-white transition-colors mx-auto">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
              Open Groups
            </button>
          )}
          <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-purple-500/20 to-indigo-500/20 border border-purple-500/20 flex items-center justify-center mx-auto">
            <svg className="w-10 h-10 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>
          </div>
          <h3 className="text-xl font-semibold text-white">Select a group to start chatting</h3>
          <p className="text-gray-500 text-sm">Choose a group from the sidebar or create a new one</p>
        </div>
      </div>
    )
  }

  const isAdmin = group.members.find(m => m.id === user?.id)?.isAdmin

  return (
    <div className="flex-1 flex flex-col min-h-0 bg-gray-950/30">
      {/* Header */}
      <div className="flex items-center gap-3 px-4 py-3 border-b border-white/10 bg-gray-900/50 backdrop-blur-sm flex-shrink-0">
        {onOpenSidebar && (
          <button onClick={onOpenSidebar} className="text-gray-400 hover:text-white transition-colors mr-1 md:hidden">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
          </button>
        )}
        <div className={cn('w-10 h-10 rounded-xl bg-gradient-to-br flex items-center justify-center text-sm font-bold text-white flex-shrink-0', group.color)}>
          {group.avatar}
        </div>
        <div className="flex-1 min-w-0">
          <h2 className="font-semibold text-white truncate">{group.name}</h2>
          <p className="text-xs text-gray-500">{group.members.length} members · {group.members.filter(m => m.status === 'online').length} online</p>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={() => setShowSearch(v => !v)} className={cn('p-2 rounded-xl transition-colors', showSearch ? 'bg-purple-500/20 text-purple-400' : 'text-gray-400 hover:text-white hover:bg-white/10')}>
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
          </button>
          <button onClick={() => setShowMembers(v => !v)} className={cn('p-2 rounded-xl transition-colors', showMembers ? 'bg-purple-500/20 text-purple-400' : 'text-gray-400 hover:text-white hover:bg-white/10')}>
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
          </button>
        </div>
      </div>

      {/* Search bar */}
      {showSearch && (
        <div className="px-4 py-2 border-b border-white/10 bg-gray-900/30">
          <input
            autoFocus
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search messages..."
            className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500/50"
          />
        </div>
      )}

      <div className="flex-1 flex min-h-0">
        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {filteredMessages.length === 0 && (
            <div className="text-center py-12 text-gray-500">
              {search ? 'No messages match your search' : 'No messages yet. Start the conversation!'}
            </div>
          )}
          {filteredMessages.map((msg, i) => (
            <MessageBubble
              key={msg.id}
              message={msg}
              isOwn={msg.userId === user?.id}
              showSmartReplies={i === filteredMessages.length - 1}
              onReply={handleSend}
            />
          ))}
          <TypingIndicator users={typing} />
          <div ref={messagesEndRef} />
        </div>

        {/* Members panel */}
        {showMembers && (
          <div className="w-64 border-l border-white/10 bg-gray-900/50 p-4 overflow-y-auto flex-shrink-0">
            <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-3">Members ({group.members.length})</h3>
            <div className="space-y-2">
              {group.members.map(member => (
                <div key={member.id} className="flex items-center justify-between gap-2 p-2 rounded-xl hover:bg-white/5 group">
                  <div className="flex items-center gap-2 min-w-0">
                    <Avatar initials={member.avatar} status={member.status} size="sm" />
                    <div className="min-w-0">
                      <p className="text-sm text-white truncate">{member.name}</p>
                      {member.isAdmin && <span className="text-xs text-purple-400">Admin</span>}
                    </div>
                  </div>
                  {isAdmin && member.id !== user?.id && (
                    <button onClick={() => removeMember(group.id, member.id)} className="opacity-0 group-hover:opacity-100 text-xs text-red-400 hover:text-red-300 transition-all flex-shrink-0" title="Remove">
                      ✕
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Input */}
      <div className="p-4 border-t border-white/10 bg-gray-900/50 flex-shrink-0">
        <MessageInput onSend={handleSend} onTyping={handleTyping} />
      </div>
    </div>
  )
}
