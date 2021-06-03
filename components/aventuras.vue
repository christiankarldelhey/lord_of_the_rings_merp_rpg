<template>
  <div :class="luz" v-if="aventura !== null" class="aventuras">
    <div
      v-if="isLoading === true"
      class="background-stone"
      style="height:100vh"
    >
      <p>Cargando...</p>
    </div>

    <div
      v-if="isLoading === false && aventura !== null"
      ref="zoomer"
      class="background-stone"
      style="height:calc(100vh - 56px);"
    >
      <p>
        BD:
        <br />
        -->: {{ parseInt(BdPosition[0]) }}/1422 V:
        {{ parseInt(BdPosition[1]) }}/740
        <br />
        -->:
        {{
          parseInt(
            (aventura.currentPercentagePos["Soma"][0] * windowWidth) / 100
          )
        }}/{{ windowWidth }}
        {{ parseInt(aventura.currentPercentagePos["Soma"][0]) }}% V:
        {{
          parseInt(
            (aventura.currentPercentagePos["Soma"][1] * windowHeight) / 100
          )
        }}/{{ windowHeight }}
        {{ parseInt(aventura.currentPercentagePos["Soma"][1]) }}%
      </p>
      <panZoom
        style="width: 100%; height: 100%; border: solid 0px silver;"
        ref="panZoomItem"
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
              id="hola"
              @click="clickPj($event, i)"
              @dblclick="dblClick($event)"
              @mouseover="showTag($event, i)"
              @mouseout="showPointTag = false"
              @dragstart="handleDragStart"
              @dragend="handleDragEnd"
              :config="{
                image: pjs[pj],
                x: (aventura.currentPercentagePos[pj][0] * windowWidth) / 100,
                y: (aventura.currentPercentagePos[pj][1] * windowHeight) / 100,
                draggable: isDraggable(user, pj),
                filters: filters,
                blur: 50,
                strokeEnabled: pj === currentPlayer,
                stroke: 'white',
                tension: 1,
                strokeWidth: 0.2,
                shadowOffsetX: 0,
                shadowOffsetY: 0,
                shadowBlur: 10,
                shadowColor: pj === aventura.playerTurn ? 'yellow' : 'black',
                visible: isPnjVisible(pj),
                opacity: invisibleFlag(pj) || isAPoint(pj) ? 0.65 : 1,
                rotation: 0
              }"
            />
            <v-label
              v-if="showPointTag && this.user === 'Dj'"
              :config="{
                x: tagPosition.x,
                y: tagPosition.y,
                opacity: 0.75
              }"
            >
              <v-tag :config="tagConfig" />
              <v-text
                :config="{
                  text: tagText,
                  fontSize: 12,
                  padding: 5,
                  fill: 'white'
                }"
              />
            </v-label>
          </v-layer>
        </v-stage>
      </panZoom>
    </div>
  </div>
</template>

<script>
import * as firebase from "firebase/app";
import "firebase/storage";
import "firebase/database";
import VueZoomer from "vue-zoomer";
import VueKonva from "vue-konva";
import panZoom from "vue-panzoom";

const width = window.innerWidth;
const height = window.innerHeight;

export default {
  data() {
    return {
      showPointTag: false,
      tagText: "texto inicial",
      tagPosition: {
        x: 170,
        y: 75
      },
      tagConfig: {
        fill: "black",
        pointerDirection: "down",
        pointerWidth: 10,
        pointerHeight: 10,
        lineJoin: "round",
        shadowColor: "black",
        shadowBlur: 10,
        shadowOffset: 10,
        shadowOpacity: 0.5
      },
      BdPosition: "",
      position: null,
      mapas: null,
      currentMap: "",
      percentagePos: null,
      windowWidth: width,
      windowHeight: height,
      aventura: null,
      isLoading: true,
      user: "",
      currentPlayer: "",
      focusOnPlayer: "",
      stageSize: {
        width: width,
        height: height
      },
      pnjs: {},
      pjs: {},
      pnjsVisibles: [],
      pnjsOcultos: [],
      isDragging: false,
      filters: [Konva.Filters.Blur],
      pointNames: [],
      luz: ""
    };
  },
  methods: {
    //Recibe el width y height cuando cambias el tamaño y lleva al data
    onResize() {
      this.windowHeight = window.innerHeight;
      this.windowWidth = window.innerWidth;
    },
    //Reconoce el click en los PJ y lo pasa a firebase
    clickPj(e) {
      this.currentPlayer = e.target.attrs.image.id;
      // Para que el pj pueda investigar al PNJ
      $nuxt.$emit("lookPj", e.target.attrs.image.id);
      if (
        this.user === "Dj" ||
        (this.user !== "Dj" && e.target.attrs.image.id === this.user)
      ) {
        this.$refs["panZoomItem"].$panZoomInstance.pause();
        setTimeout(() => {
          this.$refs["panZoomItem"].$panZoomInstance.resume();
        }, 1000);
      }
      firebase
        .database()
        .ref(`Aventuras/${this.$store.getters.getAventura}/currentPlayer`)
        .set(e.target.attrs.image.id);
      // console.log(e.target.attrs.image.id);
    },
    dblClick(e) {
      if (this.user === "Dj") {
        // console.log("doubleClick", e.target.attrs.image.id);
        this.focusOnPlayer = e.target.attrs.image.id;
        // console.log("focus on player: ", this.focusOnPlayer);
        firebase
          .database()
          .ref(`Aventuras/${this.$store.getters.getAventura}/focusOnPlayer`)
          .set(e.target.attrs.image.id);
        this.$refs["panZoomItem"].$panZoomInstance.pause();
        setTimeout(() => {
          this.$refs["panZoomItem"].$panZoomInstance.resume();
        }, 1000);
      }
    },
    showTag(e) {
      let stage = this.$refs.stage.getStage();
      // console.log(e.target.attrs.image.id, stage.getPointerPosition());
      this.tagPosition = stage.getPointerPosition();
      this.tagText = e.target.attrs.image.id;
      this.showPointTag = true;
      setTimeout(() => {
        this.showPointTag = false;
      }, 8000);
    },
    isDraggable(user, pj) {
      // console.log(user, pj);
      if (user === pj) {
        return true;
      }
      if (
        (user === "Dj" && !this.isAPoint(pj)) ||
        (user === "Dj" &&
          this.isAPoint(pj) &&
          this.aventura.mapas[this.currentMap].puntos[pj].movilidad === "Movil")
      ) {
        return true;
      } else {
        return false;
      }
    },
    isPnjVisible(pj) {
      if (this.user === "Dj") {
        return true;
      }
      if (
        (this.user !== "Dj" &&
          this.aventura.Pnjs &&
          Object.keys(this.aventura.Pnjs).some(r => r === pj) &&
          !this.aventura.Pnjs[pj].estado.Visible.status) ||
        (this.user !== "Dj" && this.isAPoint(pj))
      ) {
        return false;
      }
    },
    invisibleFlag(pj) {
      if (
        this.user === "Dj" &&
        this.aventura.Pnjs &&
        Object.keys(this.aventura.Pnjs).some(r => r === pj) &&
        !this.aventura.Pnjs[pj].estado.Visible.status
      ) {
        return true;
      }
    },
    //Cuando comienza el drag reconoce el PJ y lo lleva a firebase
    handleDragStart(e) {
      this.isDragging = true;
      this.$refs["panZoomItem"].$panZoomInstance.pause();
      this.currentPlayer = e.target.attrs.image.id;
      //console.log(e.target.attrs.image.id)
      firebase
        .database()
        .ref(`/Aventuras/${this.$store.getters.getAventura}/currentPlayer`)
        .set(e.target.attrs.image.id);
      // console.log("click");
    },
    //Al final del drag sube la posicion fisica al firebase
    handleDragEnd(e) {
      this.isDragging = false;
      this.$refs["panZoomItem"].$panZoomInstance.resume();
      let position = [e.target.x(), e.target.y()];
      this.mapPosition = position;
      firebase
        .database()
        .ref(
          `/Aventuras/${this.$store.getters.getAventura}/currentPosition/${this.currentPlayer}`
        )
        .set(position);
      this.getPercentage(position);
    },
    isAPoint(param) {
      return this.pointNames.some(j => j === param);
    },
    //Calculo el tamaño en porcentaje y lo mando a firebase
    getPercentage(position) {
      let porcentajeWidth = (position[0] * 100) / this.windowWidth;
      let porcentajeHeight = (position[1] * 100) / this.windowHeight;
      this.percentagePos = [porcentajeWidth, porcentajeHeight];
      firebase
        .database()
        .ref(
          `/Aventuras/${this.$store.getters.getAventura}/currentPercentagePos/${this.currentPlayer}`
        )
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
  // computed: {
  //   userStyle() {
  //     return {
  //       "--user-zoom-translate": this.position
  //     };
  //   }
  // },
  created() {
    // console.log("created!!!!");
    this.user = this.$store.getters.getPj;
    //CARGO DE LA API
    let ref = firebase
      .database()
      .ref(`Aventuras/${this.$store.getters.getAventura}/`);
    ref.on("value", snapshot => {
      const aventura = snapshot.val();
      this.aventura = aventura;
      this.currentMap = aventura.currentMap;
      this.BdPosition = aventura.currentPosition.Soma;
      //CARGO LOS PNJS
      let pnjs = this.aventura.Pnjs;
      let pnjNames = [];
      let pnjUrls = [];
      let points = this.aventura.mapas[this.aventura.currentMap].puntos;
      let pointNames = [];
      let pointUrls = [];
      if (this.aventura.mapas[this.aventura.currentMap].pnjs != undefined) {
        pnjNames = this.aventura.mapas[this.aventura.currentMap].pnjs;
        pnjNames = pnjNames.filter(e => e);
        pnjUrls = pnjNames.map(function(key, index) {
          return pnjs[key].min;
        });
      }
      if (points != undefined) {
        // console.log(points);
        pointNames = Object.keys(points);
        this.pointNames = pointNames;
        pointUrls = pointNames.map(function(key, index) {
          return points[key].url;
        });
      }
      //CARGO LAS IMAGENES
      let imageLoaded = 0;
      let jugadores = [
        ...pointNames,
        "Biriuk",
        "Soma",
        "Baader",
        "Lolindir",
        "Icaro",
        ...pnjNames
      ];
      let srcs = [
        ...pointUrls,
        "https://firebasestorage.googleapis.com/v0/b/merp-vue.appspot.com/o/PJs%2Fcircle-cropped%20(12).png?alt=media&token=0c94f67c-0966-4eb1-a979-896b0f6b372d",
        "https://firebasestorage.googleapis.com/v0/b/merp-vue.appspot.com/o/PJs%2Fcircle-cropped%20(9).png?alt=media&token=f0076384-e9a4-4525-b4b1-533452672e3e",
        "https://firebasestorage.googleapis.com/v0/b/merp-vue.appspot.com/o/PJs%2Fcircle-cropped%20(14).png?alt=media&token=cccd969b-ff28-493b-ba86-267b5ef4a479",
        "https://firebasestorage.googleapis.com/v0/b/merp-vue.appspot.com/o/PJs%2Fcircle-cropped%20(10).png?alt=media&token=0985908b-7317-48a0-bc13-f6860610c16e",
        "https://firebasestorage.googleapis.com/v0/b/merp-vue.appspot.com/o/PJs%2Fcircle-cropped%20(11).png?alt=media&token=c3f13cf7-7d34-4ac3-aa22-a0442bdd402c",
        ...pnjUrls
      ];
      // console.log(pnjNames, pnjUrls)
      jugadores.forEach(function(player, index) {
        const image = new window.Image();
        image.src = srcs[index];
        image.id = player;
        image.ref = player;
        image.width = this.isAPoint(player) ? 22 : 27;
        image.height = this.isAPoint(player) ? 22 : 27;
        image.onload = () => {
          imageLoaded++;
          // console.log(imageLoaded, jugadores.length, jugadores);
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
    let ref2 = firebase.database().ref(`/Clima/luz/`);
    ref2.on("value", snapshot => {
      const luz = snapshot.val();
      this.luz = luz;
    });
  },
  //DETECTO EL CAMBIO DE TAMAÑO
  mounted() {
    // console.log("mounted");
    window.addEventListener("resize", this.onResize);
    // console.log('montado: ', this.pjs);
  },
  beforeDestroy() {
    window.removeEventListener("resize", this.onResize);
    $nuxt.$emit("lookPj", this.user);
    // console.log("me fui");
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
  /* background-position: center; */
  width: 100% !important;
  height: 100% !important;
  /* width: 1440px;
  height: 798px; */
  overflow: hidden;
}
canvas {
}
.Noche-oscura canvas,
.Noche-luminosa canvas {
  background: rgba(0, 0, 120, 0.317) !important;
}
.Noche-oscura .layer {
  filter: brightness(55%) !important;
}
.Atardecer-amanecer canvas {
  background: rgba(245, 55, 55, 0.08) !important;
}
.Atardecer-amanecer .layer {
  filter: brightness(80%) grayscale(20%) !important;
}
.Dia-nublado canvas {
  background: rgba(92, 92, 92, 0.06) !important;
}
.Dia-nublado .layer {
  filter: brightness(70%) grayscale(50%) !important;
}
</style>
