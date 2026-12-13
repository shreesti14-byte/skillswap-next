'use client';

import { GuestOnlyRoute } from '../../routes/RouteGuards';
import { PublicLayout } from '../../layouts/PublicLayout';

export default function GuestLayout({ children }) {
  return (
    <GuestOnlyRoute>
      <PublicLayout>{children}</PublicLayout>
    </GuestOnlyRoute>
  );
}
