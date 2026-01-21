import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { paths } from "../../config/paths";
import background from "../../assets/images/background.jpg";
// import { useUser } from "../../lib/auth";

type AuthLayoutProps = {
  title: string;
  children: React.ReactNode;
};

const AuthLayout = ({ title, children }: AuthLayoutProps) => {
  const navigate = useNavigate();
  // const user = useUser();

  // useEffect(() => {
  //   if (user.data) {
  //     navigate(paths.home.getHref(), { replace: true });
  //   }
  // }, [user.data, navigate]);

  return (
    <div className="flex h-screen">
      <div className="flex-1 hidden lg:block">
        <img
          src={background}
          alt="background"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="flex flex-col justify-center flex-1 p-12 bg-[#2B2638] gap-6">
        <h1 className="text-5xl text-white font-bold">{title}</h1>
        {children}
      </div>
    </div>
  );
};

export default AuthLayout;
