interface SectionTitleProps {
  children: string
}

export default function SectionTitle({ children }: SectionTitleProps) {
  return (
    <h2 className="text-2xl font-semibold text-text-primary mb-2">
      {children}
    </h2>
  )
}
