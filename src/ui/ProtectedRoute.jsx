import { useNavigate } from "react-router-dom";
import { useCurrentUser } from "../features/authentication/useCurrentUser";
import { useEffect, useState } from "react";
import SpinnerContainer from "./SpinnerContainer";
import { useDemo } from "../context/DemoModeContext";
import { useQueryClient } from "@tanstack/react-query";
import AppLayout from "./AppLayout";
import ErrorWrapper from "./ErrorWrapper";
import ErrorDisplay from "./ErrorDisplay";

function ProtectedRoute({ children }) {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { isDemo } = useDemo();

  const { isAuthenticated, isLoading } = useCurrentUser();

  const [isOnline, setIsOnline] = useState(window.navigator.onLine);
  const [isRetrying, setIsRetrying] = useState(false);

  async function handleRetryConnection() {
    setIsRetrying(true);
    const onlineStatus = window.navigator.onLine;
    setIsOnline(onlineStatus);

    if (onlineStatus) {
      await queryClient.refetchQueries({ type: "active" });
    }

    setIsRetrying(false);
  }

  useEffect(function () {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  useEffect(() => {
    if (isLoading) return;

    if (isOnline && !isAuthenticated && !isDemo) {
      navigate("/login", {
        replace: true,
      });
    }
  }, [isAuthenticated, isLoading, isOnline, navigate, isDemo]);

  if (!isDemo && !isOnline) {
    return (
      <AppLayout>
        <ErrorWrapper>
          <ErrorDisplay
            as="h1"
            error="You are currently offline. Please check your internet connection and try again."
            isLoading={isRetrying}
            onRetry={handleRetryConnection}
          />
        </ErrorWrapper>
      </AppLayout>
    );
  }

  if (isAuthenticated || isDemo) return <>{children}</>;

  if (isLoading && !isDemo)
    return <SpinnerContainer className="bg-surface-app" />;

  return null;
}

export default ProtectedRoute;
