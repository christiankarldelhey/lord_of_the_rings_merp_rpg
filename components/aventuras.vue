<template>
  <div :class="luz" v-if="aventura !== null" class="aventuras">
    <div
      v-if="isPjLoading && isMapLoading"
      class="background-stone"
      style="height:100vh"
    >
      <p>Cargando...</p>
    </div>

    <div
      v-if="!isPjLoading && !isMapLoading && aventura !== null"
      ref="zoomer"
      class="background-stone"
      style="height:calc(100vh - 56px);"
    >
      <panZoom
        style="width: 100%; height: 100%; border: solid 0px silver;"
        ref="panZoomItem"
      >
        <v-stage
          ref="stage"
          @click="getCoordinates($event)"
          :config="stageSize"
          :class="['layer', lantern ? 'lantern' : 'normal']"
          :style="{
            backgroundImage: `url(${aventura.mapas[aventura.currentMap].url})`,
            width: `${windowWidth}px`,
            height: `${windowHeight}px`,
            '--userX': `${mapPosition[0]}px`,
            '--userY': `${mapPosition[1]}px`
          }"
        >
          <v-layer ref="layer">
            <v-shape
              v-if="Object.entries(shapes).length !== 0"
              :config="{
                sceneFunc: function(context, shape) {
                  getShape(context, shape, shapes);
                },
                fill: showDjVision
                  ? 'rgba(0, 0, 0, 0.3)'
                  : 'rgba(0, 0, 0, 0.98)',
                stroke: 'black',
                strokeWidth: 0
              }"
            />
            <template v-if="drawMode && shapes[drawMode]">
              <v-circle
                v-for="(point, i) in shapes[drawMode].coors"
                :key="i"
                @dragstart="handlePointDragStart($event, i)"
                @dragend="handlePointDragEnd($event, i)"
                :config="{
                  draggable: true,
                  x: point[0],
                  y: point[1],
                  radius: 5,
                  fill: 'red'
                }"
              />
            </template>
            <v-image
              v-for="(pj, i) in Object.keys(pjs)"
              :key="i"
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
                shadowOffsetX: 1,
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

export default {
  data() {
    return {
      stop: false,
      shapes: {},
      drawMode: false,
      lantern: false,
      showDjVision: true,
      allPlayers: [],
      showPointTag: false,
      pjsSize: 45,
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
        shadowOpacity: 0.5
      },
      mapPosition: [50, 50],
      mapas: null,
      currentMap: "",
      percentagePos: null,
      windowWidth: 0,
      windowHeight: 0,
      aventura: null,
      isPjLoading: true,
      isMapLoading: true,
      user: "",
      currentPlayer: "",
      focusOnPlayer: "",
      stageSize: {
        width: 0,
        height: 0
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
    getShape(context, shape, shapes) {
      // debugger;
      let openShapes = Object.keys(shapes).filter(
        shapeName => shapes[shapeName].closed === false
      );
      console.log("open", openShapes);
      context.beginPath();
      //Hago un cuadrado de todo el tamaño solo una vez
      context.moveTo(0, 0);
      context.lineTo(this.windowWidth, 0);
      context.lineTo(this.windowWidth, this.windowHeight);
      context.lineTo(0, this.windowHeight);
      context.lineTo(0, 0);
      //Hago los agujeros de las habitaciones
      openShapes.forEach(function(formName, i) {
        Object.keys(shapes[formName].coors).forEach(function(point, index) {
          // console.log(point, index);
          if (index === 0) {
            context.moveTo(
              shapes[formName].coors[point][0],
              shapes[formName].coors[point][1]
            );
          } else {
            context.lineTo(
              shapes[formName].coors[point][0],
              shapes[formName].coors[point][1]
            );
          }
        });
      });
      context.closePath();
      // special Konva.js method
      context.fillStrokeShape(shape);
      listening: false;
    },
    exportShape() {
      console.log("escribo la base", this.shapes);
      firebase
        .database()
        .ref(
          `Aventuras/${this.$store.getters.getAventura}/mapas/${this.currentMap}/formas/`
        )
        .set(this.shapes);
      this.drawMode = false;
      firebase
        .database()
        .ref(`Aventuras/${this.$store.getters.getAventura}/currentShape`)
        .set(this.drawMode);
    },
    getCoordinates(e) {
      let stage = this.$refs.stage.getStage();
      let pos = stage.getPointerPosition();
      if (this.drawMode) {
        if (!this.shapes[this.drawMode]) {
          this.shapes[this.drawMode] = {
            name: this.drawMode,
            closed: false,
            coors: {
              "1": [pos.x, pos.y]
            }
          };
        }
        if (this.shapes[this.drawMode]) {
          let keyName =
            Object.keys(this.shapes[this.drawMode].coors).length + 1;
          this.shapes[this.drawMode].coors[keyName] = [pos.x, pos.y];
        }
      }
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
    handlePointDragStart(e, i) {
      console.log(i);
      this.$refs["panZoomItem"].$panZoomInstance.pause();
    },
    handlePointDragEnd(e, i) {
      console.log(i);
      this.$refs["panZoomItem"].$panZoomInstance.resume();
      let position = [e.target.x(), e.target.y()];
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
    drawMode(newValue, oldValue) {
      if (newValue === "finished") {
        console.log("exportShape desde el watch");
        this.exportShape();
      }
    },
    focusOnPlayer() {
      if (this.user === "Dj") {
        //Si clickeo en un jugador y esta el revealAll: mostrame lo que ve en su habitacion
        if (this.allPlayers.some(name => name === this.focusOnPlayer)) {
          if (this.aventura.mapas[this.aventura.currentMap].revealAll) {
            this.showDjVision = false;
          }
          //Si clickeo en un jugador y no esta el revealAll: mostrame lo que ve en su habitacion y activa la vision linterna
          if (!this.aventura.mapas[this.aventura.currentMap].revealAll) {
            this.mapPosition = this.aventura.currentPosition[
              this.focusOnPlayer
            ];
            this.lantern = true;
            this.showDjVision = false;
          }
          //Si hago foco en otra cosa sacame la linterna y la vision de solo la habitacion
        } else {
          this.lantern = false;
          this.showDjVision = true;
        }
      }
    }
  },
  created() {
    // console.log("created!!!!");
    this.user = this.$store.getters.getPj;
    if (this.user != "Dj") {
      this.showDjVision = false;
    }
    //CARGO DE LA API
    let ref = firebase
      .database()
      .ref(`Aventuras/${this.$store.getters.getAventura}/`);
    ref.on("value", snapshot => {
      const aventura = snapshot.val();
      this.aventura = aventura;
      this.currentMap = aventura.currentMap;
      this.drawMode = aventura.currentShape;
      //Cargo las formas de la bbdd solo si tiene y si el drawMode esta sacado
      if (aventura.mapas[aventura.currentMap].formas && !this.drawMode) {
        console.log(
          "traigo desde la bbdd las shapes",
          aventura.mapas[aventura.currentMap].formas
        );
        this.shapes = aventura.mapas[aventura.currentMap].formas;
      }
      if (aventura.mapas[aventura.currentMap].pjsSize) {
        this.pjsSize = aventura.mapas[aventura.currentMap].pjsSize;
      }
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
      this.allPlayers = [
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
      this.stageSize.width = this.aventura.mapas[
        this.aventura.currentMap
      ].size[0];
      this.stageSize.height = this.aventura.mapas[
        this.aventura.currentMap
      ].size[1];
      this.windowWidth = this.aventura.mapas[this.aventura.currentMap].size[0];
      this.windowHeight = this.aventura.mapas[this.aventura.currentMap].size[1];
      jugadores.forEach(function(player, index) {
        const image = new window.Image();
        image.src = srcs[index];
        image.id = player;
        image.ref = player;
        image.width = this.isAPoint(player) ? this.pjsSize * 0.9 : this.pjsSize;
        image.height = this.isAPoint(player)
          ? this.pjsSize * 0.9
          : this.pjsSize;
        image.onload = () => {
          imageLoaded++;
          // console.log(imageLoaded, jugadores.length, jugadores);
          if (imageLoaded === jugadores.length) {
            // console.log("Done !");
            this.isPjLoading = false;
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
    if (
      this.user != "Dj" &&
      !this.aventura.mapas[this.aventura.currentMap].revealAll
    ) {
      this.mapPosition = [
        (this.aventura.currentPercentagePos[this.user][0] * this.windowWidth) /
          100,
        (this.aventura.currentPercentagePos[this.user][1] * this.windowHeight) /
          100
      ];
      this.lantern = true;
    }
    this.isMapLoading = false;
  },
  beforeDestroy() {
    console.log("me fui");
    $nuxt.$emit("lookPj", this.user);
    firebase
      .database()
      .ref(`/Aventuras/${this.$store.getters.getAventura}/currentShape`)
      .set(false);
  }
};
</script>
<style>
canvas img {
  background: radial-gradient(rgb(255, 255, 255, 0.6), transparent) !important;
}

.layer {
  background-size: contain !important;
  background-repeat: no-repeat !important;
  overflow: hidden;
}

/* LUZ */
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
  background: rgba(92, 92, 92, 0.03) !important;
}
.Dia-nublado .layer {
  filter: brightness(80%) grayscale(40%) !important;
}

/* Flashlight Overlay */
.lantern {
  cursor: none;
}
.lantern:before {
  background: radial-gradient(
    circle 30vmax at var(--userX) var(--userY),
    rgba(0, 0, 0, 0) 0%,
    rgba(0, 0, 0, 0.5) 80%,
    rgba(0, 0, 0, 0.98) 100%
  );
  content: "";
  display: block;
  width: 100%;
  height: 100%;
  position: fixed;
  pointer-events: none;
  /* background:
    linear-gradient(to bottom, transparent 50%, black 50%),
    radial-gradient(circle closest-side, #00bffb, black); */
}
</style>
