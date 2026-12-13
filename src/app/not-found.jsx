import { AdaptiveLayout } from '../routes/RouteGuards';
import { NotFoundPage } from '../views/explore/NotFoundPage';

export default function NotFound() {
  return (
    <AdaptiveLayout>
      <NotFoundPage />
    </AdaptiveLayout>
  );
}
