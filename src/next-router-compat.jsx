'use client';

import NextLink from 'next/link';
import { usePathname, useParams, useRouter } from 'next/navigation';

export function Link({ to, ...props }) {
  return <NextLink href={to} {...props} />;
}

export function useLocation() {
  return { pathname: usePathname() };
}

export { useParams };

export function useNavigate() {
  const router = useRouter();
  return (destination) => {
    if (typeof destination === 'number') return router.back();
    return router.push(destination);
  };
}
