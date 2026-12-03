import { createBrowserRouter } from "react-router-dom";
import { Router as RemixRouter } from "@remix-run/router/dist/router";
import {
  Feed,
  Home,
  Login,
  MyRecord,
  Onboarding,
  Record,
  Search,
  Setting,
  SocialLogin,
  Welcome,
} from "./pages";
import { SidebarElement } from "./types/sidebar";
import Layout from "./layout/Layout";
import {
  BookmarkIcon,
  FeedIcon,
  PlusIcon,
  UserIcon,
} from "./_shared/icons/line";

const routerData: RouterElement[] = [
  {
    id: 0,
    path: "/",
    label: "Home",
    element: <Home />,
    withAuth: false,
    withSidebar: false,
  },
  {
    id: 1,
    path: "/login",
    label: "로그인",
    element: <Login />,
    withAuth: false,
    withSidebar: false,
  },
  {
    id: 2,
    path: "/oauth/kakao",
    label: "소셜로그인",
    element: <SocialLogin />,
    withAuth: false,
    withSidebar: false,
  },
  {
    id: 3,
    path: "/onboarding",
    label: "온보딩",
    element: <Onboarding />,
    withAuth: true,
    withSidebar: false,
  },
  {
    id: 4,
    path: "/welcome",
    label: "환영",
    element: <Welcome />,
    withAuth: true,
    withSidebar: false,
  },
  {
    id: 5,
    path: "/feed",
    label: "피드",
    image: <FeedIcon size={18} />,
    element: <Feed />,
    withAuth: true,
    withSidebar: true,
    inMenu: true,
  },
  {
    id: 6,
    path: "/record",
    label: "기록하기",
    image: <PlusIcon size={18} />,
    element: <Record />,
    withAuth: true,
    withSidebar: true,
    inMenu: true,
  },
  {
    id: 7,
    path: "/my/record",
    label: "마이 굳잉",
    image: <UserIcon size={18} />,
    element: <MyRecord />,
    withAuth: true,
    withSidebar: true,
    inMenu: true,
  },
  {
    id: 8,
    path: "/my/saved",
    label: "저장함",
    image: <BookmarkIcon size={18} />,
    element: <MyRecord />,
    withAuth: true,
    withSidebar: true,
    inMenu: true,
  },
  {
    id: 9,
    path: "/search",
    label: "검색",
    element: <Search />,
    withAuth: true,
    withSidebar: true,
  },
  {
    id: 11,
    path: "/setting",
    label: "설정",
    element: <Setting />,
    withAuth: true,
    // 앱 안의 화면이므로 사이드바·상단바를 유지한다 (메뉴에는 노출하지 않음)
    withSidebar: true,
  },
];

export const routers: RemixRouter = createBrowserRouter(
  // GeneralLayout 에는 페이지 컴포넌트를 children 으로 전달
  routerData.map((router) => {
    return {
      path: router.path,
      element: <Layout>{router}</Layout>,
      children: router.children?.map((child) => ({
        path: child.path,
        label: child.label,
        element: child.element,
        withAuth: true,
        withSidebar: false,
      })),
    };
  })
);

export const SidebarContent: SidebarElement[] = routerData.reduce(
  (prev, router) => {
    // 인증이 필요한 페이지만 사이드바에 표시하기
    if (!router.withAuth) return prev;
    return [
      ...prev,
      {
        id: router.id,
        path: router.path,
        label: router.label,
        image: router.image,
        withSidebar: router.withSidebar,
        inMenu: router.inMenu,
      },
    ];
  },
  [] as SidebarElement[]
);
