<template>
  <div>
    <aventuras :key="reload"> </aventuras>
  </div>
</template>

<script>
import * as firebase from "firebase/app";
import "firebase/storage";
import "firebase/database";
import Aventuras from "~/components/aventuras.vue";

export default {
  layout: "dashboard",
  data() {
    return {
      reload: ""
    };
  },
  created() {
    let ref = firebase
      .database()
      .ref(`/Aventuras/${this.$store.getters.getAventura}/`);
    ref.on("value", snapshot => {
      const aventura = snapshot.val();
      if (aventura.currentDjMap && this.$store.getters.getPj === "Dj") {
        this.reload = aventura.currentDjMap;
      } else {
        this.reload = aventura.currentMap;
      }
      // this.reload = aventura.currentMap;
    });
  }
};
</script>

<style lang="scss" scoped></style>
