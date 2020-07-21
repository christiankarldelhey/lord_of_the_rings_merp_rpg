
importScripts(
  'https://www.gstatic.com/firebasejs/7.16.0/firebase-app.js'
)
importScripts(
  'https://www.gstatic.com/firebasejs/7.16.0/firebase-messaging.js'
)
firebase.initializeApp({"apiKey":"AIzaSyD6A1W_gEI_Rk990VX01zK-U6m8kZZa4jY","authDomain":"merp-vue.firebaseapp.com","databaseURL":"https:\u002F\u002Fmerp-vue.firebaseio.com","projectId":"merp-vue","storageBucket":"merp-vue.appspot.com","messagingSenderId":"515234596735","appId":"1:515234596735:web:e349a5e8c3f321e04bfc4a","measurementId":"G-0KZC0940SD"})

// Retrieve an instance of Firebase Messaging so that it can handle background
// messages.
const messaging = firebase.messaging()
