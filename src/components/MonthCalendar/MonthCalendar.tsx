import { monthGrid, WEEKDAYS } from "@/_shared/date/month";
import { layout } from "@/_shared/layout";
import styled from "styled-components";
import { ChevronLeftIcon, ChevronRightIcon } from "@/_shared/icons/line";
import { IconButton } from "@/components/ui";

const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const Head = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;

  strong {
    font-size: 13px;
  }
`;

const Weekdays = styled.div`
  display: grid;
  grid-template-columns: repeat(7, minmax(0, 1fr));
  gap: 3px;
  font-size: 11px;
  color: ${(props) => props.theme.textMuted};
  text-align: center;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(7, minmax(0, 1fr));
  gap: 3px;
`;

const Cell = styled.button<{ $selected?: boolean; $marked?: boolean }>`
  height: 34px;
  border: 0;
  border-radius: ${layout.radius.md};
  font-size: 13px;
  font-weight: ${(props) => (props.$selected || props.$marked ? 700 : 500)};
  cursor: ${(props) => (props.disabled ? "default" : "pointer")};
  background-color: ${(props) =>
    props.$selected || props.$marked ? props.theme.accent : "transparent"};
  color: ${(props) =>
    props.$selected || props.$marked
      ? props.theme.onAccent
      : props.theme.textSecondary};

  &:hover:not(:disabled) {
    background-color: ${(props) =>
      props.$selected || props.$marked
        ? props.theme.accent
        : props.theme.surfaceHover};
  }
`;

const Blank = styled.span`
  height: 34px;
`;

interface MonthCalendarProps {
  year: number;
  /** 0 ~ 11 */
  month: number;
  selectedDay?: number | null;
  /** 점을 찍을 날짜들 (기록한 날) */
  markedDays?: number[];
  onPick?: (day: number) => void;
  onPrevMonth?: () => void;
  onNextMonth?: () => void;
}

const MonthCalendar: React.FC<MonthCalendarProps> = ({
  year,
  month,
  selectedDay,
  markedDays,
  onPick,
  onPrevMonth,
  onNextMonth,
}) => {
  const cells = monthGrid(year, month);
  const marked = new Set(markedDays ?? []);

  return (
    <Wrapper>
      <Head>
        {onPrevMonth ? (
          <IconButton type="button" aria-label="이전 달" onClick={onPrevMonth}>
            <ChevronLeftIcon size={16} />
          </IconButton>
        ) : (
          <span />
        )}
        <strong>
          {year}년 {month + 1}월
        </strong>
        {onNextMonth ? (
          <IconButton type="button" aria-label="다음 달" onClick={onNextMonth}>
            <ChevronRightIcon size={16} />
          </IconButton>
        ) : (
          <span />
        )}
      </Head>
      <Weekdays>
        {WEEKDAYS.map((weekday) => (
          <span key={weekday}>{weekday}</span>
        ))}
      </Weekdays>
      <Grid>
        {cells.map((cell) =>
          cell.day === null ? (
            <Blank key={cell.key} />
          ) : (
            <Cell
              key={cell.key}
              type="button"
              disabled={!onPick}
              $selected={selectedDay === cell.day}
              $marked={marked.has(cell.day)}
              aria-current={selectedDay === cell.day ? "date" : undefined}
              onClick={onPick ? () => onPick(cell.day as number) : undefined}
            >
              {cell.day}
            </Cell>
          )
        )}
      </Grid>
    </Wrapper>
  );
};

export default MonthCalendar;
