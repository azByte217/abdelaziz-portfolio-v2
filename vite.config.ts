import { readdirSync } from 'node:fs'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwind from '@tailwindcss/vite'

// Finds your photo in public/images, whatever it is called.
const images = readdirSync(new URL('./public/images', import.meta.url))
  .filter(f => /\.(jpe?g|png|webp|avif|gif)$/i.test(f) && !/^project/i.test(f))
const photo = images.find(f => /profile|abdelaziz/i.test(f)) ?? images[0] ?? ''
console.log(photo ? `Profile photo: ${photo}` : 'No profile photo found in public/images')

export default defineConfig({
  base: './',
  define: { __PHOTO__: JSON.stringify(photo ? `images/${encodeURIComponent(photo)}` : '') },
  plugins: [react(), tailwind()],
})
