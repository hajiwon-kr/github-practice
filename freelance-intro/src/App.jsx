import { useState } from 'react'
import { NAME, EMAIL, DURATION, REVISIONS, SERVICES, SAMPLES, MAILTO } from './config.js'
import SampleFrame from './SampleFrame.jsx'
import HeroMock from './HeroMock.jsx'

const LINKS = [
  { href: '#services', label: '하는 일' },
  { href: '#process', label: '진행 과정' },
  { href: '#samples', label: '작업 샘플' },
]
const CTA = '제작 문의하기'

function Mark() {
  return (
    <svg className="mark" viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" strokeWidth="2.5" />
      <circle cx="12" cy="12" r="2.5" fill="currentColor" />
    </svg>
  )
}

function Nav() {
  const [open, setOpen] = useState(false)
  return (
    <header className="nav">
      <div className="wrap nav__bar">
        <a className="skip" href="#main">
          본문으로 건너뛰기
        </a>
        <nav className="nav__links" aria-label="주요 메뉴">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
        </nav>
        <a className="brand" href="#top" aria-label={`${NAME} 처음으로`}>
          <Mark />
          <span>{NAME}</span>
        </a>
        <div className="nav__end">
          <a className="btn btn--primary nav__cta" href={MAILTO}>
            {CTA}
          </a>
          <button className="btn btn--secondary nav__menu" aria-expanded={open} aria-controls="sheet" onClick={() => setOpen((o) => !o)}>
            {open ? '닫기' : '메뉴'}
          </button>
        </div>
      </div>
      <div id="sheet" className="sheet" data-open={open} onClick={() => setOpen(false)}>
        {LINKS.map((l) => (
          <a key={l.href} href={l.href}>
            {l.label}
          </a>
        ))}
        <a className="btn btn--primary" href={MAILTO}>
          {CTA}
        </a>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section className="section hero" id="top" style={{ '--h': 1 }}>
      <div className="wrap hero__wrap">
        <div className="hero__left">
          <div className="hero__text">
            <h1>소상공인과 개인을 위한 홈페이지 제작</h1>
            <p className="lead">
              필요한 홈페이지를 기획부터 공개까지 만들어 드려요. 어떤 홈페이지가 필요한지 알려 주시면 진행 방법을 안내해 드려요.
            </p>
            <div className="btn-row">
              <a className="btn btn--primary" href={MAILTO}>
                {CTA}
              </a>
              <a className="btn btn--secondary" href="#process">
                진행 과정 보기
              </a>
            </div>
          </div>
          <ul className="facts" aria-label="만들어 드리는 홈페이지 4가지">
            {SERVICES.map((s, i) => (
              <li key={s.name}>
                <span className="facts__n">0{i + 1}</span>
                <span>{s.name}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="hero__frame">
          {/* Stageshow로 그린 가짜 화면. 실제 대표 작업 이미지가 생기면 HeroMock 자리에 <img>를 넣어요 */}
          <HeroMock label="[대표 작업 샘플 준비 중] 예시 가게 홈페이지 화면(예시)" />
          <p className="hero__note">예시 화면</p>
        </div>
      </div>
    </section>
  )
}

function Services() {
  return (
    <section className="section ground-surface" id="services" style={{ '--h': 1 }}>
      <div className="wrap">
        <h2>만들어 드리는 홈페이지 4가지</h2>
        <ul className="list">
          {SERVICES.map((s) => (
            <li key={s.name} className="list__row">
              <h3>{s.name}</h3>
              <p>{s.line}</p>
              <p className="list__price">{s.price}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

const STEPS = [
  ['상담', '어떤 홈페이지가 필요한지 이야기를 나눠요.'],
  ['구성안', '들어갈 내용과 화면 순서를 정해요.'],
  ['시안', '디자인 시안을 보여 드려요.'],
  ['수정', `시안을 보고 고칠 곳을 알려 주세요. ${REVISIONS}`],
  ['공개', '홈페이지를 열고 사용 방법을 안내해요.'],
]

function Process() {
  return (
    <section className="section ground-surface" id="process" style={{ '--h': 1 }}>
      <div className="wrap grid">
        <div className="col-left">
          <h2>문의부터 공개까지 5단계</h2>
          <p className="muted intro">전체 진행 기간은 {DURATION}이에요.</p>
        </div>
        <ol className="steps col-right">
          {STEPS.map(([t, d], i) => (
            <li key={t}>
              <span className="steps__n">{i + 1}</span>
              <div>
                <h3>{t}</h3>
                <p>{d}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

function Samples() {
  return (
    <section className="section" id="samples" style={{ '--h': 1 }}>
      <div className="wrap">
        <h2>작업 샘플</h2>
        <div className="samples">
          {SAMPLES.map((t, i) => (
            <div className="sample" key={t}>
              {/* 실제 작업 화면 이미지가 생기면 SampleFrame 안에 <img>를 넣어 주세요 */}
              <SampleFrame label={t} last={i === SAMPLES.length - 1} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Closing() {
  return (
    <footer className="closing" id="contact" style={{ '--h': 1 }}>
      <div className="wrap closing__wrap">
        <div className="close">
          <h2>어떤 홈페이지가 필요한지 알려 주세요</h2>
          <p className="muted">이메일로도 받아요. {EMAIL}</p>
          <a className="btn btn--primary btn--xl" href={MAILTO}>
            {CTA}
          </a>
        </div>
        <div className="dir">
          <p className="dir__name">{NAME}</p>
          <div className="dir__cols">
            <div>
              <p className="t-label">둘러보기</p>
              {LINKS.map((l) => (
                <a key={l.href} href={l.href}>
                  {l.label}
                </a>
              ))}
            </div>
            <div>
              <p className="t-label">문의하기</p>
              <a href={MAILTO}>{CTA}</a>
            </div>
          </div>
          <p className="t-small legal">© 2026 {NAME}</p>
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
        <Services />
        <Process />
        <Samples />
      </main>
      <Closing />
    </>
  )
}
