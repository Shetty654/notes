import { useNavigate, useSearchParams } from "react-router-dom";
import AuthLayout from "../../../components/Layout/auth-layout";
import RegisterForm from "../../../features/auth/components/register-form";
import { paths } from "../../../config/paths";

const RegisterRoute = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const redirectTo = searchParams.get("redirectTo");

  return (
    <AuthLayout title="Create an account">
      <RegisterForm
        onSuccess={() => {
          navigate(redirectTo ?? paths.home.getHref(), {
            replace: true,
          });
        }}
      />
    </AuthLayout>
  );
};

export default RegisterRoute;