/** @type {import('next').NextConfig} */
const nextConfig = {
  // no Vercel Image Optimization (its usage ran out): the photographs come from the smaller copies
  // scripts/resize-images.mjs makes before each build; the widths here are the copies' (and the original above them)
  images: {
    loader: "custom",
    loaderFile: "./lib/image-loader.ts",
    imageSizes: [400],
    deviceSizes: [800, 1200, 1800, 2400],
  },
  // the addresses of the four-service draft, sent on to the three services the client settled on
  redirects: async () => [
    { source: "/usluge/restauracija-fasada-i-kulturnog-nasledja", destination: "/usluge/restauracija-kulturnog-nasledja", permanent: true },
    { source: "/usluge/sanacija-industrijskih-objekata", destination: "/usluge/gradjevinski-radovi", permanent: true },
    { source: "/usluge/teraco-i-mermerni-podovi", destination: "/usluge/gradjevinski-radovi", permanent: true },
    { source: "/usluge/epoxy-podovi", destination: "/usluge/epoksidni-i-mikrocementni-podovi", permanent: true },
  ],
};

export default nextConfig;
