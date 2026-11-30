import { useEffect, useRef, useState } from 'react'

const MAIL = 'mailto:hello@ipgeumi.example?subject=%EB%AC%B4%EB%A3%8C%EB%A1%9C%20%EC%8B%9C%EC%9E%91%ED%95%98%EA%B8%B0'
const won = (n) => n.toLocaleString('ko-KR') + '원'

/* ---------- 반복 동작(루프) ---------- */
// 3.2초마다 phase가 0 ↔ 1로 바뀐다. 움직임 줄이기 설정이면 멈춘다. 마우스를 올리면 처음부터 다시 시작한다.
function useLoop(ms = 3200) {
  const [phase, setPhase] = useState(0)
  const [tick, setTick] = useState(0)
  const reduced = useRef(false)
  useEffect(() => {
    reduced.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced.current) return undefined
    const id = setInterval(() => setPhase((p) => 1 - p), ms)
    return () => clearInterval(id)
  }, [ms, tick])
  const restart = () => {
    setPhase(0)
    setTick((t) => t + 1)
  }
  return [phase, restart]
}

/* ---------- 화면용 데이터 ---------- */
const BASE_ROWS = [
  { id: 'r1', who: '하늘상회', item: '로고 디자인 2차', amount: 420000, s: 'done' },
  { id: 'r2', who: '모래시계 스튜디오', item: '영상 편집 11월분', amount: 1200000, s: 'wait', live: true },
  { id: 'r3', who: '봄날 서점', item: '상세페이지 작업', amount: 650000, s: 'late', days: 14 },
  { id: 'r4', who: '온결 한의원', item: '블로그 글 8편', amount: 480000, s: 'wait' },
  { id: 'r5', who: '다온 랩', item: '번역 3건', amount: 310000, s: 'done' },
  { id: 'r6', who: '푸른바늘', item: '촬영 보정', amount: 880000, s: 'wait' },
  { id: 'r7', who: '소리나무', item: '앱 아이콘 제작', amount: 350000, s: 'done' },
  { id: 'r8', who: '해든 코퍼레이션', item: '월간 리포트', amount: 1500000, s: 'wait' },
  { id: 'r9', who: '나루 공방', item: '제품 사진 촬영', amount: 270000, s: 'done' },
  { id: 'r10', who: '새벽빛 출판사', item: '교정 교열', amount: 540000, s: 'wait' },
  { id: 'r11', who: '가온 미술학원', item: '전단 디자인', amount: 190000, s: 'done' },
  { id: 'r12', who: '무지개 약국', item: '간판 시안', amount: 730000, s: 'wait' },
]

const LABEL = { done: '입금완료', wait: '입금 대기', late: '연체' }

function Chip({ s, days }) {
  return (
    <span className="chip" data-s={s}>
      {LABEL[s]}
      {s === 'late' && days ? ` ${days}일` : ''}
    </span>
  )
}

function Mark() {
  return (
    <svg className="mark" viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="4" width="18" height="4" rx="1.5" />
      <rect x="3" y="10" width="18" height="4" rx="1.5" opacity=".7" />
      <rect x="3" y="16" width="11" height="4" rx="1.5" opacity=".4" />
    </svg>
  )
}

/* ---------- 내비게이션 ---------- */
const NAV = [
  { href: '#dashboard', label: '화면' },
  { href: '#features', label: '기능' },
  { href: '#how', label: '사용법' },
  { href: '#pricing', label: '요금' },
  { href: '#faq', label: '질문' },
]

function Nav() {
  const [open, setOpen] = useState(false)
  const [panel, setPanel] = useState(false)
  const timer = useRef(null)
  const show = () => {
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setPanel(true), 150)
  }
  const hide = () => {
    clearTimeout(timer.current)
    setPanel(false)
  }
  return (
    <header className="nav" onMouseLeave={hide}>
      <div className="wrap nav__bar">
        <a className="skip" href="#main">
          본문으로 건너뛰기
        </a>
        <a className="brand" href="#top" aria-label="입금이 처음으로">
          <Mark />
          <span>입금이</span>
        </a>
        <nav className="nav__links" aria-label="주요 메뉴">
          {NAV.map((n) => (
            <a
              key={n.href}
              href={n.href}
              onMouseEnter={n.href === '#features' ? show : hide}
              onFocus={n.href === '#features' ? show : hide}
            >
              {n.label}
            </a>
          ))}
        </nav>
        <a className="btn btn--primary nav__cta" href={MAIL}>
          무료로 시작하기
        </a>
        <button
          className="btn btn--secondary nav__menu"
          aria-expanded={open}
          aria-controls="sheet"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? '닫기' : '메뉴'}
        </button>
      </div>
      <div className="mega" data-open={panel} onMouseEnter={show}>
        <div className="wrap grid">
          <div className="mega__col">
            <p className="t-label muted">청구서 보내기</p>
            <a href="#features">청구서를 바로 보내요</a>
            <a href="#how">세 단계로 청구해요</a>
          </div>
          <div className="mega__col">
            <p className="t-label muted">입금 확인하기</p>
            <a href="#dashboard">입금 상태를 한 화면에서 봐요</a>
            <a href="#features">연체를 먼저 알아요</a>
          </div>
          <div className="mega__col">
            <p className="t-label muted">시작하기</p>
            <a href="#pricing">요금제를 비교해요</a>
            <a href="#faq">자주 묻는 질문을 봐요</a>
          </div>
        </div>
      </div>
      <div id="sheet" className="sheet" data-open={open} onClick={() => setOpen(false)}>
        {NAV.map((n) => (
          <a key={n.href} href={n.href}>
            {n.label}
          </a>
        ))}
        <a className="btn btn--primary" href={MAIL}>
          무료로 시작하기
        </a>
      </div>
    </header>
  )
}

/* ---------- 히어로 ---------- */
function InvoiceList({ rows, compact }) {
  const total = (s) => rows.filter((r) => r.s === s).reduce((a, r) => a + r.amount, 0)
  return (
    <div className="win">
      <div className="win__bar">
        <strong>청구서</strong>
        <span className="muted">11월</span>
      </div>
      {!compact && (
        <dl className="win__sum">
          <div>
            <dt>입금 대기</dt>
            <dd>{won(total('wait'))}</dd>
          </div>
          <div>
            <dt>연체</dt>
            <dd>{won(total('late'))}</dd>
          </div>
          <div>
            <dt>입금완료</dt>
            <dd>{won(total('done'))}</dd>
          </div>
        </dl>
      )}
      <ul className="win__rows">
        {rows.map((r) => (
          <li key={r.id} data-live={r.live ? 'true' : undefined}>
            <span className="win__who">{r.who}</span>
            <span className="win__item muted">{r.item}</span>
            <span className="win__amt">{won(r.amount)}</span>
            <Chip s={r.s} days={r.days} />
          </li>
        ))}
      </ul>
    </div>
  )
}

function Hero() {
  const [phase, restart] = useLoop(3200)
  const rows = BASE_ROWS.map((r) => (r.live && phase === 1 ? { ...r, s: 'done' } : r))
  return (
    <section className="section hero" id="top" style={{ '--h': 1 }}>
      <div className="wrap grid">
        <div className="hero__text">
          <p className="notice">월 청구서 5건까지 무료</p>
          <h1>프리랜서를 위한 청구서·입금 관리 서비스</h1>
          <p className="lead">
            청구서를 만들어 고객에게 보내고, 입금됐는지 한 화면에서 확인해요. 입금이 늦으면 먼저 알려 드려요.
          </p>
          <div className="btn-row">
            <a className="btn btn--primary" href={MAIL}>
              무료로 시작하기
            </a>
            <a className="btn btn--secondary" href="#dashboard">
              화면 보기
            </a>
          </div>
        </div>
        <div className="hero__frame" onMouseEnter={restart}>
          <div className="frame-toast" data-on={phase === 1} aria-live="polite">
            <span className="dot" aria-hidden="true" />
            모래시계 스튜디오 입금완료
          </div>
          <div role="img" aria-label="입금이 청구서 목록 화면. 입금 대기, 연체, 입금완료 금액과 청구서별 상태가 보입니다.">
            <InvoiceList rows={rows} />
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------- 화면 소개 (app-frame) ---------- */
function OpenInvoice() {
  const [phase, restart] = useLoop(3600)
  const done = phase === 1
  return (
    <div className="inv" onMouseEnter={restart}>
      <div className="inv__head">
        <div>
          <p className="t-label muted">청구서 1127</p>
          <h3>봄날 서점</h3>
        </div>
        <Chip s={done ? 'done' : 'late'} days={done ? undefined : 14} />
      </div>
      <table className="inv__tbl">
        <tbody>
          <tr>
            <td>상세페이지 디자인 1식</td>
            <td>{won(500000)}</td>
          </tr>
          <tr>
            <td>수정 2회</td>
            <td>{won(150000)}</td>
          </tr>
          <tr className="inv__tot">
            <td>합계</td>
            <td>{won(650000)}</td>
          </tr>
        </tbody>
      </table>
      <ol className="inv__log">
        <li>11월 2일 청구서를 보냈어요</li>
        <li>11월 3일 고객이 열어 봤어요</li>
        <li>11월 16일 입금 기한이 지났어요</li>
        <li data-on={done}>{done ? '11월 30일 입금을 확인했어요' : '11월 30일 알림을 보냈어요'}</li>
      </ol>
      <span className="inv__btn" data-press={!done && phase === 0 ? undefined : 'true'}>
        입금완료로 바꾸기
      </span>
    </div>
  )
}

function AppFrame() {
  return (
    <section className="section" id="dashboard" style={{ '--h': 1 }}>
      <div className="wrap">
        <div className="grid head">
          <h2 className="span-6">받을 돈을 한 화면에서 확인해요</h2>
          <div className="span-5 start-8">
            <p className="muted">
              보낸 청구서가 입금 대기, 입금완료, 연체 중 어디에 있는지 목록에서 바로 보여요. 청구서를 열면 고객에게
              보낸 내용과 처리 기록이 함께 보여요.
            </p>
            <a className="link" href="#pricing">
              요금 보기
            </a>
          </div>
        </div>
        <div className="app" role="img" aria-label="왼쪽에 청구서 목록, 오른쪽에 열어 본 청구서 1127이 보이는 입금이 화면">
          <div className="app__pane app__pane--list">
            <InvoiceList rows={BASE_ROWS} compact />
          </div>
          <div className="app__pane app__pane--open">
            <OpenInvoice />
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------- 기능 3개 ---------- */
function Composer() {
  return (
    <div className="mini" role="img" aria-label="청구서 작성 화면">
      <p className="t-label muted">받는 사람</p>
      <p className="mini__big">온결 한의원</p>
      <ul className="mini__lines">
        <li>
          <span>블로그 글 8편</span>
          <span>{won(480000)}</span>
        </li>
        <li>
          <span>입금 기한 12월 15일</span>
          <span />
        </li>
      </ul>
      <span className="mini__btn">청구서 보내기</span>
    </div>
  )
}

function StatusPicker() {
  const [phase, restart] = useLoop(3000)
  const order = ['wait', 'done']
  const cur = order[phase]
  return (
    <div className="mini" role="img" aria-label="청구서 상태를 입금 대기에서 입금완료로 바꾸는 화면" onMouseEnter={restart}>
      <p className="t-label muted">모래시계 스튜디오</p>
      <p className="mini__big">{won(1200000)}</p>
      <div className="seg">
        {['wait', 'done', 'late'].map((s) => (
          <span key={s} data-on={cur === s}>
            {LABEL[s]}
          </span>
        ))}
      </div>
    </div>
  )
}

function Reminders() {
  const [phase, restart] = useLoop(3000)
  const items = [
    { t: '기한 3일 전에 알려요', on: true },
    { t: '기한 다음 날 알려요', on: true },
    { t: '7일이 지나면 다시 알려요', on: phase === 1 },
  ]
  return (
    <div className="mini" role="img" aria-label="입금 알림 설정 화면" onMouseEnter={restart}>
      <p className="t-label muted">알림 규칙</p>
      <ul className="mini__lines">
        {items.map((i) => (
          <li key={i.t}>
            <span>{i.t}</span>
            <span className="tog" data-on={i.on} />
          </li>
        ))}
      </ul>
    </div>
  )
}

function Features() {
  return (
    <section className="section" id="features" style={{ '--h': 1 }}>
      <div className="wrap">
        <h2>청구서 업무를 줄여 주는 기능</h2>
        <div className="grid cards">
          <article className="card span-4">
            <Composer />
            <h3>청구서를 바로 보내요</h3>
            <p>받는 사람, 금액, 입금 기한만 적으면 고객에게 청구서가 가요.</p>
          </article>
          <article className="card span-4">
            <StatusPicker />
            <h3>입금 상태를 한 번에 바꿔요</h3>
            <p>입금을 확인하면 버튼 한 번으로 입금완료가 되고, 목록 합계도 바뀌어요.</p>
          </article>
          <article className="card span-4">
            <Reminders />
            <h3>연체를 먼저 알려 줘요</h3>
            <p>기한 전후로 알림 규칙을 정해 두면 늦은 입금을 놓치지 않아요.</p>
          </article>
        </div>
      </div>
    </section>
  )
}

/* ---------- 사용 방법 ---------- */
function Steps() {
  return (
    <section className="section" id="how" style={{ '--h': 1 }}>
      <div className="wrap grid split">
        <div className="span-6">
          <h2>세 단계로 끝나는 청구</h2>
          <ol className="rows">
            <li>
              <span className="num">1</span>
              <div>
                <h3>청구서를 만들어요</h3>
                <p>받는 사람과 작업 내용, 금액, 입금 기한을 적어요.</p>
              </div>
            </li>
            <li>
              <span className="num">2</span>
              <div>
                <h3>고객에게 보내요</h3>
                <p>메일로 가는 청구서를 고객이 열면 열람 기록이 남아요.</p>
              </div>
            </li>
            <li>
              <span className="num">3</span>
              <div>
                <h3>입금을 확인해요</h3>
                <p>입금이 들어오면 입금완료로 바꿔요. 늦으면 알림이 가요.</p>
              </div>
            </li>
          </ol>
        </div>
        <div className="span-5 start-8 how-pic">
          <div className="mail" role="img" aria-label="고객이 받는 청구서 메일 화면">
            <p className="t-label muted">받는 메일</p>
            <p className="mail__subj">청구서 1127 · 650,000원 · 11월 16일까지</p>
            <p className="muted">상세페이지 작업 청구서를 보내 드려요. 아래 버튼에서 내용을 확인해 주세요.</p>
            <ul className="mini__lines mail__lines">
              <li>
                <span>상세페이지 디자인 1식</span>
                <span>{won(500000)}</span>
              </li>
              <li>
                <span>수정 2회</span>
                <span>{won(150000)}</span>
              </li>
              <li>
                <strong>합계</strong>
                <strong>{won(650000)}</strong>
              </li>
            </ul>
            <span className="mini__btn">청구서 보기</span>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------- 요금 ---------- */
function Pricing() {
  return (
    <section className="section" id="pricing" style={{ '--h': 1 }}>
      <div className="wrap">
        <h2>요금제</h2>
        <div className="grid cards">
          <article className="card span-6 plan">
            <h3>무료</h3>
            <p className="plan__price">0원</p>
            <ul className="plan__list">
              <li>한 달에 청구서 5건</li>
              <li>입금 상태 목록</li>
              <li>기한 다음 날 알림</li>
            </ul>
            <a className="btn btn--secondary" href={MAIL}>
              무료로 시작하기
            </a>
          </article>
          <article className="card span-6 plan">
            <h3>프로</h3>
            <p className="plan__price">
              월 9,900원<span className="muted"> 부터</span>
            </p>
            <ul className="plan__list">
              <li>청구서 개수 제한 없음</li>
              <li>알림 규칙 직접 설정</li>
              <li>내 로고와 계좌 정보 넣기</li>
            </ul>
            <a className="btn btn--secondary" href={MAIL}>
              프로 문의하기
            </a>
          </article>
        </div>
      </div>
    </section>
  )
}

/* ---------- 질문 ---------- */
const QA = [
  ['입금은 어떻게 확인하나요?', '통장은 연결하지 않아요. 입금을 확인한 뒤 입금완료 버튼을 누르면 상태가 바로 바뀌어요.'],
  ['세금계산서도 발행되나요?', '아니요. 입금이는 청구서를 보내고 입금 여부를 관리하는 서비스예요. 세금계산서는 발행하지 않아요.'],
  ['고객도 가입해야 하나요?', '아니요. 고객은 메일로 받은 청구서를 열기만 하면 돼요.'],
  ['언제든 해지할 수 있나요?', '네. 설정에서 해지하면 다음 달부터 결제되지 않아요.'],
  ['연체 알림은 누구에게 가나요?', '내가 정한 규칙에 따라 나에게 먼저 알려 줘요. 고객에게 보낼 문구도 직접 고를 수 있어요.'],
]

function Faq() {
  return (
    <section className="section" id="faq" style={{ '--h': 1 }}>
      <div className="wrap grid split">
        <div className="span-5">
          <h2>자주 묻는 질문</h2>
          <p className="muted">더 궁금한 점은 메일로 물어봐 주세요.</p>
          <a className="link" href="mailto:hello@ipgeumi.example?subject=%EB%AC%B8%EC%9D%98">
            메일로 문의하기
          </a>
        </div>
        <div className="span-6 start-7 faq">
          {QA.map(([q, a]) => (
            <div className="faq__item" key={q}>
              <h3>{q}</h3>
              <p>{a}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------- 마무리 + 푸터 ---------- */
function Closing() {
  return (
    <footer className="closing" id="contact" style={{ '--h': 1 }}>
      <div className="wrap closing__wrap">
        <div className="close">
          <h2>첫 청구서를 오늘 보내 보세요</h2>
          <p className="muted">월 5건까지 무료예요. 카드 등록 없이 시작해요.</p>
          <a className="btn btn--primary btn--xl" href={MAIL}>
            무료로 시작하기
          </a>
        </div>
        <div className="dir">
          <div className="dir__cols">
            <div>
              <a className="brand" href="#top">
                <Mark />
                <span>입금이</span>
              </a>
            </div>
            <div>
              <p className="t-label muted">서비스</p>
              <a href="#dashboard">화면</a>
              <a href="#features">기능</a>
              <a href="#how">사용법</a>
            </div>
            <div>
              <p className="t-label muted">시작하기</p>
              <a href="#pricing">요금</a>
              <a href="#faq">질문</a>
            </div>
          </div>
          <p className="t-small muted legal">© 2026 입금이</p>
        </div>
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <>
      <Nav />
      <main id="main">
        <Hero />
        <AppFrame />
        <Features />
        <Steps />
        <Pricing />
        <Faq />
      </main>
      <Closing />
    </>
  )
}
