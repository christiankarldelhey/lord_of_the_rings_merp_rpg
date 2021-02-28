<template>
  <div v-if="aventura !== null" class="aventuras">
    <div
      v-if="isLoading === true"
      class="background-stone"
      style="height:100vh"
    >
      <p>Cargando...</p>
    </div>
    <div
      v-if="isLoading === false && aventura !== null"
      class="background-stone"
      style="height:calc(100vh - 56px);"
    >
      <v-zoomer
        :limitTranslation="false"
        style="width: 100%; height: 100%; border: solid 0px silver;"
      >
        <v-stage
          ref="stage"
          :config="stageSize"
          class="layer"
          :style="{
            backgroundImage: `url(${aventura.mapas[aventura.currentMap].url})`
          }"
        >
          <v-layer ref="layer">
            <v-image
              v-for="(pj, i) in Object.keys(pjs)"
              :key="i"
              @click="clickPj($event, i)"
              @dragstart="handleDragStart"
              @dragend="handleDragEnd"
              :config="{
                image: pjs[pj],
                x: (aventura.currentPercentagePos[pj][0] * windowWidth) / 100,
                y: (aventura.currentPercentagePos[pj][1] * windowHeight) / 100,
                draggable: true,
                filters: filters,
                blur: 100,
                shadowOffsetX: 5,
                shadowOffsetY: 5,
                shadowBlur: 20,
                opacity: getEffect(pj)
              }"
            />
          </v-layer>
        </v-stage>
      </v-zoomer>
    </div>
  </div>
</template>

<script>
import * as firebase from "firebase/app";
import "firebase/storage";
import "firebase/database";
import VueZoomer from "vue-zoomer";
import VueKonva from "vue-konva";

const width = window.innerWidth;
const height = window.innerHeight;

export default {
  data() {
    return {
      mapas: null,
      currentMap: "",
      percentagePos: null,
      windowWidth: width,
      windowHeight: height,
      aventura: null,
      isLoading: true,
      user: "",
      currentPlayer: "",
      stageSize: {
        width: width,
        height: height
      },
      pnjs: {},
      pjs: {},
      isDragging: false,
      filters: [Konva.Filters.Blur]
    };
  },
  methods: {
    getEffect(id) {
      //console.log('pj', id)
      if (id === "Elessar") {
        return 0.3;
      }
      return 1;
    },
    //Recibe el width y height cuando cambias el tamaño y lleva al data
    onResize() {
      this.windowHeight = window.innerHeight;
      this.windowWidth = window.innerWidth;
    },
    //Reconoce el click en los PJ y lo pasa a firebase
    clickPj(e) {
      this.currentPlayer = e.target.attrs.image.id;
      firebase
        .database()
        .ref(`/NanAnduin/currentPlayer`)
        .set(e.target.attrs.image.id);
      console.log(e.target.attrs.image.id);
      // let estado = {
      //   'Puntos por asalto':{
      //     'pv': 0,
      //     'duracion': 0,
      //   },
      //   'salud': 'saludable',
      //   'Aturdido':{
      //     'status': false,
      //     'duracion': 0,
      //   },
      //   'Actividad':{
      //     'value': 0,
      //     'duracion': 0,
      //   },
      //   }
      //firebase.database().ref(`/${e.target.attrs.image.id}/estado`).set(estado);
      // firebase.database().ref(`/NanAnduin/Pnjs/${e.target.attrs.image.id}/estado`).set(estado);
    },
    //Cuando comienza el drag reconoce el PJ y lo lleva a firebase
    handleDragStart(e) {
      this.isDragging = true;
      this.currentPlayer = e.target.attrs.image.id;
      //console.log(e.target.attrs.image.id)
      firebase
        .database()
        .ref(`/NanAnduin/currentPlayer`)
        .set(e.target.attrs.image.id);
    },
    //Al final del drag sube la posicion fisica al firebase
    handleDragEnd(e) {
      this.isDragging = false;
      let position = [e.target.x(), e.target.y()];
      firebase
        .database()
        .ref(`/NanAnduin/currentPosition/${this.currentPlayer}`)
        .set(position);
      this.getPercentage(position);
    },
    //Calculo el tamaño en porcentaje y lo mando a firebase
    getPercentage(position) {
      let porcentajeWidth = (position[0] * 100) / innerWidth;
      let porcentajeHeight = (position[1] * 100) / innerHeight;
      this.percentagePos = [porcentajeWidth, porcentajeHeight];
      firebase
        .database()
        .ref(`/NanAnduin/currentPercentagePos/${this.currentPlayer}`)
        .set([porcentajeWidth, porcentajeHeight]);
    }
  },
  watch: {
    windowHeight(newHeight, oldHeight) {
      this.stageSize.height = newHeight;
    },
    windowWidth(newWidth, oldWidth) {
      this.stageSize.width = newWidth;
    },
    currentMap(newWidth, oldWidth) {
      this.$forceUpdate;
    }
  },
  created() {
    console.log("created!!!!");
    this.user = this.$store.getters.getPj;
    //CARGO DE LA API
    let ref = firebase.database().ref(`/NanAnduin/`);
    ref.on("value", snapshot => {
      const aventura = snapshot.val();
      this.aventura = aventura;
      this.currentMap = aventura.currentMap;
      //CARGO LOS PNJS
      let pnjs = this.aventura.Pnjs;
      let pnjNames = [];
      let pnjUrls = [];
      if (this.aventura.mapas[this.aventura.currentMap].pnjs != undefined) {
        pnjNames = this.aventura.mapas[this.aventura.currentMap].pnjs;
        pnjUrls = pnjNames.map(function(key, index) {
          return pnjs[key].min;
        });
      }
      //CARGO LAS IMAGENES
      let imageLoaded = 0;
      let jugadores = [
        "Biriuk",
        "Soma",
        "Baader",
        "Lolindir",
        "Icaro",
        ...pnjNames
      ];
      let srcs = [
        "https://i.ibb.co/tstCfFx/circle-cropped-12.png",
        "https://i.ibb.co/nkwdKD3/circle-cropped-9.png",
        "https://i.ibb.co/T2T8YzT/circle-cropped-14.png",
        "https://i.ibb.co/K2fnTpH/circle-cropped-10.png",
        "https://i.ibb.co/xGhqHgY/circle-cropped-11.png",
        ...pnjUrls
      ];
      // console.log(pnjNames, pnjUrls)
      jugadores.forEach(function(player, index) {
        const image = new window.Image();
        image.src = srcs[index];
        image.id = player;
        image.ref = player;
        image.width = 40;
        image.height = 40;
        image.onload = () => {
          imageLoaded++;
          if (imageLoaded === jugadores.length) {
            // console.log("Done !");
            this.isLoading = false;
          }
          this.pjs[player] = image;
          this.$nextTick(() => {
            if (this.$refs.stage) {
              // const node = this.$refs.stage;
              // node.cache();
              // node.getLayer().batchDraw();
            }
          });
        };
      }, this);
    });
  },
  //DETECTO EL CAMBIO DE TAMAÑO
  mounted() {
    console.log("mounted");
    window.addEventListener("resize", this.onResize);
    // console.log('montado: ', this.pjs);
  },
  beforeDestroy() {
    window.removeEventListener("resize", this.onResize);
    console.log("me fui");
  }
};
</script>
<style>
canvas img {
  background: radial-gradient(rgb(255, 255, 255, 0.6), transparent) !important;
}

.layer {
  /* background-image: url("https://firebasestorage.googleapis.com/v0/b/merp-vue.appspot.com/o/PJs%2Fposada.jpg?alt=media&token=55b4fc43-b0a0-40f4-b1ec-2e750c4536ed")!important; */
  background-size: contain !important;
  background-repeat: no-repeat !important;
  background-position: center;
  width: 100% !important;
  height: 100% !important;
  /* ATARDECER */
  /* filter: brightness(80%)!important; */
  /* NOCHE */
  /* filter: brightness(55%)!important; */
}
canvas {
  /* pointer-events: all!important; */
  /* ATARDECER */
  /* background: rgba(245, 55, 55, 0.07)!important; */
  /* NOCHE */
  /* background: rgba(0, 0, 120, 0.317)!important; */
}
</style>
