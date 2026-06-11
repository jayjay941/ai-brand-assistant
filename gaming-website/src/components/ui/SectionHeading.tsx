import { Reveal } from './Reveal'

type SectionHeadingProps = {
  eyebrow: string
  title: string
  /** Word(s) inside the title to render with the gradient accent */
  highlight?: string
  sub?: string
  align?: 'left' | 'center'
}

export function SectionHeading({ eyebrow, title, highlight, sub, align = 'left' }: SectionHeadingProps) {
  const parts = highlight ? title.split(highlight) : [title]

  return (
    <Reveal className={`max-w-2xl ${align === 'center' ? 'mx-auto text-center' : ''}`}>
      <p className="mb-3 flex items-center gap-3 font-display text-xs font-semibold tracking-[0.3em] text-pulse uppercase">
        {align === 'left' && <span className="h-px w-8 bg-pulse/60" />}
        <span className={align === 'center' ? 'mx-auto' : ''}>{eyebrow}</span>
      </p>
      <h2 className="font-display text-4xl font-bold tracking-tight text-balance sm:text-5xl">
        {highlight ? (
          <>
            {parts[0]}
            <span className="text-glow-gradient">{highlight}</span>
            {parts[1]}
          </>
        ) : (
          title
        )}
      </h2>
      {sub && <p className="mt-4 text-base leading-relaxed text-zinc-400 sm:text-lg">{sub}</p>}
    </Reveal>
  )
}
