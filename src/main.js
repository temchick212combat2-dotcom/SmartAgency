import { createApp } from 'vue'
import App from './App.vue'
import fontFile from './assets/fonts/Jura.ttf'
import  './assets/styles/style.css'


const newFont = new FontFace('MyFont', `url(${fontFile})`)
newFont.load().then((loaded) => {
  document.fonts.add(loaded)
})

createApp(App).mount('#app')
