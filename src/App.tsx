import { RouterProvider } from "react-router-dom";
import { routers } from "./router";
import { ThemeProvider } from "styled-components";
import { useRecoilValue } from "recoil";
import { isDarkAtom } from "./atoms/theme";
import { darkTheme, lightTheme } from "./theme";
import GlobalStyle from "./GlobalStyle";

function App() {
  const isDark = useRecoilValue(isDarkAtom);
  return (
    <ThemeProvider theme={isDark ? darkTheme : lightTheme}>
      <GlobalStyle />
      <RouterProvider router={routers} />
    </ThemeProvider>
  );
}

export default App;
