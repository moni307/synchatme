import { getSmartReplies } from '@/utils/mockData'

interface SmartRepliesProps {
  content: string
  sentiment: string
  onReply: (text: string) => void
}

export function SmartReplies({ content, sentiment, onReply }: SmartRepliesProps) {
  const replies = getSmartReplies(content, sentiment)
  return (
    <div className="flex flex-wrap gap-2 mt-2 ml-10">
      {replies.map((r, i) => (
        <button
          key={i}
          onClick={() => onReply(r)}
          className="text-xs px-3 py-1.5 bg-purple-500/10 hover:bg-purple-500/20 border border-purple-500/30 text-purple-300 rounded-full transition-all hover:scale-105 active:scale-95"
        >
          {r}
        </button>
      ))}
    </div>
  )
}
