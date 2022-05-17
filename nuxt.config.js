export default {
  /*
   ** Nuxt rendering mode
   ** See https://nuxtjs.org/api/configuration-mode
   */
  mode: 'spa',
  /*
   ** Nuxt target
   ** See https://nuxtjs.org/api/configuration-target
   */
  target: 'server',
  /*
   ** Headers of the page
   ** See https://nuxtjs.org/api/configuration-head
   */
  head: {
    title: process.env.npm_package_name || '',
    meta: [{
        charset: 'utf-8'
      },
      {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1'
      },
      {
        hid: 'description',
        name: 'description',
        content: process.env.npm_package_description || ''
      }
    ],
    link: [{
        rel: 'icon',
        type: 'image/x-icon',
        href: '/favicon.ico'
      },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Bellefair&display=swap"
      },
    ]
  },
  router: {
    middleware: "init"
  },
  /*
   ** Global CSS
   */
  css: ['@/static/App.css', '@/node_modules/rpg-awesome/css/rpg-awesome.min.css',
    '@/node_modules/font-awesome/css/font-awesome.min.css', "vue-multiselect/dist/vue-multiselect.min.css",
    'plyr/dist/plyr.css', '@/node_modules/mapbox-gl/dist/mapbox-gl.css'
  ],
  /*
   ** Plugins to load before mounting the App
   ** https://nuxtjs.org/guide/plugins
   */
  plugins: [
    '~/plugins/firebase.js',
    {
      src: '~/plugins/vue-video-background',
      ssr: false
    },
    '~/plugins/vue-panzoom.js',
    '~/plugins/vue-zoomer.js',
    '~/plugins/VueKonva.js',
    '~/plugins/vue-plyr',
    '~/plugins/vue-agile.js',
    '~/plugins/BootstrapVue.js',
    '~/plugins/Donut.js'
  ],
  /*
   ** Auto import components
   ** See https://nuxtjs.org/api/configuration-components
   */
  components: true,
  /*
   ** Nuxt.js dev-modules
   */
  buildModules: [],
  /*
   ** Nuxt.js modules
   */
  modules: [
    // Doc: https://bootstrap-vue.js.org
    'bootstrap-vue/nuxt',
    [
      'nuxt-fontawesome', {
        imports: [{
            set: '@fortawesome/free-solid-svg-icons',
            icons: ['fas']
          },
          {
            set: '@fortawesome/free-brands-svg-icons',
            icons: ['fab']
          }
        ]
      }
    ],
    'nuxt-vue-multiselect',
    'cookie-universal-nuxt',
    '@nuxtjs/axios'
  ],
  /*
   ** Build configuration
   ** See https://nuxtjs.org/api/configuration-build/
   */
  build: {}
}
