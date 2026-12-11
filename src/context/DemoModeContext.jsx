import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { useToast } from "./ToastContext";
import { useQueryClient } from "@tanstack/react-query";
import { resetDemoData } from "../services/demoStorage";

const DemoContext = createContext();

function DemoProvider({ children }) {
  const [isDemo, setDemo] = useState(() => {
    const isDemoStored = JSON.parse(
      window.localStorage.getItem("demo_finance_active"),
    );

    return isDemoStored ?? false;
  });

  const { onShowToastMessage } = useToast();

  const queryClient = useQueryClient();

  const handleDemoMode = function (value) {
    setDemo(value);
    window.localStorage.setItem("demo_finance_active", value);
  };

  const handleResetDemo = useCallback(async () => {
    resetDemoData();
    queryClient.invalidateQueries("");
    onShowToastMessage(
      {
        text: "Demo data has been reset to default.",
      },
      "demo-reset",
    );
  }, [queryClient, onShowToastMessage]);

  useEffect(() => {
    function notifyOffline() {
      if (isDemo && !window.navigator.onLine)
        onShowToastMessage(
          {
            text: "You are currently offline. Please check your connection. ",
          },
          "demo-offline",
        );
    }

    notifyOffline();

    window.addEventListener("offline", notifyOffline);

    return () => window.removeEventListener("offline", notifyOffline);
  }, [isDemo, onShowToastMessage]);

  return (
    <DemoContext.Provider
      value={{
        isDemo,
        onDemoMode: handleDemoMode,
        onResetMode: handleResetDemo,
      }}
    >
      {children}
    </DemoContext.Provider>
  );
}

function useDemo() {
  const context = useContext(DemoContext);

  if (context === undefined) {
    throw new Error("You are using the demo context outside of provider");
  }

  return context;
}

export { useDemo, DemoProvider };
