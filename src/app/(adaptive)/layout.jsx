'use client';

import { AdaptiveLayout } from '../../routes/RouteGuards';

export default function AdaptiveGroupLayout({ children }) {
  return <AdaptiveLayout>{children}</AdaptiveLayout>;
}
