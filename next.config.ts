import type { NextConfig } from "next";

const nextConfig: NextConfig = {
    output: "export",
    cacheComponents: false,
    partialPrefetching: false,

    images: {
        unoptimized: true,
    },

    experimental: {
        agentFeedback: true,
    },

    allowedDevOrigins: ["192.168.0.194"],
    turbopack: {
        rules: {
            "*.css": {
                loaders: ["@tailwindcss/turbopack"],
                as: "*.css",
            },
        },
    },
};

export default nextConfig;
