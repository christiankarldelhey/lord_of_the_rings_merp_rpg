<template>
  <header class="header-wrapper">
    <nav class="header px-4 navbar navbar-expand-md">
      <router-link v-if="user === 'Dj'" to="/inventario-general">
        <a class="navbar-brand navbar-brand wrapper-img-inventario">
          <img src="@/static/img/tom2.png" height="50" alt="" />
        </a>
      </router-link>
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
      <div>
        <p class="pt-3" style="font-weight: 500; font-size:15px;">
          {{ this.$store.getters.getAventura }}
          <small class="aventura-text"> - {{ this.aventura.currentMap }}</small>
        </p>
        <!-- <vue-plyr
            v-if="user === 'Dj'"
            >
                <div 
                data-plyr-provider="youtube" 
                data-plyr-embed-id="juMabblyLZU"
                >
                </div>
            </vue-plyr> -->
        <!-- <survival-tab :user="this.user" v-if="user !== 'Dj'"> </survival-tab> -->
      </div>
      <button type="button" class="navbar-toggler">
        <span class="navbar-toggler-icon"></span>
      </button>
      <div class="collapse navbar-collapse">
        <ul class="ml-auto navbar-nav">
          <li v-if="user !== 'Dj'" class="pt-1 float-left nav-item">
            <a class="nav-link">
              <router-link to="/hojapj">Hoja de Pj</router-link>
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
          <li class="pt-1 mr-5 float-left nav-item">
            <a class="nav-link">
              <router-link to="/mapa">Tierra Media</router-link>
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
import * as firebase from "firebase/app";
import "firebase/storage";
import "firebase/database";

export default {
  name: "AppHeader",
  data() {
    return {
      user: "",
      aventura: "",
      min: ""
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
    let ref2 = firebase.database().ref(`/${this.$store.getters.getPj}/`);
    ref2.on("value", snapshot => {
      const pj = snapshot.val();
      this.min = pj.min;
    });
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
