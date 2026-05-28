import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { paths } from "../../config/paths";
import background from "../../assets/images/background.jpg";
// import { useUser } from "../../lib/auth";

type AuthLayoutProps = {
  title: string;
  children: React.ReactNode;
  description: string;
};

const AuthLayout = ({ title, children, description }: AuthLayoutProps) => {
  const navigate = useNavigate();
  return (
    <div className="flex h-screen">
      <div className="flex-1 hidden lg:block bg-[#12111C] relative text-center">
        <div className="absolute left-0 top-[40%] text-white w-[100%]">
          <h2 className="text-4xl text-white pb-4 font-semibold">{title}</h2>
          <p className="text-[#716E7F]">{description}</p>
        </div>
        <div className="blur-lg absolute left-15 top-[60%] bg-radial-[at_50%_50%] from-[#412D72] from-10%  to-[#1B142F] to-[90%] w-15 h-15 rounded-full animate-float">
          <div className="inset-0 absolute blur-3xl  bg-[#412D72] scale-150 rounded-full"></div>
        </div>
        <div className="blur-lg absolute right-40 top-[10%] bg-radial-[at_50%_50%] from-[#412D72] from-10%  to-[#1B142F] to-[90%] w-55 h-55 rounded-full animate-float">
        <div className="inset-0 absolute blur-3xl  bg-[#412D72] scale-150 rounded-full"></div>
        </div>
        <div className="blur-lg absolute right-10 top-[60%] bg-radial-[at_50%_50%] from-[#412D72] from-10%  to-[#1B142F] to-[90%] w-20 h-20 rounded-full animate-float">
        <div className="inset-0 absolute blur-3xl  bg-[#412D72] scale-150 rounded-full"></div>
        </div>
      </div>

      <div className="flex flex-col justify-center flex-1 p-12 bg-[#0E0E14] gap-6">
        {children}
      </div>
    </div>
  );
};

export default AuthLayout;
