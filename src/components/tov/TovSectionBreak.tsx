import type { PassageSection } from '@/types/tov'

interface TovSectionBreakProps {
  section: PassageSection
  isFirst?: boolean
}

export default function TovSectionBreak({ section, isFirst }: TovSectionBreakProps) {
  return (
    <div
      className={`tov-section-break${isFirst ? ' tov-section-break--first' : ''}`}
    >
      <h2 className="tov-section-break__label">{section.label}</h2>
      {section.thematic_note && (
        <p className="tov-section-break__note">{section.thematic_note}</p>
      )}
    </div>
  )
}
