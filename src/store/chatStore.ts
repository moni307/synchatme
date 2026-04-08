import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { initialGroups } from '@/utils/mockData'

export interface Message {
  id: string
  userId: string
  userName: string
  userAvatar: string
  content: string
  timestamp: Date
  read: boolean
  sentiment: 'positive' | 'negative' | 'neutral'
  type: 'text' | 'file' | 'image'
  fileName?: string
}

export interface GroupMember {
  id: string
  name: string
  avatar: string
  status: 'online' | 'offline' | 'away'
  isAdmin: boolean
}

export interface Group {
  id: string
  name: string
  description: string
  members: GroupMember[]
  messages: Message[]
  unread: number
  createdBy: string
  avatar: string
  color: string
}

interface ChatStore {
  groups: Group[]
  activeGroupId: string | null
  typingUsers: Record<string, string[]>
  setActiveGroup: (id: string) => void
  sendMessage: (groupId: string, message: Omit<Message, 'id' | 'timestamp' | 'read' | 'sentiment'>) => void
  createGroup: (name: string, description: string, userId: string, userName: string) => void
  deleteGroup: (groupId: string) => void
  joinGroup: (groupId: string, member: GroupMember) => void
  removeMember: (groupId: string, memberId: string) => void
  markAsRead: (groupId: string) => void
  setTyping: (groupId: string, userName: string, isTyping: boolean) => void
}

export const useChatStore = create<ChatStore>()(
  persist(
    (set, get) => ({
      groups: initialGroups,
      activeGroupId: null,
      typingUsers: {},
      setActiveGroup: (id) => {
        set({ activeGroupId: id })
        get().markAsRead(id)
      },
      sendMessage: (groupId, msg) => {
        const message: Message = {
          ...msg,
          id: Date.now().toString(),
          timestamp: new Date(),
          read: false,
          sentiment: detectSentiment(msg.content),
        }
        set(state => ({
          groups: state.groups.map(g =>
            g.id === groupId
              ? { ...g, messages: [...g.messages, message], unread: state.activeGroupId === groupId ? 0 : g.unread + 1 }
              : g
          )
        }))
      },
      createGroup: (name, description, userId, userName) => {
        const group: Group = {
          id: Date.now().toString(),
          name,
          description,
          members: [{ id: userId, name: userName, avatar: userName.slice(0,2).toUpperCase(), status: 'online', isAdmin: true }],
          messages: [],
          unread: 0,
          createdBy: userId,
          avatar: name.slice(0,2).toUpperCase(),
          color: COLORS[Math.floor(Math.random() * COLORS.length)],
        }
        set(state => ({ groups: [...state.groups, group] }))
      },
      deleteGroup: (groupId) => {
        set(state => ({ groups: state.groups.filter(g => g.id !== groupId), activeGroupId: state.activeGroupId === groupId ? null : state.activeGroupId }))
      },
      joinGroup: (groupId, member) => {
        set(state => ({
          groups: state.groups.map(g =>
            g.id === groupId && !g.members.find(m => m.id === member.id)
              ? { ...g, members: [...g.members, member] }
              : g
          )
        }))
      },
      removeMember: (groupId, memberId) => {
        set(state => ({
          groups: state.groups.map(g =>
            g.id === groupId ? { ...g, members: g.members.filter(m => m.id !== memberId) } : g
          )
        }))
      },
      markAsRead: (groupId) => {
        set(state => ({
          groups: state.groups.map(g => g.id === groupId ? { ...g, unread: 0, messages: g.messages.map(m => ({ ...m, read: true })) } : g)
        }))
      },
      setTyping: (groupId, userName, isTyping) => {
        set(state => {
          const current = state.typingUsers[groupId] || []
          const updated = isTyping ? [...new Set([...current, userName])] : current.filter(n => n !== userName)
          return { typingUsers: { ...state.typingUsers, [groupId]: updated } }
        })
      },
    }),
    { name: 'syncchat-data', partialize: (state) => ({ groups: state.groups }) }
  )
)

const COLORS = ['from-purple-500 to-indigo-500', 'from-pink-500 to-rose-500', 'from-cyan-500 to-blue-500', 'from-emerald-500 to-teal-500', 'from-orange-500 to-amber-500']

function detectSentiment(text: string): 'positive' | 'negative' | 'neutral' {
  const positive = /\b(great|awesome|love|excellent|good|happy|thanks|thank|wonderful|amazing|perfect|yes|yep|sure|absolutely)\b/i
  const negative = /\b(bad|terrible|hate|awful|wrong|no|nope|sad|unfortunately|problem|issue|error|fail)\b/i
  if (positive.test(text)) return 'positive'
  if (negative.test(text)) return 'negative'
  return 'neutral'
}
