/**
 * 웹 리디자인 크롬에서 쓰는 라인 아이콘.
 * 기존 `icons` 레지스트리(문자열 키 + fill 방식)와 달리 stroke=currentColor 를 따르는
 * 독립 컴포넌트라, 버튼 색을 그대로 물려받는다.
 */
interface LineIconProps {
  size?: number;
  strokeWidth?: number;
}

const base = (size: number, strokeWidth: number) => ({
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
});

export const FeedIcon = ({ size = 18, strokeWidth = 2 }: LineIconProps) => (
  <svg {...base(size, strokeWidth)}>
    <rect x="3" y="3" width="7" height="9" rx="1.5" />
    <rect x="14" y="3" width="7" height="5" rx="1.5" />
    <rect x="3" y="16" width="7" height="5" rx="1.5" />
    <rect x="14" y="12" width="7" height="9" rx="1.5" />
  </svg>
);

export const PlusIcon = ({ size = 18, strokeWidth = 2 }: LineIconProps) => (
  <svg {...base(size, strokeWidth)}>
    <path d="M12 5v14M5 12h14" />
  </svg>
);

export const UserIcon = ({ size = 18, strokeWidth = 2 }: LineIconProps) => (
  <svg {...base(size, strokeWidth)}>
    <circle cx="12" cy="8" r="4" />
    <path d="M4 21c0-4 4-6 8-6s8 2 8 6" />
  </svg>
);

export const BookmarkIcon = ({ size = 18, strokeWidth = 2 }: LineIconProps) => (
  <svg {...base(size, strokeWidth)}>
    <path d="M6 3h12v18l-6-4-6 4z" />
  </svg>
);

export const CalendarIcon = ({ size = 18, strokeWidth = 2 }: LineIconProps) => (
  <svg {...base(size, strokeWidth)}>
    <rect x="3" y="5" width="18" height="16" rx="2" />
    <path d="M3 10h18M8 3v4M16 3v4" />
  </svg>
);

export const PinIcon = ({ size = 18, strokeWidth = 2 }: LineIconProps) => (
  <svg {...base(size, strokeWidth)}>
    <path d="M12 21s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z" />
    <circle cx="12" cy="9" r="2.5" />
  </svg>
);

export const SearchIcon = ({ size = 18, strokeWidth = 2 }: LineIconProps) => (
  <svg {...base(size, strokeWidth)}>
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-3.5-3.5" />
  </svg>
);

export const CloseIcon = ({ size = 18, strokeWidth = 2 }: LineIconProps) => (
  <svg {...base(size, strokeWidth)}>
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
);

export const TrashIcon = ({ size = 18, strokeWidth = 2 }: LineIconProps) => (
  <svg {...base(size, strokeWidth)}>
    <path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13" />
  </svg>
);

export const CheckIcon = ({ size = 18, strokeWidth = 2 }: LineIconProps) => (
  <svg {...base(size, strokeWidth)}>
    <path d="m5 13 4.5 4.5L19 7" />
  </svg>
);

export const ChevronDownIcon = ({ size = 18, strokeWidth = 2 }: LineIconProps) => (
  <svg {...base(size, strokeWidth)}>
    <path d="m6 9 6 6 6-6" />
  </svg>
);

export const ChevronLeftIcon = ({ size = 18, strokeWidth = 2 }: LineIconProps) => (
  <svg {...base(size, strokeWidth)}>
    <path d="m15 6-6 6 6 6" />
  </svg>
);

export const ChevronRightIcon = ({ size = 18, strokeWidth = 2 }: LineIconProps) => (
  <svg {...base(size, strokeWidth)}>
    <path d="m9 6 6 6-6 6" />
  </svg>
);

export const SettingIcon = ({ size = 18, strokeWidth = 2 }: LineIconProps) => (
  <svg {...base(size, strokeWidth)}>
    <circle cx="12" cy="12" r="3" />
    <path d="M12 3v3M12 18v3M4.2 7.5l2.6 1.5M17.2 15l2.6 1.5M4.2 16.5l2.6-1.5M17.2 9l2.6-1.5" />
  </svg>
);
