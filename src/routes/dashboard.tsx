import { createFileRoute, redirect } from '@tanstack/react-router'
import { useState } from 'react'
import { Sidebar } from '@/components/chat/Sidebar'
import { ChatWindow } from '@/components/chat/ChatWindow'
import { useAuthStore } from '@/store/authStore'

export const Route = createFileRoute('/dashboard')({
  beforeLoad: () => {
    const user = useAuthStore.getState().user
    if (!user) throw redirect({ to: '/login' })
  },
  component: DashboardPage,
})

function DashboardPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className="h-screen bg-gray-950 flex overflow-hidden">
      {/* Desktop sidebar */}
      <div className="hidden md:flex w-72 flex-shrink-0">
        <Sidebar />
      </div>

      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div className="md:hidden fixed inset-0 z-50 flex">
          <div className="w-80 max-w-[85vw] flex-shrink-0">
            <Sidebar mobile onClose={() => setSidebarOpen(false)} />
          </div>
          <div className="flex-1 bg-black/50 backdrop-blur-sm" onClick={() => setSidebarOpen(false)} />
        </div>
      )}

      {/* Chat area */}
      <div className="flex-1 flex flex-col min-w-0">
        <ChatWindow onOpenSidebar={() => setSidebarOpen(true)} />
      </div>
    </div>
  )
}
