import Spinner from "@/components/Spinner";
import { useRouter } from "@/hooks/useRouter";
import { getAccessTokenFromLocalStorage } from "@/utils/accessTokenHandler";
import { useEffect } from "react";
import styled from "styled-components";

const Center = styled.div`
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
`;

/**
 * 진입점. 토큰이 있으면 피드로, 없으면 로그인으로 보낸다.
 * (이전에는 조건이 뒤집혀 있어 로그인한 사용자가 매번 온보딩으로 떠밀렸다)
 */
const Home = () => {
  const { routeTo } = useRouter();

  useEffect(() => {
    routeTo(getAccessTokenFromLocalStorage() ? "/feed" : "/login");
  }, []);

  return (
    <Center>
      <Spinner />
    </Center>
  );
};

export default Home;
