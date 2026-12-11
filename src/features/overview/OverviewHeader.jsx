import { useNavigate } from "react-router-dom";
import { useDemo } from "../../context/DemoModeContext";
import PageHeader from "../../ui/PageHeader";
import PageTitle from "../../ui/PageTitle";
import SpinnerMiniContainer from "../../ui/SpinnerMiniContainer";
import { useLogout } from "../authentication/useLogout";

function OverviewHeader() {
  const { logout, isLoading } = useLogout();
  const { isDemo, onDemoMode, onResetMode } = useDemo();
  const navigate = useNavigate();

  return (
    <PageHeader>
      <PageTitle title={"Overview"} headingId="overview-title-id" />

      <div className="flex items-center gap-2 lg:hidden">
        {isDemo && (
          <button
            type="button"
            onClick={onResetMode}
            className="
              text-preset-4 text-content-secondary bg-transparent
              hover:bg-surface-inverse hover:text-content-inverse
              hover:cursor-pointer
              px-3 py-2 rounded-lg
              transition-all duration-500
              focusable-ring
            "
          >
            Reset Demo
          </button>
        )}

        <button
          onClick={() => {
            if (isDemo) {
              onDemoMode(false);
              navigate("/login", {
                replace: true,
              });
              return;
            }
            logout();
          }}
          disabled={isLoading}
          className="
        disabled:cursor-not-allowed
       disabled:pointer-events-auto
        text-preset-4 text-content-secondary bg-transparent
       hover:bg-surface-inverse hover:text-content-inverse
    hover:cursor-pointer
        px-4 py-2 rounded-lg 
        transition-all duration-500 
        focusable-ring 
        relative
      "
        >
          {isLoading && <SpinnerMiniContainer />}

          <span className={`${isLoading ? "opacity-0" : "opacity-100"}`}>
            {!isDemo ? "Sign Out" : "Exit Demo"}
          </span>
        </button>
      </div>
    </PageHeader>
  );
}

export default OverviewHeader;
