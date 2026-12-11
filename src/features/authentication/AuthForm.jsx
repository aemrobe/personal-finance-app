import { useNavigate } from "react-router-dom";
import { useDemo } from "../../context/DemoModeContext";
import Button from "../../ui/Button";
import AuthRedirect from "./AuthRedirect";

function AuthForm({
  inputs,
  onSubmit,
  isLoading,
  submitButtonText,
  authRedirectText,
  linkName,
  path,
}) {
  const { onDemoMode } = useDemo();
  const navigate = useNavigate();

  return (
    <form onSubmit={onSubmit} className="flex flex-col">
      <div className="flex flex-col gap-4 mb-8">{inputs}</div>

      <Button isLoading={isLoading} variant={"primary"} isActionButton={true}>
        {submitButtonText}
      </Button>

      <div
        role="separator"
        aria-orientation="horizontal"
        className="flex items-center gap-3 my-2.5"
      >
        <span className="h-px flex-1 bg-border-base/40" />
        <span className="text-preset-5 text-content-secondary uppercase tracking-wider">
          or
        </span>
        <span className="h-px flex-1 bg-border-base/40" />
      </div>

      <Button
        type="button"
        disabled={isLoading}
        onClick={() => {
          onDemoMode(true);
          navigate("/overview");
        }}
        variant={"secondary"}
        isActionButton={true}
      >
        Try Live Demo
      </Button>

      <AuthRedirect text={authRedirectText} linkName={linkName} path={path} />
    </form>
  );
}

export default AuthForm;
