import { useState } from "react";
import MonthCalendar from "./MonthCalendar";

export default {
  title: "Components/MonthCalendar",
  component: MonthCalendar,
};

/** 기록하기의 날짜 선택 — 달 이동 + 날짜 고르기 */
export const Picker = () => {
  const [month, setMonth] = useState(11);
  const [day, setDay] = useState(2);
  return (
    <div style={{ maxWidth: 300 }}>
      <MonthCalendar
        year={2026}
        month={month}
        selectedDay={day}
        onPick={setDay}
        onPrevMonth={() => setMonth((m) => (m + 11) % 12)}
        onNextMonth={() => setMonth((m) => (m + 1) % 12)}
      />
    </div>
  );
};

/** 마이 굳잉의 읽기 전용 달력 — 기록한 날만 표시 */
export const ReadOnly = () => (
  <div style={{ maxWidth: 300 }}>
    <MonthCalendar year={2026} month={11} markedDays={[2, 6, 10, 19]} />
  </div>
);
