/** 웹 리디자인에서 확정한 레이아웃 수치. 시안(디자인 캔버스)과 같은 값을 쓴다. */
const layout = {
  /** 좌측 사이드바 너비 */
  sidebarWidth: 200,
  /** 상단바 높이 */
  topbarHeight: 69,
  /** 피드·마이 굳잉 우측 레일 */
  railMinWidth: 280,
  railMaxWidth: 340,
  /** 메이슨리 한 칼럼 기준 너비 (1440px 에서 3열) */
  masonryColumnWidth: 220,
  masonryGap: 16,
  radius: {
    sm: "6px",
    md: "8px",
    lg: "12px",
    xl: "16px",
    pill: "999px",
  },
  /** 이 폭 미만에서는 사이드바가 하단 탭으로 바뀐다 */
  breakpoint: {
    mobile: 768,
    tablet: 1024,
  },
} as const;

export default layout;
