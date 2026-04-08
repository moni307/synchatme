import { cn } from '@/utils/cn'

interface AvatarProps {
  initials: string
  status?: 'online' | 'offline' | 'away'
  size?: 'sm' | 'md' | 'lg'
  gradient?: string
  className?: string
}

export function Avatar({ initials, status, size = 'md', gradient = 'from-purple-500 to-indigo-500', className }: AvatarProps) {
  return (
    <div className={cn('relative flex-shrink-0', className)}>
      <div className={cn(
        'rounded-full bg-gradient-to-br flex items-center justify-center font-semibold text-white',
        gradient,
        { 'w-7 h-7 text-xs': size === 'sm', 'w-10 h-10 text-sm': size === 'md', 'w-14 h-14 text-lg': size === 'lg' }
      )}>
        {initials}
      </div>
      {status && (
        <span className={cn(
          'absolute bottom-0 right-0 rounded-full border-2 border-gray-900',
          { 'w-2.5 h-2.5': size === 'sm', 'w-3 h-3': size === 'md', 'w-4 h-4': size === 'lg' },
          { 'bg-green-400': status === 'online', 'bg-gray-500': status === 'offline', 'bg-yellow-400': status === 'away' }
        )} />
      )}
    </div>
  )
}
