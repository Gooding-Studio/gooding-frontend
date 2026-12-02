import { getCurrentUserInfoWithToken } from "@/api/login";
import { interestAtom, userAtom } from "@/atoms/user";
import BottomTab from "@/components/BottomTab";
import Sidebar from "@/components/Sidebar";
import Spinner from "@/components/Spinner";
import TopBar from "@/components/TopBar";
import { useRouter } from "@/hooks/useRouter";
import { SidebarContent } from "@/router";
import { getAccessTokenFromLocalStorage } from "@/utils/accessTokenHandler";
import { useCallback, useEffect } from "react";
import { useRecoilState, useSetRecoilState } from "recoil";
import {
  Centered,
  Column,
  Loading,
  Main,
  Shell,
} from "./GeneralLayout.styled";

interface GeneralLayoutProps {
  children: React.ReactNode;
  withSidebar?: boolean;
}

const GeneralLayout: React.FC<GeneralLayoutProps> = ({
  children,
  withSidebar,
}) => {
  const [userProfile, setUserProfile] = useRecoilState(userAtom);
  const setInterests = useSetRecoilState(interestAtom);
  const { routeTo } = useRouter();

  const fetchUserProfile = useCallback(async () => {
    const userProfileResponse = await getCurrentUserInfoWithToken(
      getAccessTokenFromLocalStorage()
    );

    if (!userProfileResponse) {
      routeTo("/login");
      return;
    }

    setUserProfile(userProfileResponse);
    if (userProfileResponse.interests) {
      setInterests(userProfileResponse.interests);
    }
  }, []);

  useEffect(() => {
    fetchUserProfile();
  }, []);

  if (!userProfile?.id) {
    return (
      <Loading>
        <Spinner />
      </Loading>
    );
  }

  if (!withSidebar) {
    return <Centered>{children}</Centered>;
  }

  return (
    <Shell>
      <Sidebar sidebarContent={SidebarContent} />
      <Column>
        <TopBar userProfile={userProfile} />
        <Main>{children}</Main>
      </Column>
      <BottomTab />
    </Shell>
  );
};

export default GeneralLayout;
