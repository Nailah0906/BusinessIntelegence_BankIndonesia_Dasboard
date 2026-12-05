
import { Icon, titles } from './DashboardPrimitives'

export default function PageIntro({ page }: { page: number }) {
  return (
    <header>
      <div className="eyebrow kicker">
        <Icon i={page} size={15} /> MUSIC INTELLIGENCE
      </div>

      <h1>{titles[page]}</h1>

      <p className="sub">
        Explore the actual MC1 analysis summary: music entities, release trends, artist influence, genres, and record labels.
      </p>
    </header>
  )
}
