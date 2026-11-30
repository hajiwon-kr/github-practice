// ✏️ 여기만 고치면 돼요. 정해지기 전까지는 [대괄호] 자리표시가 화면에 그대로 보여요.
// 값을 정하면 대괄호 없이 실제 내용으로 바꿔 주세요.

export const NAME = '[이름]'

// 문의 받을 이메일 주소. 정해지기 전에는 그대로 두세요(버튼은 빈 메일 작성 창이 열려요).
export const EMAIL = '[이메일 미정]'

// 전체 진행 기간과 수정 횟수
export const DURATION = '[진행 기간 미정]'
export const REVISIONS = '[수정 횟수 미정]'

// 하는 일 4가지: 이름, 한 줄 설명, 가격
export const SERVICES = [
  { name: '한 페이지 소개 홈페이지', line: '가게나 서비스, 나를 소개하는 내용을 한 페이지에 담아요.', price: '[가격 미정]' },
  { name: '소상공인 가게 홈페이지', line: '메뉴, 위치, 영업시간, 예약 안내를 보기 쉽게 정리해요.', price: '[가격 미정]' },
  { name: '포트폴리오 홈페이지', line: '작업물과 이력을 한 곳에 모아 보여 드려요.', price: '[가격 미정]' },
  { name: '이벤트·광고용 랜딩페이지', line: '광고에서 이어지는 한 페이지로 이벤트나 상품을 알려요.', price: '[가격 미정]' },
]

// 작업 샘플 자리 3개. 실제 작업이 생기면 이미지 파일을 넣고 이 칸을 바꿔 주세요.
export const SAMPLES = ['[작업 샘플 1 준비 중]', '[작업 샘플 2 준비 중]', '[작업 샘플 3 준비 중]']

// 이메일이 정해졌을 때만 받는 사람을 넣고, 아니면 받는 사람이 빈 메일 창을 열어요.
const hasEmail = !EMAIL.startsWith('[')
export const MAILTO = `mailto:${hasEmail ? EMAIL : ''}?subject=${encodeURIComponent('홈페이지 제작 문의')}`
