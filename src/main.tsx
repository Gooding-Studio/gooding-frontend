import ReactDOM from "react-dom/client";
import App from "./App.tsx";
import { RecoilRoot } from "recoil";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const queryClient = new QueryClient();

const render = () => {
  ReactDOM.createRoot(document.getElementById("root")!).render(
    <RecoilRoot>
      <QueryClientProvider client={queryClient}>
        <App />
      </QueryClientProvider>
    </RecoilRoot>
  );
};

/**
 * 개발 환경에서는 목 서비스워커가 준비된 뒤에 렌더한다.
 * (먼저 렌더하면 첫 요청이 워커를 지나치지 못해 피드가 비는 경우가 있다)
 */
const start = async () => {
  if (process.env.NODE_ENV === "development") {
    // 목 API 가 Authorization 헤더를 확인하므로 더미 토큰을 심어
    // 로그인 없이 바로 화면을 볼 수 있게 한다.
    // ?anon 을 붙이면 토큰을 지워 로그아웃 상태(로그인 화면)를 확인할 수 있다.
    if (new URLSearchParams(location.search).has("anon")) {
      localStorage.removeItem("accessToken");
    } else if (!localStorage.getItem("accessToken")) {
      localStorage.setItem("accessToken", "dev-token");
    }
    const { worker } = await import("./mocks/browser");
    await worker.start({ onUnhandledRequest: "bypass" });
  }
  render();
};

start();
