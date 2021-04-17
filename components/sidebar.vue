<template>
  <div :class="user === 'Dj' ? 'dj-sidebar' : 'pj-sidebar'">
    <div v-if="user !== 'Dj' && user === lookPj">
      <img
        v-if="user === 'Lolindir'"
        class="avatar"
        src="~/static/img/Lolindir-1.jpg"
        alt=""
      />
      <img
        v-if="user === 'Biriuk'"
        class="avatar"
        src="~/static/img/Biriuk.jpg"
        alt=""
      />
      <img
        v-if="user === 'Soma'"
        class="avatar"
        src="~/static/img/soma.jpg"
        alt=""
      />
      <img
        v-if="user === 'Icaro'"
        class="avatar"
        src="~/static/img/Icaro.jpg"
        alt=""
      />
      <img
        v-if="user === 'Baader'"
        class="avatar"
        src="~/static/img/Baader.jpg"
        alt=""
      />
    </div>

    <div v-if="user !== 'Dj' && user !== lookPj">
      <img class="avatar" :src="getAvatar()" alt="" />
      <form class="mt-4">
        <div class="form-group">
          <textarea
            name="description"
            id="description"
            placeholder="Escribe sobre este personaje.."
            type="text"
            class="form-control"
            rows="6"
          >
          </textarea>
        </div>
      </form>
    </div>
    <sidebar-dj-aventura
      v-if="
        (this.$route.path === '/aventuras' &&
          this.$store.getters.getPj === 'Dj') ||
          (this.$route.path === '/inventario-general' &&
            this.$store.getters.getPj === 'Dj')
      "
    >
    </sidebar-dj-aventura>
    <sidebar-location>
      v-if="(this.$route.path === '/mapa' && this.$store.getters.getPj ===
      'Dj')"
    </sidebar-location>
    <sidebar-pj
      v-if="
        this.$store.getters.getPj !== 'Dj' &&
          this.$store.getters.getPj === lookPj
      "
    >
    </sidebar-pj>
  </div>
</template>
<script>
import sidebarPj from "~/components/sidebarPj.vue";
import sidebarDjAventura from "~/components/sidebarDjAventura.vue";
import sidebarLocation from "~/components/sidebar-location.vue";
import * as firebase from "firebase/app";
import "firebase/storage";
import "firebase/database";

export default {
  data() {
    return {
      user: "",
      pnjs: "",
      lookPj: ""
    };
  },
  methods: {
    getAvatar() {
      if (Object.keys(this.pnjs).some(j => j === this.lookPj)) {
        return this.pnjs[this.lookPj].url;
      } else {
        console.log("aqui");
        return this.pjs[this.lookPj].url;
      }
    }
  },
  created() {
    this.user = this.$store.getters.getPj;
    this.lookPj = this.$store.getters.getPj;
    let ref = firebase.database().ref(`/`);
    ref.on("value", snapshot => {
      const aventura = snapshot.val();
      this.pjs = aventura.pjs;
      this.pnjs = aventura.Aventuras[this.$store.getters.getAventura].Pnjs;
    });
    this.$nuxt.$on("lookPj", pj => {
      this.lookPj = pj;
    });
  }
};
</script>
