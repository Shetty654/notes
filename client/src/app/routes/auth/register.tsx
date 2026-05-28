import { useNavigate, useSearchParams } from "react-router-dom";
import AuthLayout from "../../../components/Layout/auth-layout";
import RegisterForm from "../../../features/auth/components/register-form";
import { paths } from "../../../config/paths";

const RegisterRoute = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const redirectTo = searchParams.get("redirectTo");

  return (
    <AuthLayout title="Start your journey." description="Join thousands of users and build something great today.">
      <RegisterForm
        onSuccess={() => {
          navigate(redirectTo ?? paths.app.notes.getHref(), {
            replace: true,
          });
        }}
      />
    </AuthLayout>
  );
};

export default RegisterRoute;