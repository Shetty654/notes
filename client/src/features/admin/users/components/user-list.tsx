
import ExtensibleTable from "../../../../components/shared/UI/table";
import { TableType } from "../../../../types/api";
import { useUsers } from "../api/get-users";

export const UsersList = () => {
    const usersQuery = useUsers();
  
    if (usersQuery.isLoading) {
      return (
          <Spinner />
      );
    }
  
    const users = usersQuery.data?.data;
  
    if (!users) return null;
    
    return (
        <div>
           <ExtensibleTable type={TableType.UserTable} data={users} title="users">
            </ExtensibleTable> 
        </div>
    )
}

export default UsersList;