<template>
  <header class="header-wrapper">
    <nav class="header px-4 navbar navbar-expand-md">
      <div
        v-if="this.user === 'Dj'"
        @click="downloadItem"
        class="navbar-brand navbar-brand wrapper-img-inventario"
      >
        <img src="@/static/img/tom2.png" height="50" alt="" />
      </div>
      <!-- <a href="https://merp-vue.firebaseio.com/.json" target="_blank"
        >Download</a
      > -->
      <router-link v-if="user !== 'Dj'" to="/aventuras">
        <a class="navbar-brand navbar-brand wrapper-img-inventario">
          <img
            :src="min"
            style="filter: brightness(70%) grayscale(100%); opacity:0.8;"
            height="40"
            alt=""
          />
        </a>
      </router-link>
      <div style="max-width:120px">
        <p class="pt-3" style="font-weight: 500; font-size:15px;">
          {{ this.$store.getters.getAventura }}
          <small class="aventura-text"> - {{ this.aventura.currentMap }}</small>
        </p>
      </div>
      <button type="button" class="navbar-toggler">
        <span class="navbar-toggler-icon"></span>
      </button>
      <!-- VUE PLAYER -->
      <div class="ml-3">
        <vue-plyr :key="currentSound" ref="player">
          <div
            class="yt-player"
            data-plyr-provider="youtube"
            :data-plyr-embed-id="soundList[currentSound]"
          ></div>
        </vue-plyr>
      </div>
      <!-- VUE PLAYER -->
      <div class="collapse navbar-collapse">
        <ul class="ml-auto navbar-nav">
          <li v-if="user !== 'Dj'" class="pt-1 float-left nav-item">
            <a class="nav-link">
              <router-link to="/hojapj">Hoja Pj</router-link>
            </a>
          </li>
          <li v-if="user !== 'Dj'" class="pt-1 float-left nav-item">
            <a class="nav-link">
              <router-link to="/inventario">Inventario</router-link>
            </a>
          </li>
          <li v-if="user === 'Dj'" class="pt-1 float-left nav-item">
            <a class="nav-link">
              <router-link to="/inventario-general">Inventario</router-link>
            </a>
          </li>
          <li class="pt-1 float-left nav-item">
            <a class="nav-link">
              <router-link to="/aventuras">Aventura</router-link>
            </a>
          </li>
          <li class="pt-1 float-left nav-item">
            <a class="nav-link">
              <router-link to="/ambientacion">Ambientación</router-link>
            </a>
          </li>
          <li class="pt-1 mr-3 float-left nav-item">
            <a class="nav-link">
              <router-link to="/mapa">Mapa</router-link>
            </a>
          </li>
          <weather :user="this.user"> </weather>
        </ul>
      </div>
    </nav>
  </header>
</template>

<script>
import Weather from "~/components/header-weather.vue";
import SurvivalTab from "~/components/header-survival-tab.vue";
import VuePlyr from "vue-plyr";
import FileSaver from "file-saver";
import * as firebase from "firebase/app";
import "firebase/storage";
import "firebase/database";

export default {
  name: "AppHeader",
  data() {
    return {
      user: "",
      aventura: "",
      min: "",
      currentSound: "",
      soundList: ""
    };
  },
  components: {
    Weather,
    SurvivalTab
  },
  created() {
    this.user = this.$store.getters.getPj;
    let ref = firebase
      .database()
      .ref(`/Aventuras/${this.$store.getters.getAventura}/`);
    ref.on("value", snapshot => {
      const aventura = snapshot.val();
      this.aventura = aventura;
    });
    if (this.user !== "Dj") {
      let ref2 = firebase.database().ref(`pjs/${this.$store.getters.getPj}/`);
      ref2.on("value", snapshot => {
        const pj = snapshot.val();
        this.min = pj.min;
      });
    }
    let ref3 = firebase.database().ref(`/Ambient`);
    ref3.on("value", snapshot => {
      const amb = snapshot.val();
      this.currentSound = amb.currentSound;
      this.soundList = amb.soundList;
    });
  },
  methods: {
    downloadItem() {
      let gameData;
      let date = new Date().toLocaleString().replace(",", "");
      // console.log(date);
      let fileName =
        this.$store.getters.getAventura +
        "_" +
        this.aventura.currentMap +
        "_" +
        date;
      let ref4 = firebase.database().ref(`/`);
      ref4.on("value", snapshot => {
        const game = snapshot.val();
        gameData = game;
        // console.log(gameData);
      });
      gameData = JSON.stringify(gameData);
      var blob = new Blob([gameData], {
        type: "application/json; charset=utf-8"
      });
      FileSaver.saveAs(blob, fileName + ".json");
    }
  }
};
</script>

<style scoped>
.nav-item {
  padding-right: 15px;
  font-size: 20px;
  opacity: 0.8;
}
.nuxt-link-active {
  opacity: 1;
  color: white;
}
</style>
