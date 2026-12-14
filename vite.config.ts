// Konfigurasi Vite: base './' agar hasil build bisa dibuka
// dari subfolder dan server lokal mana pun tanpa path absolut.
import { defineConfig } from "vite";

export default defineConfig({
  // Path relatif terhadap file index.html, bukan root server.
  base: "./",
});
