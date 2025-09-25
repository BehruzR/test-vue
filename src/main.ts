import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'

import { Quasar, QInput } from 'quasar'
import 'quasar/src/css/index.sass'

import '@/assets/styles/global.css'

const app = createApp(App)

app.use(createPinia())
app.use(router)
app.use(Quasar, {
  components: {
    QInput,
  },
  plugins: {},
})

app.mount('#app')
