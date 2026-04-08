import { useState, useRef } from 'react'

const EMOJIS = ['😊', '😂', '❤️', '👍', '🎉', '🔥', '✅', '⚡', '🚀', '💡', '🤔', '😅']

interface MessageInputProps {
  onSend: (content: string, type?: 'text' | 'file', fileName?: string) => void
  onTyping?: (isTyping: boolean) => void
  disabled?: boolean
}

export function MessageInput({ onSend, onTyping, disabled }: MessageInputProps) {
  const [value, setValue] = useState('')
  const [showEmoji, setShowEmoji] = useState(false)
  const typingTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setValue(e.target.value)
    onTyping?.(true)
    if (typingTimer.current) clearTimeout(typingTimer.current)
    typingTimer.current = setTimeout(() => onTyping?.(false), 2000)
  }

  const handleSend = () => {
    if (!value.trim()) return
    onSend(value.trim())
    setValue('')
    onTyping?.(false)
    if (typingTimer.current) clearTimeout(typingTimer.current)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend() }
  }

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) { onSend(`Shared a file`, 'file', file.name); e.target.value = '' }
  }

  return (
    <div className="relative">
      {showEmoji && (
        <div className="absolute bottom-full left-0 mb-2 bg-gray-800/95 backdrop-blur-sm border border-white/20 rounded-2xl p-3 grid grid-cols-6 gap-2 shadow-xl z-10">
          {EMOJIS.map(emoji => (
            <button key={emoji} onClick={() => { setValue(v => v + emoji); setShowEmoji(false) }} className="text-xl hover:scale-125 transition-transform w-8 h-8 flex items-center justify-center rounded-lg hover:bg-white/10">
              {emoji}
            </button>
          ))}
        </div>
      )}

      <div className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-2xl px-3 py-2 focus-within:border-purple-500/50 transition-all">
        <button onClick={() => setShowEmoji(v => !v)} className="text-gray-400 hover:text-yellow-400 transition-colors flex-shrink-0" title="Emoji">
          😊
        </button>
        <input
          value={value}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          disabled={disabled}
          placeholder="Type a message..."
          className="flex-1 bg-transparent text-white placeholder-gray-500 text-sm focus:outline-none min-w-0"
        />
        <div className="flex items-center gap-1 flex-shrink-0">
          <button onClick={() => fileInputRef.current?.click()} className="text-gray-400 hover:text-purple-400 transition-colors p-1" title="Attach file">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" /></svg>
          </button>
          <button className="text-gray-400 hover:text-blue-400 transition-colors p-1" title="Voice to text">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" /></svg>
          </button>
          <button
            onClick={handleSend}
            disabled={!value.trim()}
            className="w-9 h-9 rounded-xl bg-gradient-to-br from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center transition-all active:scale-95"
          >
            <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" /></svg>
          </button>
        </div>
        <input ref={fileInputRef} type="file" className="hidden" onChange={handleFile} />
      </div>
    </div>
  )
}
