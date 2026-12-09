/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'fvkacattpjjxkcovuovk.supabase.co',
        pathname: '/storage/v1/object/public/**',
      },
    ],
  },
  // Transpile packages that need it
  transpilePackages: ['gsap'],
}

export default nextConfig
