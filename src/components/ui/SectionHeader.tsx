interface SectionHeaderProps {
  badge?: string
  title: string
  titleHighlight?: string
  subtitle?: string
  centered?: boolean
}

export default function SectionHeader({ badge, title, titleHighlight, subtitle, centered = true }: SectionHeaderProps) {
  return (
    <div className={centered ? 'text-center' : ''}>
      {badge && (
        <div className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold tracking-wider uppercase bg-primary-50 text-primary-600 mb-4 ${centered ? '' : ''}`}>
          {badge}
        </div>
      )}
      <h2 className="section-title">
        {title}{' '}
        {titleHighlight && <span className="gradient-text">{titleHighlight}</span>}
      </h2>
      {subtitle && (
        <p className={`section-subtitle mt-3 text-slate-500 ${centered ? 'mx-auto' : ''}`}>
          {subtitle}
        </p>
      )}
    </div>
  )
}
