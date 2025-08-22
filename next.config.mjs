/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        // hostname: "i.ibb.co",
        hostname: "*",
      },
    ],
  },
};

export default nextConfig;
