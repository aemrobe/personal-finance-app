import { useNavigate } from "react-router-dom";
import { useDemo } from "../../context/DemoModeContext";
import PageHeader from "../../ui/PageHeader";
import PageTitle from "../../ui/PageTitle";
import SpinnerMiniContainer from "../../ui/SpinnerMiniContainer";
import { useLogout } from "../authentication/useLogout";

function OverviewHeader() {
  const { logout, isLoading } = useLogout();
  const { isDemo, onDemoMode } = useDemo();
  const navigate = useNavigate();

  return (
    <PageHeader>
      <PageTitle title={"Overview"} headingId="overview-title-id" />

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
        lg:hidden
        relative
      "
      >
        {isLoading && <SpinnerMiniContainer />}

        <span className={`${isLoading ? "opacity-0" : "opacity-100"}`}>
          {!isDemo ? "Sign Out" : "Exit Demo"}
        </span>
      </button>
    </PageHeader>
  );
}

export default OverviewHeader;
