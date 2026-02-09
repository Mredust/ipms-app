
// #ifndef VUE3
import Vue from 'vue'
import App from './App'

Vue.config.productionTip = false

App.mpType = 'app'

const app = new Vue({
    ...App
})
app.$mount()
// #endif

// #ifdef VUE3
import { createSSRApp } from 'vue'
import App from './App.vue'
import ElementPlus, { ID_INJECTION_KEY } from 'element-plus'
import 'element-plus/dist/index.css'
export function createApp() {
  const app = createSSRApp(App)
  app.use(ElementPlus)
  // Fix Element Plus SSR/uni-app id injection warning
  app.provide(ID_INJECTION_KEY, {
    prefix: 1000,
    current: 0
  })
  return {
    app
  }
}
// #endif
