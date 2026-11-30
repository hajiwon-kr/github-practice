import { useLayoutEffect, useRef, useState } from 'react'
// Stageshow 본래 기능: 가짜 제품 화면 그리기. 브라우저 창 안에 "예시 가게" 홈페이지를 그려요.
// 글자는 일반적인 말("예시 가게", "예시 메뉴")만 쓰고, 가격·설명은 회색 막대(Bar)로 둬요.
import { Bar, Button, Row, Stage, Text, Window } from './stageshow/index.ts'

const TOKENS = { '--ss-font': 'var(--font)' }

export default function HeroMock({ label }) {
  const ref = useRef(null)
  const [box, setBox] = useState({ w: 628, h: 688 })
  useLayoutEffect(() => {
    const node = ref.current
    if (!node) return undefined
    const measure = () => {
      if (node.clientWidth && node.clientHeight) setBox({ w: node.clientWidth, h: node.clientHeight })
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  const { w, h } = box
  const inset = 40 // 창이 틀의 왼쪽·위에서 떨어진 거리
  const visW = w - inset // 틀 안에서 보이는 창의 폭
  const visH = h - inset
  const bleedR = Math.round(w * 0.14) // 오른쪽으로 잘려 나가는 부분 (회색 사진 칸만 걸쳐요)
  const bleedB = 120 // 아래로 잘려 나가는 부분 (막대만 걸쳐요)
  // 글자가 있는 부분은 모두 보이는 영역 안에 두고, 메뉴 줄 수와 사진 칸 높이를 남는 높이에 맞춰요
  const fixed = 38 + 48 + 16 + 16 + 24 + 16 + 88 + 24 // 창 막대·상단·여백·제목·정보 블록
  const rows = Math.max(2, Math.min(4, Math.floor((visH - fixed - 110) / 52)))
  const photo = Math.max(96, Math.min(210, visH - fixed - rows * 52))

  return (
    <div ref={ref} className="hero-mock" role="img" aria-label={label}>
      <Stage width={w} height={h} specimen palette="mono" tokens={TOKENS}>
        {() => (
          <Window
            url="example.com"
            urlShape="pill"
            className="hm-window"
            style={{ position: 'absolute', left: inset, top: inset, width: visW + bleedR, height: visH + bleedB }}
          >
            <div className="hm-page" style={{ '--vis': `${visW}px` }}>
              <div className="hm-nav">
                <Text className="hm-name">예시 가게</Text>
                <span className="hm-links">
                  <Bar w={28} tone={3} />
                  <Bar w={34} tone={3} />
                  <Bar w={26} tone={3} />
                </span>
                <Button variant="primary" size="small">예약하기</Button>
              </div>
              <div className="hm-photo" style={{ height: photo }} />
              <Text className="hm-h">메뉴</Text>
              <div className="hm-list">
                {Array.from({ length: rows }, (_, i) => (
                  <Row
                    key={i}
                    pad={0}
                    className="hm-row"
                    lead={<Bar w={36} h={36} r={6} tone={2} />}
                    title={<Text className="hm-rt">예시 메뉴 {i + 1}</Text>}
                  >
                    <Bar w={34} tone={3} />
                  </Row>
                ))}
              </div>
              <div className="hm-info">
                <div className="hm-block">
                  <Text className="hm-h">영업시간</Text>
                  <Bar w={90} tone={3} />
                  <Bar w={64} tone={2} />
                </div>
                <div className="hm-block">
                  <Text className="hm-h">위치</Text>
                  <Bar w={96} tone={3} />
                  <Bar w={58} tone={2} />
                </div>
              </div>
              <div className="hm-more">
                <Bar w={140} tone={2} />
                <Bar w={96} tone={2} />
              </div>
            </div>
          </Window>
        )}
      </Stage>
    </div>
  )
}
