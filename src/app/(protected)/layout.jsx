'use client';

import { ProtectedRoute } from '../../routes/RouteGuards';
import { DashboardLayout } from '../../layouts/DashboardLayout';

export default function ProtectedGroupLayout({ children }) {
  return (
    <ProtectedRoute>
      <DashboardLayout>{children}</DashboardLayout>
    </ProtectedRoute>
  );
}
