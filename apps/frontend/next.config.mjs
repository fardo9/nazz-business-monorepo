/** @type {import('next').NextConfig} */
const nextConfig = {
  sassOptions: {
    quietDeps: true,
    silenceDeprecations: ["mixed-decls", "legacy-js-api"],
  },
  async redirects() {
    return [
      { source: "/index-03", destination: "/", permanent: true },
      { source: "/index-03-white", destination: "/", permanent: true },
      { source: "/index-white", destination: "/", permanent: true },
      { source: "/index-:slug", destination: "/", permanent: true },
      { source: "/index-:slug-white", destination: "/", permanent: true },
    ];
  },
};

export default nextConfig;
