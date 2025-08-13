import '@quasar/extras/material-icons/material-icons.css'
import { createPinia } from 'pinia'
import { Quasar } from 'quasar'
import { computed, createApp } from 'vue'
import App from './App.vue'
import router from './router'
import './style.css'

createApp(App).use(router).use(createPinia()).use(Quasar, {
      plugins: {},
    }).mount('#app')


export const openUrlNewTab = (url) => {
  window.open(url, '_blank', 'noopener,noreferrer')
}

export const isMobile = computed(() => {
return window.innerWidth <= 768;
})

// got section
export const gotSection = (section) => {
  const sectionElement = document.querySelector(`#${section}`)
  if (sectionElement) {
    sectionElement.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    })
  }
}
