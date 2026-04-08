import { useState } from 'react'
import { useChatStore } from '@/store/chatStore'
import { useAuthStore } from '@/store/authStore'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'

type Tab = 'create' | 'join'

export function GroupModal({ onClose }: { onClose: () => void }) {
  const { groups, createGroup, joinGroup } = useChatStore()
  const { user } = useAuthStore()
  const [tab, setTab] = useState<Tab>('create')
  const [name, setName] = useState('')
  const [desc, setDesc] = useState('')

  const handleCreate = () => {
    if (!name.trim() || !user) return
    createGroup(name.trim(), desc.trim(), user.id, user.name)
    onClose()
  }

  const handleJoin = (groupId: string) => {
    if (!user) return
    joinGroup(groupId, { id: user.id, name: user.name, avatar: user.avatar, status: 'online', isAdmin: false })
    onClose()
  }

  const availableGroups = groups.filter(g => !g.members.find(m => m.id === user?.id))

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="w-full max-w-md bg-gray-900/95 border border-white/20 rounded-2xl shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between p-6 border-b border-white/10">
          <h2 className="text-lg font-bold text-white">Groups</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>
        <div className="flex border-b border-white/10">
          {(['create', 'join'] as Tab[]).map(t => (
            <button key={t} onClick={() => setTab(t)} className={`flex-1 py-3 text-sm font-medium capitalize transition-colors ${tab === t ? 'text-purple-400 border-b-2 border-purple-500' : 'text-gray-400 hover:text-white'}`}>{t} Group</button>
          ))}
        </div>
        <div className="p-6">
          {tab === 'create' ? (
            <div className="space-y-4">
              <Input label="Group Name" placeholder="e.g. Marketing Team" value={name} onChange={e => setName(e.target.value)} />
              <Input label="Description (optional)" placeholder="What's this group about?" value={desc} onChange={e => setDesc(e.target.value)} />
              <Button className="w-full" onClick={handleCreate} disabled={!name.trim()}>Create Group</Button>
            </div>
          ) : (
            <div className="space-y-2 max-h-64 overflow-y-auto">
              {availableGroups.length === 0 && <p className="text-gray-500 text-sm text-center py-4">No groups to join</p>}
              {availableGroups.map(g => (
                <div key={g.id} className="flex items-center justify-between p-3 bg-white/5 rounded-xl">
                  <div>
                    <p className="font-medium text-white text-sm">{g.name}</p>
                    <p className="text-xs text-gray-500">{g.members.length} members</p>
                  </div>
                  <Button size="sm" onClick={() => handleJoin(g.id)}>Join</Button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
