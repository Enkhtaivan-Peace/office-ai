/** @type {import('next').NextConfig} */
const nextConfig = {
    reactStrictMode: true,
    output: 'standalone',
    compiler: {
        styledComponents: true,
    },
    env: {
        NEXT_BACKEND_URL: process.env.BACKEND_URL,
    },
}

export default nextConfig
