import * as firebase from 'firebase/app';

var config = {
    apiKey: "AIzaSyD6A1W_gEI_Rk990VX01zK-U6m8kZZa4jY",
    authDomain: "merp-vue.firebaseapp.com",
    databaseURL: "https://merp-vue.firebaseio.com",
    projectId: "merp-vue",
    storageBucket: "merp-vue.appspot.com",
    messagingSenderId: "515234596735",
    appId: "1:515234596735:web:e349a5e8c3f321e04bfc4a",
    measurementId: "G-0KZC0940SD"
  };

var app = null;


if(!firebase.apps.length){
  app = firebase.initializeApp(config);
}
