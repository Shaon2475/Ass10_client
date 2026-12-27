export default { async rewrites() { return [{ source: '/api/server/:path*', destination: `${process.env.API_URL}/api/:path*` }]; } };
