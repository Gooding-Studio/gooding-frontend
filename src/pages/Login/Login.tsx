import { CheckIcon } from "@/_shared/icons/line";
import { getCurrentUserInfoWithToken } from "@/api/login";
import { KAKAO_CLIENT_ID, KAKAO_REDIRECT_URI } from "@/api/const";
import Spinner from "@/components/Spinner";
import { useRouter } from "@/hooks/useRouter";
import { getAccessTokenFromLocalStorage } from "@/utils/accessTokenHandler";
import { useEffect, useState } from "react";
import {
  Brand,
  Buttons,
  Card,
  CardHead,
  GoogleButton,
  KakaoButton,
  Lead,
  Loading,
  Logo,
  Notice,
  Panel,
  Point,
  Points,
  Soon,
  Split,
  Tagline,
} from "./Login.styled";

const POINTS = [
  "굳이 해본 하루를 사진과 함께 남깁니다",
  "낭만 지수 1~5단계로 그날의 밀도를 기록합니다",
  "달마다 쌓인 굳이데이를 한눈에 돌아봅니다",
];

const KakaoGlyph = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
    <path
      fill="currentColor"
      d="M12 3C6.99 3 3 6.2 3 10.14c0 2.52 1.67 4.73 4.18 6l-1 3.7c-.1.33.27.6.56.41l4.43-2.93c.27.02.55.03.83.03 5.01 0 9-3.2 9-7.21C21 6.2 17.01 3 12 3Z"
    />
  </svg>
);

const GoogleGlyph = () => (
  <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true">
    <path
      fill="#4285F4"
      d="M45.12 24.5c0-1.56-.14-3.06-.4-4.5H24v8.51h11.84c-.51 2.75-2.06 5.08-4.39 6.64v5.52h7.11c4.16-3.83 6.56-9.47 6.56-16.17Z"
    />
    <path
      fill="#34A853"
      d="M24 46c5.94 0 10.92-1.97 14.56-5.33l-7.11-5.52c-1.97 1.32-4.49 2.1-7.45 2.1-5.73 0-10.58-3.87-12.31-9.07H4.34v5.7C7.96 41.07 15.4 46 24 46Z"
    />
    <path
      fill="#FBBC05"
      d="M11.69 28.18c-.44-1.32-.69-2.73-.69-4.18s.25-2.86.69-4.18v-5.7H4.34A21.99 21.99 0 0 0 2 24c0 3.55.85 6.91 2.34 9.88l7.35-5.7Z"
    />
    <path
      fill="#EA4335"
      d="M24 10.75c3.23 0 6.13 1.11 8.41 3.29l6.31-6.31C34.91 4.18 29.93 2 24 2 15.4 2 7.96 6.93 4.34 14.12l7.35 5.7c1.73-5.2 6.58-9.07 12.31-9.07Z"
    />
  </svg>
);

const Login = () => {
  const { routeTo } = useRouter();
  const [checking, setChecking] = useState(!!getAccessTokenFromLocalStorage());
  const kakaoUrl = `https://kauth.kakao.com/oauth/authorize?client_id=${KAKAO_CLIENT_ID}&redirect_uri=${KAKAO_REDIRECT_URI}&response_type=code`;

  /**
   * 이미 로그인한 사용자는 온보딩을 마쳤는지 보고 보낸다.
   * (예전에는 무조건 /onboarding 으로 보내서, 기존 회원도 매번 온보딩을 다시 봤다)
   */
  useEffect(() => {
    const token = getAccessTokenFromLocalStorage();
    if (!token) return;

    let cancelled = false;
    (async () => {
      const profile = await getCurrentUserInfoWithToken(token);
      if (cancelled) return;

      const onboarded = !!profile?.name && (profile.interests?.length ?? 0) >= 3;
      routeTo(onboarded ? "/feed" : "/onboarding");
      setChecking(false);
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  if (checking) {
    return (
      <Loading>
        <Spinner />
      </Loading>
    );
  }

  return (
    <Split>
      <Brand>
        <Logo>
          Gooding<span>.</span>
        </Logo>
        <Tagline>굳이 안 해도 되는 일을 굳이 한 하루를 남깁니다.</Tagline>
        <Lead>
          새벽 네 시에 일어나 일출을 보러 가고, 한 시간을 기다려 국밥을 먹는 일.
          누가 시키지 않았지만 그래서 기억에 남는 하루를 기록하세요.
        </Lead>
        <Points>
          {POINTS.map((point) => (
            <Point key={point}>
              <span className="mark">
                <CheckIcon size={12} strokeWidth={3} />
              </span>
              {point}
            </Point>
          ))}
        </Points>
      </Brand>

      <Panel>
        <Card>
          <CardHead>
            <h2>시작하기</h2>
            <p>소셜 계정으로 바로 시작할 수 있어요.</p>
          </CardHead>

          <Buttons>
            <KakaoButton href={kakaoUrl}>
              <KakaoGlyph />
              카카오로 계속하기
            </KakaoButton>
            <GoogleButton type="button" disabled>
              <GoogleGlyph />
              Google로 계속하기
              <Soon>준비 중</Soon>
            </GoogleButton>
          </Buttons>

          <Notice>
            계속 진행하면 서비스 이용약관과 개인정보 처리방침에 동의하게 됩니다.
          </Notice>
        </Card>
      </Panel>
    </Split>
  );
};

export default Login;
