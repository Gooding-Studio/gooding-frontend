import { CATEGORIES } from "@/api/const";
import { interestAtom, userAtom } from "@/atoms/user";
import Icon from "@/foundations/Icon";
import { PrimaryButton, Subtle } from "@/components/ui";
import { useRouter } from "@/hooks/useRouter";
import { IInterest, IUser } from "@/types/user";
import { useRecoilState } from "recoil";
import {
  CategoryGrid,
  CategoryTile,
  Field,
  FieldHead,
  Footer,
  Frame,
  Header,
  Hint,
  NameInput,
  StepBar,
  StepBars,
  Steps,
} from "./Onboarding.styled";

const MAX_NAME = 15;
const MIN_INTERESTS = 3;

const categories = CATEGORIES.filter(
  (category) => category.interestCode !== "10"
);

const Onboarding = () => {
  const { routeTo } = useRouter();
  const [interests, setInterests] = useRecoilState<IInterest[]>(interestAtom);
  const [userProfile, setUserProfile] = useRecoilState<IUser | null>(userAtom);

  const name = userProfile?.name ?? "";
  const nameTooLong = name.length > MAX_NAME;
  const enoughInterests = interests.length >= MIN_INTERESTS;
  const canSubmit = name.trim().length > 0 && !nameTooLong && enoughInterests;

  const changeName = (event: React.ChangeEvent<HTMLInputElement>) => {
    setUserProfile({ ...(userProfile ?? { name: "" }), name: event.target.value });
  };

  const toggleInterest = (category: IInterest) => {
    setInterests((previous) =>
      previous.some((item) => item.interestCode === category.interestCode)
        ? previous.filter((item) => item.interestCode !== category.interestCode)
        : [...previous, category]
    );
  };

  const submit = () => {
    if (!canSubmit) return;
    setUserProfile({ ...(userProfile as IUser), name: name.trim(), interests });
    routeTo("/welcome");
  };

  /** 다음 버튼이 막혀 있을 때 왜 막혔는지 알려준다. */
  const blockedReason = !name.trim()
    ? "닉네임을 입력해주세요."
    : nameTooLong
    ? `닉네임은 ${MAX_NAME}자 이내로 입력해주세요.`
    : !enoughInterests
    ? `카테고리를 ${MIN_INTERESTS - interests.length}개 더 골라주세요.`
    : "";

  return (
    <Frame>
      <Steps>
        <StepBars>
          <StepBar $done />
          <StepBar $done={false} />
        </StepBars>
        1 / 2 단계
      </Steps>

      <Header>
        <h1>굳잉에서 어떻게 불릴까요?</h1>
        <p>
          닉네임과 관심 카테고리를 정하면 피드가 그에 맞게 채워집니다. 나중에
          언제든 바꿀 수 있어요.
        </p>
      </Header>

      <Field>
        <FieldHead>
          <strong>닉네임</strong>
          <span>
            {name.length} / {MAX_NAME}
          </span>
        </FieldHead>
        <NameInput
          value={name}
          $error={nameTooLong}
          placeholder="닉네임 입력"
          aria-invalid={nameTooLong}
          onChange={changeName}
        />
        {nameTooLong && (
          <Hint $error>{MAX_NAME}자 이내로 입력해주세요.</Hint>
        )}
      </Field>

      <Field>
        <FieldHead>
          <strong>관심 카테고리</strong>
          <span>
            {interests.length}개 선택 · 최소 {MIN_INTERESTS}개
          </span>
        </FieldHead>
        <CategoryGrid>
          {categories.map((category) => {
            const selected = interests.some(
              (item) => item.interestCode === category.interestCode
            );
            return (
              <CategoryTile
                key={category.interestCode}
                type="button"
                $selected={selected}
                aria-pressed={selected}
                onClick={() =>
                  toggleInterest({
                    interestCode: category.interestCode,
                    interestName: category.interestName,
                  })
                }
              >
                <Icon
                  icon={category.icon}
                  minX="10"
                  minY="10"
                  viewBoxWidth="30"
                  viewBoxHeight="30"
                  width="28"
                  height="28"
                />
                {category.interestName}
              </CategoryTile>
            );
          })}
        </CategoryGrid>
      </Field>

      <Footer>
        <PrimaryButton
          type="button"
          onClick={submit}
          disabled={!canSubmit}
          style={{ height: 48, padding: "0 28px", fontSize: 15 }}
        >
          다음
        </PrimaryButton>
        {blockedReason && <Subtle>{blockedReason}</Subtle>}
      </Footer>
    </Frame>
  );
};

export default Onboarding;
