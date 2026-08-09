import { prisma } from './prisma';

export const STATIC_LEGACY_REDIRECTS: Record<string, string> = {
  '/index.php': '/',
  '/home.php': '/',
  '/products.php': '/products',
  '/category.php': '/products',
  '/categories.php': '/products',
  '/farmers.php': '/farmers',
  '/producers.php': '/farmers',
  '/about.php': '/',
  '/contact.php': '/',
  '/cart.php': '/cart',
  '/login.php': '/login',
  '/register.php': '/register',
};

export async function resolveRedirectPath(requestPath: string): Promise<string | null> {
  // Check static map
  if (STATIC_LEGACY_REDIRECTS[requestPath]) {
    return STATIC_LEGACY_REDIRECTS[requestPath];
  }

  // Check database dynamic redirect table
  try {
    const dbRedirect = await prisma.oldUrlRedirect.findUnique({
      where: { sourcePath: requestPath },
    });
    if (dbRedirect && dbRedirect.isActive) {
      return dbRedirect.targetPath;
    }
  } catch {
    // If DB is unreachable during early startup, fallback gracefully
  }

  return null;
}
