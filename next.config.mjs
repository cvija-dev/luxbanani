/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Stitch export slike su na googleusercontent.com.
    // Kada ih sačuvate u /public/images, zamenite URL-ove u data/products.ts i data/images.ts.
    remotePatterns: [{ protocol: "https", hostname: "lh3.googleusercontent.com" }],
  },
};
export default nextConfig;
