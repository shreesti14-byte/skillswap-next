'use client';

import { AdminRoute } from '../../routes/RouteGuards';
import { DashboardLayout } from '../../layouts/DashboardLayout';

export default function AdminGroupLayout({ children }) {
  return (
    <AdminRoute>
      <DashboardLayout>{children}</DashboardLayout>
    </AdminRoute>
  );
}
