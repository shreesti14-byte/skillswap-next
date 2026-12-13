import { UserDashboardGate } from '../../../routes/RouteGuards';
import { DashboardPage } from '../../../views/dashboard/DashboardPage';

export default function Page() {
  return (
    <UserDashboardGate>
      <DashboardPage />
    </UserDashboardGate>
  );
}
