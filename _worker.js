/**
 * PeakShift: Overdrive - Cloudflare Worker
 * Handles routing for the landing page
 */

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const path = url.pathname;

    // Security headers
    const securityHeaders = {
      'X-Content-Type-Options': 'nosniff',
      'X-Frame-Options': 'DENY',
      'Referrer-Policy': 'strict-origin-when-cross-origin',
      'Permissions-Policy': 'accelerometer=(), camera=(), geolocation=(), gyroscope=(), magnetometer=(), microphone=(), payment=(), usb=()',
    };

    // Route handling
    let assetPath;

    switch (path) {
      case '/':
      case '/index.html':
        assetPath = 'index.html';
        break;
      case '/privacy':
      case '/privacy.html':
        assetPath = 'privacy.html';
        break;
      case '/terms':
      case '/terms.html':
        assetPath = 'terms.html';
        break;
      default:
        // Serve requested asset directly
        assetPath = path.startsWith('/') ? path.slice(1) : path;
    }

    try {
      // Fetch the asset from Pages
      const response = await env.ASSETS.fetch(new Request(assetPath, request));

      // Clone response to add headers
      const newResponse = new Response(response.body, response);

      // Add security headers
      Object.entries(securityHeaders).forEach(([key, value]) => {
        newResponse.headers.set(key, value);
      });

      // Add caching headers for static assets
      if (path.match(/\.(css|js|svg|png|jpg|jpeg|gif|webp|woff|woff2)$/)) {
        newResponse.headers.set('Cache-Control', 'public, max-age=31536000, immutable');
      } else if (path.match(/\.html$/) || path === '/' || path === '/privacy' || path === '/terms') {
        newResponse.headers.set('Cache-Control', 'public, max-age=3600, must-revalidate');
      }

      return newResponse;
    } catch (e) {
      // Return 404 for missing assets
      return new Response('Not Found', {
        status: 404,
        headers: {
          'Content-Type': 'text/plain',
          ...securityHeaders,
        },
      });
    }
  },
};
