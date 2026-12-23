import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return { name: "Fogata", short_name: "Fogata", description: "A cozy focus timer that builds a village.", start_url: "/", display: "browser", background_color: "#fff8ee", theme_color: "#ab9ce9", icons: [{ src: "/icono-192.png", sizes: "192x192", type: "image/png" }, { src: "/icono-512.png", sizes: "512x512", type: "image/png" }] };
}
