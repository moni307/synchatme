import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export interface User {
  id: string
  name: string
  email: string
  avatar: string
  status: 'online' | 'offline' | 'away'
}

interface AuthStore {
  user: User | null
  login: (email: string, password: string) => boolean
  signup: (name: string, email: string, password: string) => boolean
  logout: () => void
}

const MOCK_USERS: User[] = [
  { id: '1', name: 'Alex Morgan', email: 'alex@demo.com', avatar: 'AM', status: 'online' },
  { id: '2', name: 'Sam Rivera', email: 'sam@demo.com', avatar: 'SR', status: 'online' },
]

export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      user: null,
      login: (email, _password) => {
        const found = MOCK_USERS.find(u => u.email === email)
        if (found) { set({ user: found }); return true }
        // allow any credentials for demo
        const newUser: User = { id: Date.now().toString(), name: email.split('@')[0], email, avatar: email.slice(0,2).toUpperCase(), status: 'online' }
        set({ user: newUser })
        return true
      },
      signup: (name, email, _password) => {
        const newUser: User = { id: Date.now().toString(), name, email, avatar: name.slice(0,2).toUpperCase(), status: 'online' }
        set({ user: newUser })
        return true
      },
      logout: () => set({ user: null }),
    }),
    { name: 'syncchat-auth' }
  )
)
