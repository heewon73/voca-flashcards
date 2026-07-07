import { useEffect, useState, useCallback, useMemo } from 'react'
import Papa from 'papaparse'
import Flashcard from './Flashcard.jsx'

export default function App() {
  const [words, setWords] = useState([])
  const [index, setIndex] = useState(0)
  const [error, setError] = useState(null)

  useEffect(() => {
    Papa.parse(`${import.meta.env.BASE_URL}words.csv`, {
      download: true,
      header: true,
      skipEmptyLines: true,
      complete: (result) => {
        const rows = result.data.filter((row) => row['단어'])
        if (rows.length === 0) {
          setError('CSV에서 단어를 찾지 못했어요. 필드명을 확인해 주세요.')
        } else {
          setWords(rows)
        }
      },
      error: () => setError('words.csv 파일을 불러오지 못했어요.'),
    })
  }, [])

  // 단어 1개당 [단어 카드, 예문 카드] 2장으로 펼친다 → 40단어면 총 80장
  const cards = useMemo(
    () =>
      words.flatMap((word) => [
        { type: 'word', word },
        { type: 'sentence', word },
      ]),
    [words],
  )

  const goPrev = useCallback(() => {
    setIndex((i) => (i - 1 + cards.length) % cards.length)
  }, [cards.length])

  const goNext = useCallback(() => {
    setIndex((i) => (i + 1) % cards.length)
  }, [cards.length])

  useEffect(() => {
    const onKey = (e) => {
      if (cards.length === 0) return
      if (e.key === 'ArrowLeft') goPrev()
      else if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'Enter') {
        e.preventDefault()
        goNext()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [goPrev, goNext, cards.length])

  if (error) {
    return (
      <div className="app">
        <p className="status">{error}</p>
      </div>
    )
  }

  if (cards.length === 0) {
    return (
      <div className="app">
        <p className="status">단어장을 불러오는 중...</p>
      </div>
    )
  }

  const card = cards[index]

  return (
    <div className="app">
      <header className="header">
        <span className="badge">VOCA CARD</span>
        <h1>모의고사 2등급 UP 단어카드</h1>
        <p className="subtitle">다음 버튼을 누르면 단어 → 예문 순서로 넘어가요</p>
      </header>

      <Flashcard key={index} card={card} />

      <div className="controls">
        <button className="nav-btn" onClick={goPrev} aria-label="이전 카드">
          ← 이전
        </button>
        <span className="counter">
          <strong>{index + 1}</strong> / {cards.length}
        </span>
        <button className="nav-btn" onClick={goNext} aria-label="다음 카드">
          다음 →
        </button>
      </div>

      <p className="hint">Space·Enter·→로 다음, ←로 이전</p>
    </div>
  )
}
