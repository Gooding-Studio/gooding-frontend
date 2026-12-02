import { PlusIcon, SearchIcon } from "@/_shared/icons/line";
import { IUser } from "@/types/user";
import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Header,
  IconLink,
  MobileLogo,
  Profile,
  RecordLink,
  SearchForm,
  SearchIconSlot,
  SearchInput,
  Shortcut,
  Spacer,
  VisuallyHidden,
} from "./TopBar.styled";

interface TopBarProps {
  userProfile: IUser | null;
}

const isMac = () =>
  typeof navigator !== "undefined" && /Mac|iPhone|iPad/.test(navigator.platform);

const TopBar: React.FC<TopBarProps> = ({ userProfile }) => {
  const [keyword, setKeyword] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  /** ⌘K / Ctrl+K 로 검색창 포커스 */
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() !== "k") return;
      if (!event.metaKey && !event.ctrlKey) return;
      event.preventDefault();
      if (inputRef.current) {
        inputRef.current.focus();
      } else {
        navigate("/search");
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [navigate]);

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    const trimmed = keyword.trim();
    navigate(trimmed ? `/search?q=${encodeURIComponent(trimmed)}` : "/search");
  };

  return (
    <Header>
      <MobileLogo to="/feed">
        Gooding<span>.</span>
      </MobileLogo>

      <SearchForm onSubmit={submit} role="search">
        <label>
          <VisuallyHidden>굳이데이 검색</VisuallyHidden>
          <SearchIconSlot>
            <SearchIcon size={16} />
          </SearchIconSlot>
          <SearchInput
            ref={inputRef}
            value={keyword}
            onChange={(event) => setKeyword(event.target.value)}
            placeholder="굳이데이 검색"
          />
        </label>
        <Shortcut>{isMac() ? "⌘K" : "Ctrl K"}</Shortcut>
      </SearchForm>

      <Spacer />

      <IconLink to="/search" aria-label="검색">
        <SearchIcon size={18} />
      </IconLink>

      <RecordLink to="/record">
        <PlusIcon size={14} strokeWidth={2.6} />
        기록하기
      </RecordLink>

      <Profile
        to="/setting"
        aria-label="내 설정"
        style={
          userProfile?.imageUrl
            ? { backgroundImage: `url(${userProfile.imageUrl})` }
            : undefined
        }
      >
        {!userProfile?.imageUrl && (userProfile?.name?.slice(0, 1) || "굳")}
      </Profile>
    </Header>
  );
};

export default TopBar;
