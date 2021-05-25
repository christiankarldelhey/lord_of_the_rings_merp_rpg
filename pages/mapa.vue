<template>
  <div>
    <!-- <button @click="updateMap = !updateMap"></button> -->
    <Mapa :key="updateMap"></Mapa>
  </div>
</template>

<script>
import * as firebase from "firebase/app";
import "firebase/storage";
import "firebase/database";
import Mapa from "~/components/mapa.vue";

export default {
  layout: "dashboard",
  data() {
    return {
      updateMap: false
    };
  },
  methods: {},
  components: {
    Mapa
  },
  created() {
    let ref = firebase.database().ref("/MapLocations/updateMap");
    ref.on("value", snapshot => {
      const data = snapshot.val();
      this.updateMap = data;
    });
  }
};
</script>

<style></style>
