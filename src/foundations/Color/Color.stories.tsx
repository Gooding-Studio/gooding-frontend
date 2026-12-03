import { romanceScale, romanceStepColors, romanceStepLabels } from "@/_shared/colors";
import { darkTheme } from "@/theme";
import styled from "styled-components";

export default {
  title: "Foundations/Color",
};

/** 웹 리디자인에서 실제로 쓰는 의미 토큰. 값이 아니라 역할로 고른다. */
const semantic: { name: string; value: string; note: string }[] = [
  { name: "bgColor", value: darkTheme.bgColor, note: "페이지 배경" },
  { name: "surface", value: darkTheme.surface, note: "카드 · 입력 배경" },
  { name: "surfaceHover", value: darkTheme.surfaceHover, note: "호버 · 선택 배경" },
  { name: "border", value: darkTheme.border, note: "기본 테두리" },
  { name: "borderStrong", value: darkTheme.borderStrong, note: "입력 테두리" },
  { name: "borderHover", value: darkTheme.borderHover, note: "호버 테두리" },
  { name: "textColor", value: darkTheme.textColor, note: "본문" },
  { name: "textSecondary", value: darkTheme.textSecondary, note: "보조 본문" },
  { name: "textTertiary", value: darkTheme.textTertiary, note: "설명" },
  { name: "textMuted", value: darkTheme.textMuted, note: "라벨 (11~12px 최소)" },
  { name: "accent", value: darkTheme.accent, note: "포인트 · 주요 버튼" },
  { name: "accentHover", value: darkTheme.accentHover, note: "포인트 호버" },
  { name: "danger", value: darkTheme.danger, note: "삭제 · 오류" },
];

export const Tokens = () => (
  <Grid>
    {semantic.map((token) => (
      <Box key={token.name}>
        <Swatch style={{ backgroundColor: token.value }} />
        <Name>{token.name}</Name>
        <Meta>{token.value}</Meta>
        <Meta>{token.note}</Meta>
      </Box>
    ))}
  </Grid>
);

/**
 * 낭만 단계 색. 명도가 거의 같고(L ≈ 0.835) 색상만 바뀌므로 인접 단계를
 * 색만으로 구분할 수 없다 — 반드시 점수나 문구와 함께 쓴다.
 */
export const RomanceScale = () => (
  <Section>
    <Caption>
      20단계 램프 — 명도가 거의 일정해서 단독으로 크기·순서를 나타내는 데
      쓰면 안 된다.
    </Caption>
    <Ramp>
      {romanceScale.map((color, index) => (
        <span
          key={color}
          title={`${index + 1}단계 ${color}`}
          style={{ backgroundColor: color }}
        />
      ))}
    </Ramp>

    <Caption>5단계 대표 색 — 항상 문구와 함께 쓴다.</Caption>
    <Steps>
      {romanceStepColors.map((color, index) => (
        <Step key={color}>
          <Dot style={{ backgroundColor: color }} />
          <div>
            <Name>{index + 1}단계</Name>
            <Meta>{romanceStepLabels[index]}</Meta>
            <Meta>{color}</Meta>
          </div>
        </Step>
      ))}
    </Steps>
  </Section>
);

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
  gap: 20px;
`;

const Box = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

const Swatch = styled.div`
  height: 72px;
  border-radius: 10px;
  border: 1px solid ${(props) => props.theme.border};
  margin-bottom: 4px;
`;

const Name = styled.div`
  font-size: 13px;
  font-weight: 700;
  color: ${(props) => props.theme.textColor};
`;

const Meta = styled.div`
  font-size: 12px;
  color: ${(props) => props.theme.textTertiary};
`;

const Section = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  max-width: 720px;
`;

const Caption = styled.p`
  margin: 12px 0 0;
  font-size: 13px;
  line-height: 1.7;
  color: ${(props) => props.theme.textTertiary};
`;

const Ramp = styled.div`
  display: flex;
  height: 40px;
  border-radius: 8px;
  overflow: hidden;

  span {
    flex: 1;
  }
`;

const Steps = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
`;

const Step = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 10px;
`;

const Dot = styled.span`
  width: 16px;
  height: 16px;
  border-radius: 50%;
  margin-top: 2px;
`;
