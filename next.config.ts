import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    /**
     * Next 16 requires this allowlist — any `quality` prop outside it is
     * rejected at the optimizer. 75 is the default and covers most of the page;
     * 88 is reserved for the brand marks, where the gradient in the Z banded
     * visibly at 75.
     */
    qualities: [60, 75, 88],
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
