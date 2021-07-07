<template>
  <div class="App">
    <app-header></app-header>
    <div id="oscuridad" class="row">
      <div
        class="pj-sidebar-wrapper pr-0"
        :class="user === 'Dj' ? 'col-3' : 'col-2'"
      >
        <app-sidebar></app-sidebar>
      </div>
      <div class=" px-0" :class="user === 'Dj' ? 'col-9' : 'col-10'">
        <Nuxt />
        <app-footer
          v-if="
            this.showFooter ||
              this.$route.path === '/inventario' ||
              this.$route.path === '/inventario-general'
          "
        >
        </app-footer>
      </div>
    </div>
  </div>
</template>
<script>
import AppHeader from "~/components/header.vue";
import AppSidebar from "~/components/sidebar.vue";
import AppFooter from "~/components/footer.vue";
import * as firebase from "firebase/app";
import "firebase/storage";
import "firebase/database";

export default {
  components: {
    AppHeader,
    AppSidebar,
    AppFooter
  },
  data() {
    return {
      user: "",
      showFooter: false
    };
  },
  created() {
    this.user = this.$store.getters.getPj;
    let ref = firebase.database().ref(`Dj/`);
    ref.on("value", snapshot => {
      const dj = snapshot.val();
      this.showFooter = dj.showFooter;
    });
  }
};
</script>
