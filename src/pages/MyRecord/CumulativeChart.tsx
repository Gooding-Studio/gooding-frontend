import { colors } from "@/_shared/colors";

interface CumulativeChartProps {
  /** 1월 ~ 12월 누적 기록 수 (길이 12) */
  cumulative: number[];
  year: number;
}

const WIDTH = 340;
const HEIGHT = 124;
const LEFT = 20;
const RIGHT = 320;
const TOP = 20;
const BASE = 100;

/**
 * 누적 기록 추이. 측정값은 "시간에 따른 수준"이라 선으로 그린다.
 * 단일 시리즈라 범례 없이 끝점만 직접 라벨링하고, 각 점은 title 로 값을 읽을 수 있게 한다.
 */
const CumulativeChart: React.FC<CumulativeChartProps> = ({
  cumulative,
  year,
}) => {
  const max = Math.max(1, ...cumulative);
  const step = (RIGHT - LEFT) / (cumulative.length - 1);

  const points = cumulative.map((value, index) => ({
    x: Math.round(LEFT + index * step),
    y: Math.round(BASE - (value / max) * (BASE - TOP)),
    value,
    month: index + 1,
  }));

  const line = points.map((point) => `${point.x},${point.y}`).join(" ");
  const area = `M${points
    .map((point) => `${point.x},${point.y}`)
    .join(" L")} L${RIGHT},${BASE} L${LEFT},${BASE} Z`;
  const last = points[points.length - 1];

  return (
    <svg
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      role="img"
      aria-label={`${year}년 누적 기록 추이: 1월 ${cumulative[0]}개에서 12월 ${last.value}개`}
      style={{ width: "100%", height: 132 }}
    >
      <line x1={LEFT} y1={TOP} x2={RIGHT} y2={TOP} stroke={colors.border} />
      <line
        x1={LEFT}
        y1={BASE}
        x2={RIGHT}
        y2={BASE}
        stroke={colors.borderStrong}
      />
      <path d={area} fill="rgba(60, 239, 163, 0.12)" />
      <polyline
        points={line}
        fill="none"
        stroke={colors.green50}
        strokeWidth={2}
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      {points.map((point) => (
        <circle
          key={point.month}
          cx={point.x}
          cy={point.y}
          r={3}
          fill={colors.green50}
          stroke={colors.surface}
          strokeWidth={2}
        >
          <title>{`${point.month}월 누적 ${point.value}개`}</title>
        </circle>
      ))}
      <text
        x={RIGHT}
        y={11}
        textAnchor="end"
        fontSize={11}
        fontWeight={700}
        fill={colors.green50}
      >
        {last.value}개
      </text>
      <text x={LEFT} y={116} fontSize={10} fill={colors.textMuted}>
        1월
      </text>
      <text
        x={(LEFT + RIGHT) / 2}
        y={116}
        textAnchor="middle"
        fontSize={10}
        fill={colors.textMuted}
      >
        6월
      </text>
      <text
        x={RIGHT}
        y={116}
        textAnchor="end"
        fontSize={10}
        fill={colors.textMuted}
      >
        12월
      </text>
    </svg>
  );
};

export default CumulativeChart;
