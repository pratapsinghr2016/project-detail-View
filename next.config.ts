import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */

  // Enable static file serving and optimization
  images: {
    domains: ["images.unsplash.com", "via.placeholder.com"],
  },

  // Configure webpack to handle video files properly
  webpack: (config, { buildId, dev, isServer, defaultLoaders, webpack }) => {
    // Add rule for video files
    config.module.rules.push({
      test: /\.(mp4|webm|ogg|swf|ogv)$/,
      use: {
        loader: "file-loader",
        options: {
          publicPath: "/_next/static/videos/",
          outputPath: "static/videos/",
          name: "[name].[hash].[ext]",
        },
      },
    });

    return config;
  },

  // Ensure static files are properly served in production
  trailingSlash: false,

  // Add headers for video files
  async headers() {
    return [
      {
        source: String.raw`/(.*\.(?:mp4|webm|ogg|avi|mov))`,
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
          {
            key: "Content-Type",
            value: "video/mp4",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
