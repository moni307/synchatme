export function TypingIndicator({ users }: { users: string[] }) {
  if (users.length === 0) return null
  const text = users.length === 1 ? `${users[0]} is typing` : `${users.slice(0,-1).join(', ')} and ${users[users.length-1]} are typing`
  return (
    <div className="flex items-center gap-2 px-4 py-2 text-xs text-gray-400">
      <div className="flex gap-1">
        {[0,1,2].map(i => (
          <span key={i} className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: `${i * 0.15}s` }} />
        ))}
      </div>
      {text}…
    </div>
  )
}
