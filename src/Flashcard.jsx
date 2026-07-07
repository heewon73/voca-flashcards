export default function Flashcard({ card }) {
  const { type, word } = card

  if (type === 'word') {
    return (
      <div className="card">
        <span className="face-label">WORD</span>
        <p className="word">{word['단어']}</p>
        <div className="divider" />
        <p className="meaning">
          {word['수능해석뜻']
            .split('\n')
            .filter((line) => line.trim())
            .map((line, i) => (
              <span key={i} className="meaning-line">
                {line.trim()}
              </span>
            ))}
        </p>
      </div>
    )
  }

  return (
    <div className="card">
      <span className="face-label">SENTENCE</span>
      <p className="sentence">{word['실전문장']}</p>
      <div className="divider" />
      <p className="translation">
        {word['해석'].replace(/\s*\n\s*/g, ' ').trim()}
      </p>
    </div>
  )
}
