import {
  FeedIcon,
  PlusIcon,
  SearchIcon,
  UserIcon,
} from "@/_shared/icons/line";
import { Bar, Tab } from "./BottomTab.styled";

const tabs = [
  { path: "/feed", label: "피드", icon: <FeedIcon size={20} /> },
  { path: "/search", label: "검색", icon: <SearchIcon size={20} /> },
  { path: "/record", label: "기록", icon: <PlusIcon size={20} /> },
  { path: "/my/record", label: "마이", icon: <UserIcon size={20} /> },
];

const BottomTab = () => {
  return (
    <Bar aria-label="주 메뉴">
      {tabs.map((tab) => (
        <Tab key={tab.path} to={tab.path}>
          {tab.icon}
          {tab.label}
        </Tab>
      ))}
    </Bar>
  );
};

export default BottomTab;
