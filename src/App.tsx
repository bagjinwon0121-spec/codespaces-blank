import { useMemo, useState } from 'react'
import {
  Archive,
  BarChart3,
  Bell,
  BookOpen,
  Check,
  ChevronDown,
  CircleHelp,
  ClipboardCheck,
  Clock3,
  LayoutDashboard,
  Plus,
  Search,
  Settings,
  Sparkles,
  Trophy,
  X,
} from 'lucide-react'
import './App.css'

type Mistake = {
  id: number
  subject: string
  title: string
  detail: string
  difficulty: '쉬움' | '보통' | '어려움'
  daysAgo: number
  wrongCount: number
  color: string
}

const initialMistakes: Mistake[] = [
  {
    id: 1,
    subject: '소프트웨어 설계',
    title: '소프트웨어 생명주기 모형',
    detail: '폭포수 모형의 특징과 점진적 모형의 차이',
    difficulty: '어려움',
    daysAgo: 1,
    wrongCount: 3,
    color: '#7256e8',
  },
  {
    id: 2,
    subject: '데이터베이스',
    title: '정규화와 이상 현상',
    detail: '제3정규형의 조건과 이행적 종속 제거',
    difficulty: '보통',
    daysAgo: 2,
    wrongCount: 2,
    color: '#168b76',
  },
  {
    id: 3,
    subject: '정보보안',
    title: '네트워크 보안 프로토콜',
    detail: 'SSL/TLS 핸드셰이크 과정과 암호화 방식',
    difficulty: '어려움',
    daysAgo: 3,
    wrongCount: 2,
    color: '#d9695f',
  },
  {
    id: 4,
    subject: '소프트웨어 개발',
    title: '알고리즘 분석',
    detail: '정렬 알고리즘의 시간 복잡도 비교',
    difficulty: '쉬움',
    daysAgo: 4,
    wrongCount: 1,
    color: '#ca8a35',
  },
]

function App() {
  const [mistakes, setMistakes] = useState(initialMistakes)
  const [query, setQuery] = useState('')
  const [subject, setSubject] = useState('전체 과목')
  const [showModal, setShowModal] = useState(false)
  const [completed, setCompleted] = useState<number[]>([])

  const subjects = ['전체 과목', ...Array.from(new Set(mistakes.map((item) => item.subject)))]
  const filtered = useMemo(
    () =>
      mistakes.filter((item) => {
        const matchesSubject = subject === '전체 과목' || item.subject === subject
        const matchesQuery =
          item.title.includes(query) ||
          item.detail.includes(query) ||
          item.subject.includes(query)
        return matchesSubject && matchesQuery
      }),
    [mistakes, subject, query],
  )

  const completeReview = (id: number) => {
    setCompleted((current) => (current.includes(id) ? current : [...current, id]))
  }

  const addMistake = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const title = String(form.get('title') || '').trim()
    if (!title) return

    setMistakes((current) => [
      {
        id: Date.now(),
        subject: String(form.get('subject')),
        title,
        detail: String(form.get('detail') || '복습 메모를 추가해 주세요'),
        difficulty: String(form.get('difficulty')) as Mistake['difficulty'],
        daysAgo: 0,
        wrongCount: 1,
        color: '#7256e8',
      },
      ...current,
    ])
    setShowModal(false)
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark"><BookOpen size={22} strokeWidth={2.2} /></div>
          <span>오답노트</span>
        </div>

        <nav className="nav">
          <button className="nav-item active"><LayoutDashboard size={19} /><span>대시보드</span></button>
          <button className="nav-item"><ClipboardCheck size={19} /><span>오답 문제</span><b>{mistakes.length}</b></button>
          <button className="nav-item"><Clock3 size={19} /><span>복습 일정</span></button>
          <button className="nav-item"><BarChart3 size={19} /><span>학습 분석</span></button>
        </nav>

        <div className="sidebar-bottom">
          <button className="nav-item"><CircleHelp size={19} /><span>도움말</span></button>
          <button className="nav-item"><Settings size={19} /><span>설정</span></button>
          <div className="profile">
            <div className="avatar">김</div>
            <div><strong>김민준</strong><span>정보처리기사</span></div>
            <ChevronDown size={16} />
          </div>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <div>
            <p className="eyebrow">오늘의 학습</p>
            <h1>안녕하세요, 민준님!</h1>
          </div>
          <div className="top-actions">
            <button className="icon-button" aria-label="알림"><Bell size={20} /><span className="alert-dot" /></button>
            <button className="add-button" onClick={() => setShowModal(true)}><Plus size={18} />오답 추가</button>
          </div>
        </header>

        <section className="summary-grid">
          <article className="summary-card">
            <div className="summary-icon purple"><Archive size={21} /></div>
            <div><span>전체 오답</span><strong>{mistakes.length + 48}</strong></div>
            <small className="trend">+12 이번 주</small>
          </article>
          <article className="summary-card">
            <div className="summary-icon green"><Check size={22} /></div>
            <div><span>오늘 복습</span><strong>{8 + completed.length}<em>/12</em></strong></div>
            <div className="progress"><i style={{ width: `${67 + completed.length * 3}%` }} /></div>
          </article>
          <article className="summary-card">
            <div className="summary-icon orange"><Trophy size={21} /></div>
            <div><span>연속 학습</span><strong>7<em>일</em></strong></div>
            <small className="trend">최고 기록 14일</small>
          </article>
        </section>

        <section className="content-grid">
          <div className="main-column">
            <div className="section-heading">
              <div><h2>복습이 필요한 문제</h2><p>오래된 순서로 추천해요</p></div>
              <button className="review-all" onClick={() => filtered.forEach((item) => completeReview(item.id))}>
                <Sparkles size={16} /> 전체 복습
              </button>
            </div>

            <div className="filters">
              <label className="search-box">
                <Search size={17} />
                <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="문제 검색" />
              </label>
              <label className="select-box">
                <select value={subject} onChange={(event) => setSubject(event.target.value)}>
                  {subjects.map((item) => <option key={item}>{item}</option>)}
                </select>
                <ChevronDown size={15} />
              </label>
            </div>

            <div className="mistake-list">
              {filtered.map((item) => (
                <article className={`mistake-card ${completed.includes(item.id) ? 'completed' : ''}`} key={item.id}>
                  <div className="subject-bar" style={{ background: item.color }} />
                  <div className="mistake-main">
                    <div className="mistake-meta">
                      <span className="subject-name" style={{ color: item.color }}>{item.subject}</span>
                      <span className={`difficulty ${item.difficulty}`}>{item.difficulty}</span>
                    </div>
                    <h3>{item.title}</h3>
                    <p>{item.detail}</p>
                  </div>
                  <div className="mistake-actions">
                    <span>{item.daysAgo === 0 ? '방금 전' : `${item.daysAgo}일 전`}</span>
                    <strong>{item.wrongCount}회 틀림</strong>
                    <button onClick={() => completeReview(item.id)}>
                      {completed.includes(item.id) ? <><Check size={16} />완료</> : '복습하기'}
                    </button>
                  </div>
                </article>
              ))}
              {filtered.length === 0 && <div className="empty">검색 결과가 없어요.</div>}
            </div>
          </div>

          <aside className="right-column">
            <article className="calendar-card">
              <div className="card-heading"><h3>복습 캘린더</h3><button><ChevronDown size={15} /></button></div>
              <div className="calendar-month">
                <strong>2026년 12월</strong>
                <div className="month-arrows"><button>‹</button><button>›</button></div>
              </div>
              <div className="weekdays"><span>일</span><span>월</span><span>화</span><span>수</span><span>목</span><span>금</span><span>토</span></div>
              <div className="dates">
                {[29,30,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,1,2].map((day, index) => (
                  <span key={index} className={`${index < 2 || index > 32 ? 'muted' : ''} ${day === 23 && index === 24 ? 'today' : ''} ${[4,8,11,16,19,23,28].includes(day) && index > 1 ? 'has-task' : ''}`}>{day}</span>
                ))}
              </div>
            </article>

            <article className="week-card">
              <div className="card-heading"><h3>이번 주 학습</h3><span>목표 80%</span></div>
              <div className="ring">
                <div className="ring-inner"><strong>68%</strong><span>달성</span></div>
              </div>
              <div className="week-stats">
                <div><strong>24</strong><span>복습 완료</span></div>
                <div><strong>35</strong><span>목표 문제</span></div>
              </div>
            </article>
          </aside>
        </section>
      </main>

      {showModal && (
        <div className="modal-backdrop" onMouseDown={() => setShowModal(false)}>
          <div className="modal" onMouseDown={(event) => event.stopPropagation()}>
            <div className="modal-heading"><div><p>새 학습 기록</p><h2>오답 문제 추가</h2></div><button onClick={() => setShowModal(false)}><X size={20} /></button></div>
            <form onSubmit={addMistake}>
              <label>과목<select name="subject"><option>소프트웨어 설계</option><option>데이터베이스</option><option>정보보안</option><option>소프트웨어 개발</option></select></label>
              <label>문제 제목<input name="title" placeholder="예: UML 관계를 설명하는 문제" required /></label>
              <label>틀린 이유 / 메모<textarea name="detail" placeholder="헷갈린 개념이나 기억할 내용을 입력하세요" /></label>
              <label>난이도<select name="difficulty"><option>쉬움</option><option>보통</option><option>어려움</option></select></label>
              <button className="submit-button" type="submit"><Plus size={17} />오답 추가</button>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default App
