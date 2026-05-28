
import { SystemInsights } from "../../../features/admin/system-metrics/components/system-insights"
import { WebSocketProvider } from "../../../lib/ws-provider"

export const AdminRoute = () => {
    return (
        <WebSocketProvider>
<SystemInsights></SystemInsights>
        </WebSocketProvider>        
        
    )
}