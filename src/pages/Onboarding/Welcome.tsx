import { updateMember } from "@/api/login";
import { userAtom } from "@/atoms/user";
import Spinner from "@/components/Spinner";
import { GhostButton, PrimaryButton } from "@/components/ui";
import { useRouter } from "@/hooks/useRouter";
import { IUser } from "@/types/user";
import { getAccessTokenFromLocalStorage } from "@/utils/accessTokenHandler";
import { useEffect, useState } from "react";
import { useRecoilValue } from "recoil";
import TypeIt from "typeit-react";
import {
  Art,
  Frame,
  Lead,
  Loading,
  Message,
  Summary,
  Tag,
} from "./Welcome.styled";
import WelcomeArt from "./WelcomeArt";

const Welcome = () => {
  const { routeTo } = useRouter();
  const userProfile = useRecoilValue<IUser | null>(userAtom);
  const [saving, setSaving] = useState(false);

  const ready =
    !!userProfile?.name && (userProfile?.interests?.length ?? 0) >= 3;

  useEffect(() => {
    if (!ready) routeTo("/onboarding");
  }, []);

  const start = async () => {
    if (!userProfile || saving) return;
    setSaving(true);
    await updateMember(getAccessTokenFromLocalStorage(), userProfile);
    routeTo("/feed");
  };

  if (!ready) {
    return (
      <Loading>
        <Spinner />
      </Loading>
    );
  }

  return (
    <Frame>
      <Art>
        <WelcomeArt />
      </Art>

      <Message>
        <TypeIt options={{ speed: 45, cursor: false }}>
          {`${userProfile?.name}님, 환영합니다.`}
        </TypeIt>
      </Message>

      <Lead>
        이제 굳이 해본 하루를 남길 수 있어요. 사진 한 장과 낭만 평가면 충분합니다.
      </Lead>

      <Summary>
        {userProfile?.interests?.map((interest) => (
          <Tag key={interest.interestCode}>{interest.interestName}</Tag>
        ))}
      </Summary>

      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", justifyContent: "center" }}>
        <GhostButton
          type="button"
          onClick={() => routeTo("/onboarding")}
          style={{ height: 48, padding: "0 20px" }}
        >
          다시 고르기
        </GhostButton>
        <PrimaryButton
          type="button"
          onClick={start}
          disabled={saving}
          style={{ height: 48, padding: "0 28px", fontSize: 15 }}
        >
          {saving ? "저장 중…" : "굳잉 시작하기"}
        </PrimaryButton>
      </div>
    </Frame>
  );
};

export default Welcome;
