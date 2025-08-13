import { quasar } from '@quasar/vite-plugin';
import tailwindcss from '@tailwindcss/vite';
import vue from '@vitejs/plugin-vue';
import { fileURLToPath, URL } from 'node:url';
import AutoImport from 'unplugin-auto-import/vite';
import Icons from 'unplugin-icons/vite';
import Components from 'unplugin-vue-components/vite';
import VueRouter from 'unplugin-vue-router/vite';
import { defineConfig } from 'vite';
import { viteSingleFile } from "vite-plugin-singlefile";

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    VueRouter({ exclude: [], history: true, routesFolder: ['src/pages'], autoImport: true, extensions: ['.vue'] }),
    // vue({template: { transformAssetUrls }}),
    vue(),
    viteSingleFile({removeViteModuleLoader: true}),
    tailwindcss({
      config:{
        theme: {
          extend: {
            fontFamily: {},
            colors: {
              primary: '#fff',
              secondary: '#6c757d',
              success: '#28a745',
              info: '#17a2b8',
              warning: '#ffc107',
              danger: '#dc3545',
              light: '#f8f9fa',
              dark: '#343a40',
            }
          }
        }
      }
    }),
    quasar({
              // sassVariables: 'src/quasar-variables.sass' // Optional: path to your custom Quasar variables file
    }),
    AutoImport({
         imports: ['vue','vue-router'], // Add other common imports like 'vue-router' if needed
    }),
    Components({
         dirs: ['src/components'], // Directories to scan for components
         extensions: ['vue'], // File extensions to consider as components
    }),
    Icons({
          autoInstall: true, // Automatically installs icon sets if needed
          compiler: 'vue3',   // Specify Vue 3 compiler
        }),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    }
  },
})
