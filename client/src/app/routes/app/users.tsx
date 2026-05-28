import { ContentLayout } from "../../../components/Layout/content-layout"
import { SCOPES } from "../../../config/permission-map"
import { UsersList } from "../../../features/admin/users/components/user-list"

import PermissionsGate from "../../../lib/permissions-gate"

export const UsersRoute = () => {
    return <ContentLayout title="All users">
        <PermissionsGate scopes={[SCOPES.canViewUsers]}>
            <UsersList/>
        </PermissionsGate>
        
    </ContentLayout>
}