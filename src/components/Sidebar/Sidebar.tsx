import { CATEGORIES } from "@/api/const";
import { SidebarElement } from "@/types/sidebar";
import { useSearchParams } from "react-router-dom";
import {
  Aside,
  CategoryMenu,
  Group,
  GroupLabel,
  Logo,
  Menu,
} from "./Sidebar.styled";

interface SidebarProps {
  sidebarContent: SidebarElement[];
}

/** 카테고리 메뉴에서는 "이달의 굳이데이"(코드 10)를 뺀다. */
const categories = CATEGORIES.filter(
  (category) => category.interestCode !== "10"
);

const Sidebar: React.FC<SidebarProps> = ({ sidebarContent }) => {
  const [searchParams] = useSearchParams();
  const currentCategory = searchParams.get("category");

  return (
    <Aside>
      <Logo to="/feed">
        Gooding<span>.</span>
      </Logo>

      <Group>
        {sidebarContent
          .filter((element) => element.inMenu)
          .map((element) => (
            <li key={element.path}>
              <Menu to={element.path}>
                {element.image}
                {element.label}
              </Menu>
            </li>
          ))}
      </Group>

      <Group>
        <GroupLabel>카테고리</GroupLabel>
        {categories.map((category) => (
          <li key={category.interestCode}>
            <CategoryMenu
              to={`/feed?category=${category.interestCode}`}
              $active={currentCategory === category.interestCode}
            >
              {category.interestName}
            </CategoryMenu>
          </li>
        ))}
      </Group>
    </Aside>
  );
};

export default Sidebar;
