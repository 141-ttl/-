interface TagProps {
  children: string
  active?: boolean
  onClick?: () => void
}

export default function Tag({ children, active, onClick }: TagProps) {
  if (onClick) {
    return (
      <button
        onClick={onClick}
        className={`px-3 py-1 rounded-full text-xs font-mono transition-all duration-200 cursor-pointer ${
          active
            ? 'bg-accent text-background'
            : 'bg-surface text-text-secondary hover:bg-accent/30'
        }`}
      >
        {children}
      </button>
    )
  }

  return (
    <span className="inline-block px-3 py-1 rounded-full text-xs font-mono bg-surface text-text-secondary">
      {children}
    </span>
  )
}
