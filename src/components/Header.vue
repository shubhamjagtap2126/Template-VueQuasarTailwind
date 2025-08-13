<template>
  <div :class="['fixed top-0 left-0 w-full z-50 font-baloo transition-colors duration-300', { 'bg-white shadow-md backdrop-blur-xl': scrolled }]">
    <div class="container mx-auto px-4 py-4 flex items-center justify-between">
      <div class="flex-shrink-0">
        <RouterLink to="/" class="block"  :class="{ 'bg-white rounded-xl py-2 px-4': !scrolled }">
          <!-- <img src="https://www.schoolympics.com/wp-content/uploads/2025/08/LGL.png" alt="Sakal Schoolympics Logo" class="h-14 md:h-18" /> -->
          Home
        </RouterLink>
      </div>

      <div class="hidden md:flex items-center space-x-4">
        <RouterLink v-for="link in navLinks" :key="link.id" :to="`/${link.id}`"
           class="nav-link cursor-pointer text-gray-700 hover:text-blue-600 font-semibold relative overflow-hidden group"
           :class="{ 'bg-white rounded-xl py-2 px-4': !scrolled }"
           @mouseenter="animateNavLinkEnter" @mouseleave="animateNavLinkLeave" >
          {{ link.name }}
          <span class="absolute bottom-0 left-0 w-full h-0.5 text-primary origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100"></span>
           </RouterLink>
      </div>

      <div class="md:hidden">
        <div @click="toggleMobileMenu" class="focus:outline-none p-2 rounded-md transition-colors duration-200"
                :class="{ 'text-primary bg-white rounded-xl': isMobileMenuOpen, 'text-gray-700 bg-white rounded-xl': !isMobileMenuOpen }"
                aria-label="Toggle navigation menu">
          <svg class="hamburger-icon w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <line x1="3" y1="12" x2="21" y2="12" class="line-1" />
            <line x1="3" y1="6" x2="21" y2="6" class="line-2" />
            <line x1="3" y1="18" x2="21" y2="18" class="line-3" />
          </svg>
        </div>
      </div>
    </div>

    <transition name="mobile-menu-fade">
      <div v-if="isMobileMenuOpen" class=" bg-gray-300 h-screen opacity-80 flex flex-col items-center justify-center space-y-8 md:hidden z-40">
        <a v-for="link in navLinks" :key="link.id" :href="`#${link.id}`"
           class="text-3xl font-bold text-white hover:text-blue-600 bg-primary rounded p-2 transition-colors duration-200"
           @click="closeMobileMenuAndScroll(link.id)">
          {{ link.name }}
        </a>
      </div>
    </transition>
  </div>
</template>

<script setup>
import { gsap } from 'gsap';
import { onMounted, onUnmounted, ref, watch } from 'vue';

// Reactive state for mobile menu visibility
const isMobileMenuOpen = ref(false);
const emit = defineEmits(['scroll-to']);

// Navigation links data
const navLinks = [
  { id: 'about', name: 'About' },
  { id: 'gallery', name: 'Gallery' },
  { id: 'contact', name: 'Contact' },
];

// GSAP Timeline for Hamburger Menu Animation
let hamburgerTl;


// Reactive state for header background on scroll
const scrolled = ref(false);

const handleScroll = () => {
  scrolled.value = window.scrollY > 50; // Change header style after scrolling 50px
};

onMounted(() => {
  // Initialize Scroll Listener for header background
  window.addEventListener('scroll', handleScroll);

  // Initialize GSAP Timeline for Hamburger Icon
  hamburgerTl = gsap.timeline({ paused: true, reversed: true });
  hamburgerTl.to('.hamburger-icon .line-1', { y: -1, rotate: 45, duration: 0.3, ease: 'power2.inOut' }, 'start')
             .to('.hamburger-icon .line-2', { scaleX: 0, opacity: 0, duration: 0.3, ease: 'power2.inOut' }, 'start')
             .to('.hamburger-icon .line-3', { y: 1, rotate: -45, duration: 0.3, ease: 'power2.inOut' }, 'start');
});

onUnmounted(() => {
  // Clean up scroll listener
  window.removeEventListener('scroll', handleScroll);
});

// Watch for mobile menu state changes to control hamburger animation
watch(isMobileMenuOpen, (newVal) => {
  if (newVal) {
    hamburgerTl.play();
    document.body.style.overflow = 'hidden'; // Disable scroll when menu is open
  } else {
    hamburgerTl.reverse();
    document.body.style.overflow = ''; // Re-enable scroll
  }
});

// Toggle mobile menu visibility
const toggleMobileMenu = () => {
  isMobileMenuOpen.value = !isMobileMenuOpen.value;
};

// Close mobile menu and scroll to section
const closeMobileMenuAndScroll = (id) => {
  isMobileMenuOpen.value = false;
  // scrollToSection(id);
  emit('scroll-to', id)
};

// GSAP Animations for Desktop Nav Links
const animateNavLinkEnter = (event) => {
  gsap.to(event.currentTarget.querySelector('span'), {
    scaleX: 1,
    duration: 0.3,
    ease: 'power2.out'
  });
};

const animateNavLinkLeave = (event) => {
  gsap.to(event.currentTarget.querySelector('span'), {
    scaleX: 0,
    duration: 0.3,
    ease: 'power2.out'
  });
};
</script>

<style scoped>
/* Mobile Menu Transition Styles */
.mobile-menu-fade-enter-active,
.mobile-menu-fade-leave-active {
  transition: opacity 0.3s ease;
}

.mobile-menu-fade-enter-from,
.mobile-menu-fade-leave-to {
  opacity: 0;
}
</style>
