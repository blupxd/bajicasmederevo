/** @type {import('next').NextConfig} */
const nextConfig = {
  // photographs are served as they are in public/: no Vercel Image Optimization (its usage ran out)
  images: { unoptimized: true },
  // the addresses of the four-service draft, sent on to the three services the client settled on
  redirects: async () => [
    { source: "/usluge/restauracija-fasada-i-kulturnog-nasledja", destination: "/usluge/restauracija-kulturnog-nasledja", permanent: true },
    { source: "/usluge/sanacija-industrijskih-objekata", destination: "/usluge/gradjevinski-radovi", permanent: true },
    { source: "/usluge/teraco-i-mermerni-podovi", destination: "/usluge/gradjevinski-radovi", permanent: true },
    { source: "/usluge/epoxy-podovi", destination: "/usluge/epoksidni-i-mikrocementni-podovi", permanent: true },
  ],
};

export default nextConfig;
