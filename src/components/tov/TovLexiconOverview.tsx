import type { LexiconEntry } from '@/types/tov'

interface Props {
  entry: LexiconEntry
}

export default function TovLexiconOverview({ entry }: Props) {
  return (
    <div className="tov-lexicon-overview">
      {/* Source word header */}
      <div className="tov-overview__source">
        <div className="tov-overview__source-word">{entry.source_word}</div>
        <div className="tov-overview__transliteration">{entry.transliteration}</div>
        <span className="tov-overview__strongs">{entry.strongs_number}</span>
      </div>

      {/* Definition */}
      <div style={{ marginTop: 'var(--space-4)' }}>
        <div className="tov-label" style={{ marginBottom: 'var(--space-2)' }}>Definition</div>
        <div className="tov-overview__note">{entry.gloss}</div>
      </div>

      {/* Parsing grid */}
      {entry.parsing && (
        <div style={{ marginTop: 'var(--space-4)' }}>
          <div className="tov-label" style={{ marginBottom: 'var(--space-2)' }}>Parsing</div>
          <div className="tov-overview__parsing">
            {Object.entries(entry.parsing).filter(([, v]) => v).map(([key, value]) => (
              <div key={key} className="tov-overview__parsing-cell">
                <div className="tov-overview__parsing-label">{key.replace('_', '')}</div>
                <div className="tov-overview__parsing-value">{value}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Note */}
      <p className="tov-lexicon-overview__note">
        Basic lexicon data. This word does not yet have scholarly annotation with textual variants, confidence scoring, or version history.
      </p>
    </div>
  )
}
