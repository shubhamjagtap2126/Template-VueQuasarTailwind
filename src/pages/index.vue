<!-- App.vue -->
<template>
  <div class="min-h-screen bg-gradient-to-br from-gray-950 to-gray-800 text-gray-100 antialiased overflow-x-hidden relative">
    <!-- Global GSAP Context for main page animations -->

    <div ref="appContainer" class="relative z-10 min-h-screen flex flex-col items-center justify-center p-8">
      <!-- Hero/Welcome Text -->
      <h1 class="text-4xl md:text-6xl font-extrabold text-white mb-6 text-center leading-tight hero-heading  translate-y-10">
        Discover Our <span class="text-teal-400">Genius</span> Network
      </h1>
      <p class="text-lg md:text-xl text-gray-300 max-w-3xl text-center mb-16 hero-subheading  translate-y-10">
        Explore cutting-edge portfolios from top-tier experts in various fields. Click a card to dive deeper.
      </p>
    </div>



    <footer class="py-6 text-center text-gray-500 text-sm bg-gray-950/50 backdrop-blur-sm mt-auto">
      <p>&copy; {{ new Date().getFullYear() }} Genius Network. All rights reserved.</p>
    </footer>
  </div>
</template>

<script setup>
import { gsap } from 'gsap';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
// Register GSAP plugins globally for all components to use
gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

// Import the new ExpertPortfolioCard component


const appContainer = ref(null); // Reference to the main container for GSAP context

const navLinks = ref([
  // {
  //   id: 'portfolio',
  //   name: 'My Portfolio',
  //   icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5s3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18s-3.332.477-4.5 1.253" />', // Example SVG icon (book/document)
  //   description: 'Showcasing visual projects, design works, and artistic expressions.',
  // },
  {
    id: 'schoolympics',
    name: 'Schoolympics',
    icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.324 1.118l1.519 4.674c.3.921-.755 1.688-1.539 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.784.57-1.838-.197-1.539-1.118l1.519-4.674a1 1 0 00-.324-1.118L2.28 9.091c-.783-.57-.381-1.81.588-1.81h4.915a1 1 0 00.95-.69l1.519-4.674z" />', // Example SVG icon (star/trophy)
    description: 'A dynamic platform for academic and sports competitions.',
  },
  // {
  //   id: 'projects',
  //   name: 'Technical Projects',
  //   icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />', // Example SVG icon (code brackets)
  //   description: 'Deep dives into software development, AI/ML, and system architecture.',
  // },
]);


</script>

<style>
/* Global styles for the body or common elements can go here. */
html {
  scroll-behavior: smooth; /* Fallback for browsers without GSAP scroll-to */
}

/* Custom properties for Tailwind gradient animation */
:root {
  --tw-gradient-from: #0a0a0a;
  --tw-gradient-to: #1a1a1a;
}

.bg-gradient-to-br {
  background-image: linear-gradient(to bottom right, var(--tw-gradient-from), var(--tw-gradient-to));
}
</style>
