/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    return [
      {
        source: "/demo/:path*",
        destination: "https://arclane-gaming-hub-live.vercel.app/demo/:path*",
      },
      {
        source: "/api/availability",
        destination: "https://arclane-gaming-hub-live.vercel.app/demo/api/availability",
      },
      {
        source: "/api/bookings/:path*",
        destination: "https://arclane-gaming-hub-live.vercel.app/demo/api/bookings/:path*",
      },
      {
        source: "/api/passes/:path*",
        destination: "https://arclane-gaming-hub-live.vercel.app/demo/api/passes/:path*",
      },
      {
        source: "/api/razorpay/:path*",
        destination: "https://arclane-gaming-hub-live.vercel.app/demo/api/razorpay/:path*",
      },
      {
        source: "/api/admin/:path*",
        destination: "https://arclane-gaming-hub-live.vercel.app/demo/api/admin/:path*",
      },
    ];
  },
};

module.exports = nextConfig;
