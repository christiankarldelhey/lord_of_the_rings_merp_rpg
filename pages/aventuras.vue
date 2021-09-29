<template>
  <div v-if="pjsData">
    <aventuras :pjsData="pjsData" :key="reload"> </aventuras>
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
      reload: "",
      jugadores: [],
      pjInfo: "",
      pjsData: false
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
    });
    let ref2 = firebase.database().ref(`/`);
    ref2.on("value", snapshot => {
      const game = snapshot.val();
      this.jugadores = game.Players;
      this.pjInfo = game.pjs;
    });
    //Creo el array exacto que necesito pasarle al mapa de aventuras
    let jugadores = this.jugadores;
    let pjInfo = this.pjInfo;
    let pjsData = [];
    jugadores.forEach(pjName => {
      let obj = {};
      obj.name = pjName;
      obj.min = pjInfo[pjName].min;
      pjsData.push(obj);
    });
    this.pjsData = pjsData;
    console.log("pjsData", this.pjsData);
  }
};
</script>

<style lang="scss" scoped></style>
