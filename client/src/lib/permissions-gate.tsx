import { PERMISSIONS } from "../config/permission-map";
import { useUser } from "./auth";

const hasPermission = ({ permissions, scopes }) => {
    const scopesMap = {};
    scopes.forEach((scope) => {
      scopesMap[scope] = true;
    });
  
    return permissions.some((permission) => scopesMap[permission]);
  };
  
  export default function PermissionsGate({
    children,
    scopes = []
  }) {
    const user = useUser();
    console.log(user);
    const permissions = PERMISSIONS[user.data.roles?.[0].split('_')[1]];
  
    const permissionGranted = hasPermission({ permissions, scopes });
  
    if (!permissionGranted) return <></>
  
    return <>{children}</>;
  }