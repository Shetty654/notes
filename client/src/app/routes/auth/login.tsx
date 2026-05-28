import { useNavigate, useSearchParams } from "react-router-dom";
import AuthLayout from "../../../components/Layout/auth-layout";
import LoginForm from "../../../features/auth/components/login-form";
import { paths } from "../../../config/paths";

const LoginRoute = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const redirectTo = searchParams.get("redirectTo");

  return (
    <AuthLayout title="Welcome back." description="Sign in to continue your journey. Everything you left behind is waiting for you.">
      <LoginForm
        onSuccess={() => {
          navigate(redirectTo ?? paths.app.notes.getHref(), {
            replace: true,
          });
        }}
      />
    </AuthLayout>
  );
};

export default LoginRoute;