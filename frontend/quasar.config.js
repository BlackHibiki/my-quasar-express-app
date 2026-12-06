import { defineConfig } from '#q-app/wrappers'

export default defineConfig(() => {
  return {
    boot: [],
    css: ['app.scss'],
    extras: [
      'roboto-font',
      'material-icons',
    ],
    build: {
      target: {
        browser: ['es2022', 'firefox115', 'chrome115', 'safari14'],
        node: 'node20',
      },
      vueRouterMode: 'hash',
    },
    devServer: {
      open: false,
      proxy: {
        '/api': {
          target: 'http://127.0.0.1:3000',
        },
      },
    },
    framework: {
      config: {},
      plugins: [],
    },
    animations: [],
  }
})
