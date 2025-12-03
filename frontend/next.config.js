/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  env: {
    NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL,
    NEXT_PUBLIC_JWT_STORAGE_KEY: process.env.NEXT_PUBLIC_JWT_STORAGE_KEY,
  },
  images: {
    domains: ["picsum.photos", "images.unsplash.com", "cdn.sanity.io"],
  },
};

export default nextConfig;
