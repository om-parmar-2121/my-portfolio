/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async headers() {
    return [{
      source: "/assets/music/:name*.opus",
      headers: [
        { key: "Content-Type", value: "audio/ogg; codecs=opus" },
        { key: "Cache-Control", value: "public, max-age=86400" },
      ],
    }];
  },
};

export default nextConfig;
