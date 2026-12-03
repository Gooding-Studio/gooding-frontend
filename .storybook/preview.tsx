import type { Preview } from "@storybook/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import React from "react";
import { MemoryRouter } from "react-router-dom";
import { RecoilRoot } from "recoil";
import { ThemeProvider } from "styled-components";
import GlobalStyle from "../src/GlobalStyle";
import { colors } from "../src/_shared/colors";
import { darkTheme } from "../src/theme";

const queryClient = new QueryClient({
  defaultOptions: { queries: { retry: false } },
});

const preview: Preview = {
  parameters: {
    actions: { argTypesRegex: "^on[A-Z].*" },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    backgrounds: {
      default: "app",
      values: [
        { name: "app", value: colors.bg },
        { name: "surface", value: colors.surface },
      ],
    },
    options: {
      storySort: {
        order: ["Foundations", "Components", "*"],
      },
    },
  },
  decorators: [
    /**
     * 컴포넌트가 styled-components 테마 토큰(props.theme.*)을 쓰므로
     * ThemeProvider 없이는 스타일이 전부 깨진다. 라우터 링크를 쓰는
     * 컴포넌트도 있어 MemoryRouter 로 감싼다.
     */
    (Story) => (
      <RecoilRoot>
        <QueryClientProvider client={queryClient}>
          <ThemeProvider theme={darkTheme}>
            <GlobalStyle />
            <MemoryRouter>
              <div style={{ padding: 24 }}>
                <Story />
              </div>
            </MemoryRouter>
          </ThemeProvider>
        </QueryClientProvider>
      </RecoilRoot>
    ),
  ],
};

export default preview;
