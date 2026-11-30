import { useEffect, useLayoutEffect, useRef, useState } from 'react'
// Stageshow 스킬의 창 틀(Window)을 "작업 샘플이 들어올 자리"로 빌려 쓴 컴포넌트예요.
// 이미지를 받으면 아래 <div className="sample-slot"> 안의 글자 대신 <img>를 넣으면 돼요.
import { Stage, Window } from './stageshow/index.ts'

// 화면 크기에 따라 세로/가로 비율을 바꿔요 (PC 4:5, 태블릿 3:2, 폰 2칸 4:5 + 마지막 1칸 4:3)
function useRatio(last) {
  const [ratio, setRatio] = useState(5 / 4)
  useEffect(() => {
    const tablet = window.matchMedia('(max-width: 1023px)')
    const phone = window.matchMedia('(max-width: 639px)')
    const update = () => setRatio(phone.matches ? (last ? 3 / 4 : 5 / 4) : tablet.matches ? 2 / 3 : 5 / 4)
    update()
    tablet.addEventListener('change', update)
    phone.addEventListener('change', update)
    return () => {
      tablet.removeEventListener('change', update)
      phone.removeEventListener('change', update)
    }
  }, [last])
  return ratio
}

// 틀 안의 색은 스킬 기본 회색 대신 이 페이지의 색(--surface, --line)을 그대로 쓰도록 맞춰요.
const TOKENS = {
  '--ss-canvas': 'var(--surface)',
  '--ss-chrome': 'var(--surface)',
  '--ss-surface': 'var(--surface)',
  '--ss-line': 'var(--line)',
  '--ss-shadow-window': 'none',
  '--ss-radius-window': '0px',
}

// fill: 부모가 정해 준 폭·높이를 그대로 채워요 (첫 화면 틀). 아니면 ratio로 높이를 정해요 (작업 샘플 칸).
export default function SampleFrame({ label, last = false, fill = false }) {
  const ref = useRef(null)
  const ratio = useRatio(last)
  const [box, setBox] = useState({ w: 400, h: 500 })
  useLayoutEffect(() => {
    const node = ref.current
    if (!node) return undefined
    const measure = () => {
      if (node.clientWidth) setBox({ w: node.clientWidth, h: fill ? node.clientHeight || 500 : Math.round(node.clientWidth * ratio) })
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(node)
    return () => observer.disconnect()
  }, [fill, ratio])
  return (
    <div ref={ref} className={`sample-frame${fill ? ' sample-frame--fill' : ''}`} role="img" aria-label={label}>
      <Stage width={box.w} height={box.h} specimen tokens={TOKENS}>
        {() => (
          <Window lights="grey" style={{ width: box.w, height: box.h }}>
            <div className="sample-slot">{label}</div>
          </Window>
        )}
      </Stage>
    </div>
  )
}
