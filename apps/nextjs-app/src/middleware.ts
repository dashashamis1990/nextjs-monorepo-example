// @link https://nextjs.org/docs/app/building-your-application/routing/middleware

import { withAuth } from 'next-auth/middleware';

// Every page needs a signed-in user; sign-in, API routes and static files do not.
export const config = {
  matcher: ['/((?!api|_next|auth|favicon\\.ico|.*\\.[a-zA-Z0-9]+$).*)'],
};

const adminRoutePrefix = '/admin';

export default withAuth({
  callbacks: {
    authorized: ({ req, token }) => {
      if (!token) return false;
      const isAdminRoute = req.nextUrl.pathname
        .toLowerCase()
        .startsWith(adminRoutePrefix);
      return !isAdminRoute || token.role === 'admin';
    },
  },
  pages: {
    signIn: '/auth/login',
  },
});
