import type { Group } from '@/store/chatStore'

export const initialGroups: Group[] = [
  {
    id: 'g1',
    name: 'Design Team',
    description: 'UI/UX discussions and design reviews',
    avatar: 'DT',
    color: 'from-purple-500 to-indigo-500',
    createdBy: 'u1',
    unread: 3,
    members: [
      { id: 'u1', name: 'Alex Morgan', avatar: 'AM', status: 'online', isAdmin: true },
      { id: 'u2', name: 'Sam Rivera', avatar: 'SR', status: 'online', isAdmin: false },
      { id: 'u3', name: 'Jordan Lee', avatar: 'JL', status: 'away', isAdmin: false },
    ],
    messages: [
      { id: 'm1', userId: 'u2', userName: 'Sam Rivera', userAvatar: 'SR', content: 'Hey team! Just pushed the new mockups for review 🎨', timestamp: new Date(Date.now() - 3600000 * 2), read: true, sentiment: 'positive', type: 'text' },
      { id: 'm2', userId: 'u1', userName: 'Alex Morgan', userAvatar: 'AM', content: 'Great work! The color palette looks amazing', timestamp: new Date(Date.now() - 3600000), read: true, sentiment: 'positive', type: 'text' },
      { id: 'm3', userId: 'u3', userName: 'Jordan Lee', userAvatar: 'JL', content: 'I have some concerns about the mobile layout', timestamp: new Date(Date.now() - 1800000), read: false, sentiment: 'negative', type: 'text' },
      { id: 'm4', userId: 'u2', userName: 'Sam Rivera', userAvatar: 'SR', content: 'Let\'s schedule a review call tomorrow', timestamp: new Date(Date.now() - 900000), read: false, sentiment: 'neutral', type: 'text' },
    ],
  },
  {
    id: 'g2',
    name: 'Dev Squad',
    description: 'Engineering discussions and code reviews',
    avatar: 'DS',
    color: 'from-cyan-500 to-blue-500',
    createdBy: 'u2',
    unread: 1,
    members: [
      { id: 'u2', name: 'Sam Rivera', avatar: 'SR', status: 'online', isAdmin: true },
      { id: 'u4', name: 'Taylor Kim', avatar: 'TK', status: 'online', isAdmin: false },
      { id: 'u5', name: 'Riley Chen', avatar: 'RC', status: 'offline', isAdmin: false },
    ],
    messages: [
      { id: 'm5', userId: 'u4', userName: 'Taylor Kim', userAvatar: 'TK', content: 'The new API endpoint is live! 🚀', timestamp: new Date(Date.now() - 7200000), read: true, sentiment: 'positive', type: 'text' },
      { id: 'm6', userId: 'u5', userName: 'Riley Chen', userAvatar: 'RC', content: 'I found a bug in the authentication flow', timestamp: new Date(Date.now() - 5400000), read: true, sentiment: 'negative', type: 'text' },
      { id: 'm7', userId: 'u2', userName: 'Sam Rivera', userAvatar: 'SR', content: 'Can you open a ticket for that?', timestamp: new Date(Date.now() - 3600000), read: false, sentiment: 'neutral', type: 'text' },
    ],
  },
  {
    id: 'g3',
    name: 'Product Updates',
    description: 'Product announcements and updates',
    avatar: 'PU',
    color: 'from-emerald-500 to-teal-500',
    createdBy: 'u1',
    unread: 0,
    members: [
      { id: 'u1', name: 'Alex Morgan', avatar: 'AM', status: 'online', isAdmin: true },
      { id: 'u2', name: 'Sam Rivera', avatar: 'SR', status: 'online', isAdmin: false },
      { id: 'u3', name: 'Jordan Lee', avatar: 'JL', status: 'away', isAdmin: false },
      { id: 'u4', name: 'Taylor Kim', avatar: 'TK', status: 'online', isAdmin: false },
    ],
    messages: [
      { id: 'm8', userId: 'u1', userName: 'Alex Morgan', userAvatar: 'AM', content: 'v2.0 is launching next week! 🎉', timestamp: new Date(Date.now() - 86400000), read: true, sentiment: 'positive', type: 'text' },
      { id: 'm9', userId: 'u3', userName: 'Jordan Lee', userAvatar: 'JL', content: 'Awesome! What are the main features?', timestamp: new Date(Date.now() - 82800000), read: true, sentiment: 'positive', type: 'text' },
    ],
  },
]

export const SMART_REPLIES: Record<string, string[]> = {
  positive: ['That\'s great! 🎉', 'Awesome work!', 'Love it! 👍'],
  negative: ['I understand 😕', 'Let\'s fix this', 'Thanks for flagging'],
  neutral: ['Got it 👍', 'Sounds good!', 'Let me check on that'],
  question: ['Sure, I\'ll look into it', 'Yes, absolutely!', 'I\'m not sure, let me check'],
}

export function getSmartReplies(content: string, sentiment: string): string[] {
  if (content.endsWith('?')) return SMART_REPLIES.question
  return SMART_REPLIES[sentiment] || SMART_REPLIES.neutral
}
