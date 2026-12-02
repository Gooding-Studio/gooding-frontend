/**
 * 낭만러 레벨.
 *
 * 앱에는 "LV1.초보 낭만러" 라벨만 있고 단계 기준이 정의되어 있지 않아, 기록 수 기준의
 * 잠정 규칙을 둔다. 기획이 확정되면 이 표만 바꾸면 전체 화면에 반영된다.
 */
const LEVELS = [
  { level: 1, name: "초보 낭만러", min: 0 },
  { level: 2, name: "낭만 수집가", min: 15 },
  { level: 3, name: "낭만 탐험가", min: 40 },
  { level: 4, name: "낭만 장인", min: 80 },
  { level: 5, name: "낭만 그 자체", min: 150 },
];

export interface LevelInfo {
  level: number;
  name: string;
  /** "LV1. 초보 낭만러" */
  label: string;
  /** 다음 레벨 정보. 최고 레벨이면 null */
  next: { level: number; name: string; label: string; remain: number } | null;
  /** 현재 레벨 구간에서의 진행률 0~1. 최고 레벨이면 1 */
  progress: number;
}

export const levelOf = (recordCount: number): LevelInfo => {
  const index = LEVELS.reduce(
    (found, tier, i) => (recordCount >= tier.min ? i : found),
    0
  );
  const current = LEVELS[index];
  const next = LEVELS[index + 1];

  return {
    level: current.level,
    name: current.name,
    label: `LV${current.level}. ${current.name}`,
    next: next
      ? {
          level: next.level,
          name: next.name,
          label: `LV${next.level}. ${next.name}`,
          remain: next.min - recordCount,
        }
      : null,
    progress: next
      ? Math.min(
          1,
          (recordCount - current.min) / Math.max(1, next.min - current.min)
        )
      : 1,
  };
};
