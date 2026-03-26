'use client';

import { useUser } from '@clerk/nextjs';
import { ReactNode } from 'react';

type AllowedRole = 'admin' | 'teacher' | 'student' | 'user'; // expand based on your app needs

interface RoleProtectProps {
  children: ReactNode;
  allowedRoles: AllowedRole[];
  fallback?: ReactNode; // What to show if they don't have access (default: nothing)
}

export function RoleProtect({ children, allowedRoles, fallback = null }: RoleProtectProps) {
  const { user, isLoaded } = useUser();

  // Wait until Clerk is fully loaded to avoid flash of content
  if (!isLoaded) return null;

  // If there's no user at all, they don't have the role
  if (!user) return <>{fallback}</>;

  // Assuming you store roles in Clerk's publicMetadata
  // e.g. publicMetadata: { role: 'admin' }
  const userRole = (user.publicMetadata?.role as string) || 'user'; // default to 'user'

  // Make it case insensitive and safe
  const hasAccess = allowedRoles.some(
    (role) => role.toLowerCase() === userRole.toLowerCase()
  );

  if (!hasAccess) {
    return <>{fallback}</>;
  }

  return <>{children}</>;
}
