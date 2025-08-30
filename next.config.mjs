/** @type {import('next').NextConfig} */
const nextConfig = {
      experimental: {
    allowedDevOrigins: ["http://192.168.1.3:3000"], // unga LAN / IP address port oda
  },
};

export default nextConfig;
