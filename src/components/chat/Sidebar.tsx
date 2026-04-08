import { useState } from 'react'
import { useChatStore } from '@/store/chatStore'
import { useAuthStore } from '@/store/authStore'
import { Avatar } from '@/components/ui/Avatar'
import { GroupModal } from './GroupModal'
import { cn } from '@/utils/cn'

export function Sidebar({ onSelectGroup, mobile, onClose }: { onSelectGroup?: () => void; mobile?: boolean; onClose?: () => void }) {
  const { groups, activeGroupId, setActiveGroup } = useChatStore()
  const { user, logout } = useAuthStore()
  const [showModal, setShowModal] = useState(false)
  const [search, setSearch] = useState('')

  const filtered = groups.filter(g => g.name.toLowerCase().includes(search.toLowerCase()))

  return (
    <div className={cn('flex flex-col h-full bg-gray-900/80 backdrop-blur-xl border-r border-white/10', mobile && 'w-full')}>
      {/* Header */}
      <div className="p-4 border-b border-white/10">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-purple-500 to-indigo-500 flex items-center justify-center">
              <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20"><path d="M2 5a2 2 0 012-2h7a2 2 0 012 2v4a2 2 0 01-2 2H9l-3 3v-3H4a2 2 0 01-2-2V5z"/><path d="M15 7v2a4 4 0 01-4 4H9.828l-1.766 1.767c.28.149.599.233.938.233h2l3 3v-3h2a2 2 0 002-2V9a2 2 0 00-2-2h-1z"/></svg>
            </div>
            <span className="font-bold text-white text-lg">SyncChat</span>
          </div>
          {mobile && (
            <button onClick={onClose} className="text-gray-400 hover:text-white transition-colors">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
          )}
        </div>
        <input
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Search groups..."
          className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500/50"
        />
      </div>

      {/* Groups */}
      <div className="flex-1 overflow-y-auto p-3 space-y-1">
        <div className="flex items-center justify-between px-2 mb-2">
          <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Groups</span>
          <button onClick={() => setShowModal(true)} className="w-6 h-6 rounded-lg bg-purple-500/20 hover:bg-purple-500/30 flex items-center justify-center transition-colors">
            <svg className="w-3.5 h-3.5 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
          </button>
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-8 text-gray-500 text-sm">No groups found</div>
        )}

        {filtered.map(group => (
          <button
            key={group.id}
            onClick={() => { setActiveGroup(group.id); onSelectGroup?.(); onClose?.() }}
            className={cn(
              'w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 text-left',
              activeGroupId === group.id ? 'bg-purple-500/20 border border-purple-500/30' : 'hover:bg-white/5'
            )}
          >
            <div className={cn('w-10 h-10 rounded-xl bg-gradient-to-br flex items-center justify-center text-sm font-bold text-white flex-shrink-0', group.color)}>
              {group.avatar}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <span className="font-medium text-white text-sm truncate">{group.name}</span>
                {group.unread > 0 && (
                  <span className="w-5 h-5 rounded-full bg-purple-500 text-white text-xs flex items-center justify-center font-bold flex-shrink-0">
                    {group.unread > 9 ? '9+' : group.unread}
                  </span>
                )}
              </div>
              <p className="text-xs text-gray-500 truncate">
                {group.messages.length > 0 ? group.messages[group.messages.length - 1].content : group.description}
              </p>
            </div>
          </button>
        ))}
      </div>

      {/* User footer */}
      <div className="p-4 border-t border-white/10">
        <div className="flex items-center gap-3">
          <Avatar initials={user?.avatar || '?'} status="online" size="sm" />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-white truncate">{user?.name}</p>
            <p className="text-xs text-gray-500 truncate">{user?.email}</p>
          </div>
          <button onClick={logout} className="text-gray-400 hover:text-red-400 transition-colors" title="Logout">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" /></svg>
          </button>
        </div>
      </div>

      {showModal && <GroupModal onClose={() => setShowModal(false)} />}
    </div>
  )
}
