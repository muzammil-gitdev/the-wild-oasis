/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "vbplmqcqzrhebwaosyxc.supabase.co",
        port: "",
        pathname: "/storage/v1/object/public/cabin-images/**",
      },
    ],
  },
  allowedDevOrigins: ["192.168.100.9"],
  // output: "export",
};

export default nextConfig;
