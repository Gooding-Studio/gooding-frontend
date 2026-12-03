import { RouterProvider } from "react-router-dom";
import { routers } from "./router";
import { ThemeProvider, createGlobalStyle } from "styled-components";
import { useRecoilValue } from "recoil";
import { isDarkAtom } from "./atoms/theme";
import { darkTheme, lightTheme } from "./theme";

const GlobalStyle = createGlobalStyle`
  * {
    box-sizing: border-box;
  }

  html, body {
    height: 100%;
  }

  body {
    margin: 0;
    background-color: ${(props) => props.theme.bgColor};
    color: ${(props) => props.theme.textColor};
    font-family: "Pretendard Variable", Pretendard, -apple-system,
      BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", sans-serif;
    font-style: normal;
    -webkit-font-smoothing: antialiased;
    /* 한글은 단어 중간에서 끊지 않는다. 끊을 데가 없는 긴 문자열만 강제로 쪼갠다 */
    word-break: keep-all;
    overflow-wrap: break-word;
  }

  ul {
    margin: 0;
    padding: 0;
  }

  li {
    list-style: none;
  }

  button, input, textarea, select {
    font-family: inherit;
  }

  a {
    text-decoration: none;
    color: inherit;
  }

  :focus-visible {
    outline: 2px solid ${(props) => props.theme.accent};
    outline-offset: 2px;
  }

  /* 로그인 · 온보딩처럼 아직 모바일 폭을 쓰는 비로그인 화면 */
  .non-logged-in-body {
    margin: 0 auto;
    min-height: 100vh;
    width: 100%;
    max-width: 480px;
    padding: 40px 20px;
  }

  ::-webkit-scrollbar {
    width: 10px;
    height: 10px;
  }

  ::-webkit-scrollbar-track {
    background: transparent;
  }

  ::-webkit-scrollbar-thumb {
    background: ${(props) => props.theme.borderStrong};
    border-radius: 5px;
    border: 2px solid ${(props) => props.theme.bgColor};
  }

  ::-webkit-scrollbar-thumb:hover {
    background: ${(props) => props.theme.borderHover};
  }
`;

function App() {
  const isDark = useRecoilValue(isDarkAtom);
  return (
    <>
      <ThemeProvider theme={isDark ? darkTheme : lightTheme}>
        <GlobalStyle />
        <RouterProvider router={routers} />
      </ThemeProvider>
    </>
  );
}

export default App;
