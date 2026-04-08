import { useState } from 'react'
import type { Message } from '@/store/chatStore'
import { Avatar } from '@/components/ui/Avatar'
import { SmartReplies } from './SmartReplies'
import { cn } from '@/utils/cn'

interface MessageBubbleProps {
  message: Message
  isOwn: boolean
  showSmartReplies?: boolean
  onReply: (text: string) => void
}

const SENTIMENT_EMOJI = { positive: '😊', negative: '😕', neutral: '' }

function formatTime(date: Date): string {
  return new Date(date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
}

export function MessageBubble({ message, isOwn, showSmartReplies, onReply }: MessageBubbleProps) {
  const [showReplies, setShowReplies] = useState(false)

  return (
    <div className={cn('flex gap-2 group', isOwn && 'flex-row-reverse')}>
      {!isOwn && <Avatar initials={message.userAvatar} size="sm" />}
      <div className={cn('max-w-[75%] space-y-1', isOwn && 'items-end flex flex-col')}>
        {!isOwn && (
          <span className="text-xs text-gray-500 px-1">{message.userName}</span>
        )}
        <div
          className={cn(
            'relative px-4 py-2.5 rounded-2xl text-sm leading-relaxed',
            isOwn
              ? 'bg-gradient-to-br from-purple-600 to-indigo-600 text-white rounded-tr-sm'
              : 'bg-white/10 backdrop-blur-sm border border-white/10 text-gray-100 rounded-tl-sm'
          )}
        >
          {message.type === 'file' && (
            <div className="flex items-center gap-2 mb-1 text-xs opacity-75">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" /></svg>
              {message.fileName}
            </div>
          )}
          {message.content}
          {SENTIMENT_EMOJI[message.sentiment] && (
            <span className="ml-1 opacity-75">{SENTIMENT_EMOJI[message.sentiment]}</span>
          )}
        </div>
        <div className={cn('flex items-center gap-2 px-1', isOwn && 'flex-row-reverse')}>
          <span className="text-xs text-gray-600">{formatTime(message.timestamp)}</span>
          {isOwn && (
            <span className="text-xs text-purple-400">
              {message.read ? '✓✓' : '✓'}
            </span>
          )}
          {!isOwn && showSmartReplies && (
            <button onClick={() => setShowReplies(v => !v)} className="text-xs text-gray-600 hover:text-purple-400 transition-colors opacity-0 group-hover:opacity-100">
              💡 AI Reply
            </button>
          )}
        </div>
        {showReplies && !isOwn && (
          <SmartReplies content={message.content} sentiment={message.sentiment} onReply={(t) => { onReply(t); setShowReplies(false) }} />
        )}
      </div>
    </div>
  )
}
