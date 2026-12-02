import { getDaysInMonth, startOfMonth } from "date-fns";

export const WEEKDAYS = ["일", "월", "화", "수", "목", "금", "토"];

export interface MonthCell {
  /** 빈 칸이면 null */
  day: number | null;
  key: string;
}

/**
 * 달력 한 달의 칸 배열. 앞쪽 빈 칸 + 날짜로만 구성하고, 뒤쪽은 채우지 않는다
 * (CSS grid 가 줄을 알아서 맞추므로 고정 35칸으로 자를 필요가 없다).
 */
export const monthGrid = (year: number, month: number): MonthCell[] => {
  const first = startOfMonth(new Date(year, month, 1));
  const leading = first.getDay();
  const total = getDaysInMonth(first);

  const cells: MonthCell[] = [];
  for (let i = 0; i < leading; i += 1) {
    cells.push({ day: null, key: `blank-${i}` });
  }
  for (let day = 1; day <= total; day += 1) {
    cells.push({ day, key: `day-${day}` });
  }
  return cells;
};

/** "2026년 12월 2일 (수)" */
export const formatKoreanDate = (date: Date) =>
  `${date.getFullYear()}년 ${date.getMonth() + 1}월 ${date.getDate()}일 (${
    WEEKDAYS[date.getDay()]
  })`;
