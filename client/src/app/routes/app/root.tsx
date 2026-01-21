import { Outlet } from "react-router-dom";
import DashboardLayout from "../../../components/Layout/dashboard-layout";

const AppRoot = () => {
    return (
      <DashboardLayout title={"MY NOTES"}>
        <Outlet />
      </DashboardLayout>
    );
  };
  
  export default AppRoot;