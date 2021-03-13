<template>
  <header class="header-wrapper">
    <nav class="header px-5 navbar navbar-expand-md">
      <router-link v-if="user === 'Dj'" to="/inventario-general">
        <a class="navbar-brand navbar-brand wrapper-img-inventario">
          <img src="@/static/img/tom2.png" height="50" alt="" />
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
              <router-link to="/hojapj">HOJA DE PJ</router-link>
            </a>
          </li>
          <li v-if="user !== 'Dj'" class="pt-1 float-left nav-item">
            <a class="nav-link">
              <router-link to="/inventario">INVENTARIO</router-link>
            </a>
          </li>
          <li v-if="user === 'Dj'" class="pt-1 float-left nav-item">
            <a class="nav-link">
              <router-link to="/inventario-general"
                >INVENTARIO GENERAL</router-link
              >
            </a>
          </li>
          <li class="pt-1 float-left nav-item">
            <a class="nav-link">
              <router-link to="/aventuras">AVENTURA</router-link>
            </a>
          </li>
          <li class="pt-1 mr-5 float-left nav-item">
            <a class="nav-link">
              <router-link to="/mapa">MAPA</router-link>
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
      aventura: ""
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
  }
};
</script>

<style scoped></style>
