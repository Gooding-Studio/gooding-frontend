import { layout } from "@/_shared/layout";
import { romanceScale, romanceStepColors, romanceStepLabels } from "@/_shared/colors";
import styled from "styled-components";

const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

const Head = styled.div`
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 8px;
  font-size: 13px;
`;

const Question = styled.span`
  color: ${(props) => props.theme.textTertiary};
`;

const Current = styled.strong<{ $color: string }>`
  color: ${(props) => props.$color};
  font-size: 13px;
`;

const Buttons = styled.div`
  display: flex;
  gap: 6px;
`;

const Step = styled.button<{ $active?: boolean }>`
  flex: 1;
  height: 40px;
  border-radius: ${layout.radius.md};
  border: 1px solid
    ${(props) => (props.$active ? props.theme.accent : props.theme.borderStrong)};
  background-color: ${(props) =>
    props.$active ? props.theme.accentSoft : "transparent"};
  color: ${(props) =>
    props.$active ? props.theme.accent : props.theme.textSecondary};
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;

  &:hover {
    border-color: ${(props) =>
      props.$active ? props.theme.accent : props.theme.borderHover};
  }
`;

const Ramp = styled.span`
  display: block;
  height: 6px;
  border-radius: 3px;
  background: linear-gradient(
    90deg,
    ${romanceScale[0]},
    ${romanceScale[10]},
    ${romanceScale[19]}
  );
`;

const RampLabels = styled.div`
  display: flex;
  justify-content: space-between;
  font-size: 11px;
  color: ${(props) => props.theme.textMuted};
`;

interface RomanceRatingProps {
  /** 1~5, 0 이면 아직 평가하지 않음 */
  value: number;
  onChange: (value: number) => void;
  question?: string;
  /** 색만으로는 단계를 구분할 수 없으므로 램프에는 항상 양 끝 문구를 붙인다. */
  showRamp?: boolean;
}

const RomanceRating: React.FC<RomanceRatingProps> = ({
  value,
  onChange,
  question = "이 굳이데이, 얼마나 낭만적인가요?",
  showRamp = true,
}) => {
  const currentColor = value ? romanceStepColors[value - 1] : undefined;

  return (
    <Wrapper>
      <Head>
        <Question>{question}</Question>
        <Current $color={currentColor ?? "#8E9096"}>
          {value ? romanceStepLabels[value - 1] : "평가 전"}
        </Current>
      </Head>
      <Buttons>
        {romanceStepLabels.map((label, index) => (
          <Step
            key={label}
            type="button"
            $active={value === index + 1}
            aria-label={label}
            aria-pressed={value === index + 1}
            onClick={() => onChange(index + 1)}
          >
            {index + 1}
          </Step>
        ))}
      </Buttons>
      {showRamp && (
        <>
          <Ramp />
          <RampLabels>
            <span>{romanceStepLabels[0]}</span>
            <span>잊지못할 낭만</span>
          </RampLabels>
        </>
      )}
    </Wrapper>
  );
};

export default RomanceRating;
