<template>
  <div :class="luz" v-if="aventura !== null" class="aventuras">
    <div
      v-if="isPjLoading"
      style="padding-left: 35vw; padding-top: 40vh; height:100vh"
      class="background-stone"
    >
      <merp-spinner> </merp-spinner>
    </div>
    <div
      v-if="isMapLoading"
      style="padding-left: 35vw; padding-top: 40vh; height:100vh"
      class="background-stone"
    >
      <merp-spinner> </merp-spinner>
    </div>

    <div
      v-if="!isPjLoading && !isMapLoading && aventura !== null"
      ref="zoomer"
      class="background-stone"
      :class="
        showFooter && user === 'Dj' ? 'height-with-footer' : 'height-no-footer'
      "
    >
      <panZoom
        style="width: 100%; height: 100%; border: solid 0px silver;"
        ref="panZoomItem"
      >
        <v-stage
          ref="stage"
          @dblclick="createShape($event)"
          @contextmenu.native.prevent="rightClick()"
          :config="stageSize"
          :class="['layer', lantern ? 'lantern' : 'normal']"
          :style="{
            backgroundImage: `url(${aventura.mapas[this.currentMap].url})`,
            width: `${windowWidth}px`,
            height: `${windowHeight}px`,
            '--userX': `${mapPosition[0]}px`,
            '--userY': `${mapPosition[1]}px`,
            '--userVision': `${userVision}vmax`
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
                  : 'rgba(0, 0, 0, 0.99)',
                stroke: 'black',
                strokeWidth: 0
              }"
            />
            <template v-if="currentShape.coors && user === 'Dj'">
              <v-shape
                :config="{
                  sceneFunc: function(context, shape) {
                    getCurrentShape(context, shape, currentShape);
                  },
                  fill: 'rgba(0, 0, 0, 0)',
                  stroke: 'black',
                  strokeWidth: 3
                }"
              />
              <v-circle
                v-for="(point, i) in currentShape.coors"
                :key="parseInt(i) + 10"
                @click="clickPoint"
                @dragstart="handlePointDragStart($event, i)"
                @dragend="handlePointDragEnd($event, i)"
                :config="{
                  draggable: true,
                  x: point[0],
                  y: point[1],
                  radius: 10,
                  fill: 'red'
                }"
              />
            </template>
            <v-image
              v-for="(pj, i) in Object.keys(pjs)"
              :key="currentDjMap ? 100 + i : 300 + i"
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
            >
            </v-image>

            <template v-for="(pj, i) in Object.keys(pjs)">
              <v-image
                v-if="pjsInfo[pj] && pjsInfo[pj].estado.montado"
                :key="400 + i"
                :config="{
                  image: estados['montado'],
                  x:
                    (aventura.currentPercentagePos[pj][0] * windowWidth) / 100 +
                    30,
                  y:
                    (aventura.currentPercentagePos[pj][1] * windowHeight) /
                      100 +
                    28,
                  draggable: false
                }"
              >
              </v-image>
            </template>

            <!-- Pointer pos -->
            <template v-if="showPointer">
              <v-circle
                :config="{
                  draggable: false,
                  x: pointerPos.x,
                  y: pointerPos.y,
                  radius: 20,
                  fill: getFill()
                }"
              />
              <v-text
                v-if="distanceInMts != 0"
                :config="{
                  text: distanceInMts,
                  x: pointerPos.x - 10,
                  y: pointerPos.y - 8,
                  fontSize: 18,
                  fill: 'white'
                }"
              />
            </template>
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
import _ from "lodash";
import VueZoomer from "vue-zoomer";
import VueKonva from "vue-konva";
import panZoom from "vue-panzoom";
import merpSpinner from "~/components/merpSpinner.vue";

export default {
  data() {
    return {
      pjsInfo: "",
      configInfo: "",
      showFooter: false,
      pointerPos: false,
      showPointer: false,
      editMode: false,
      stop: false,
      shapes: {},
      currentShape: false,
      lantern: false,
      userVision: 20,
      invertedVision: true,
      showDjVision: true,
      allPlayers: [],
      showPointTag: false,
      pjsSize: 45,
      distanceInMts: 0,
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
      timer: false,
      mapPosition: [50, 50],
      mapas: null,
      currentMap: "",
      currentDjMap: "",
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
      estados: {},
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
  components: {
    merpSpinner
  },
  methods: {
    getFill() {
      let color = "#212121";
      let mxasa = 0;
      let armaduraName;
      //Si es Dj y no esta seleccionando un punto (sino un PNJ o PJ)
      if (this.user === "Dj" && !this.isAPoint(this.focusOnPlayer)) {
        let pjsAndPnjs = { ...this.aventura.Pnjs, ...this.pjsInfo };
        armaduraName = pjsAndPnjs[this.focusOnPlayer].armadura;
        mxasa =
          pjsAndPnjs[this.focusOnPlayer].mtsxasa ||
          armaduraName[Object.keys(armaduraName)] + 15;
        console.log("mtsXasa", mxasa, "distanceInMts", this.distanceInMts);
        //Si no es un DJ
      }
      if (this.user != "Dj") {
        armaduraName = this.pjsInfo[this.user].armadura;
        mxasa = armaduraName[Object.keys(armaduraName)] + 15;
        console.log("mtsXasa", mxasa, "distanceInMts", this.distanceInMts);
      }
      //Si habilidad mxasa es mayor o igual que la distancia en metros
      if (mxasa >= this.distanceInMts) {
        console.log("verde");
        color = "#2a9d8f";
      }
      if (mxasa < this.distanceInMts) {
        if (mxasa * 2 >= this.distanceInMts) {
          console.log("amarillo");
          color = "#e9c46a";
        }
        if (mxasa * 2 < this.distanceInMts) {
          console.log("rojo");
          color = "#e76f51";
        }
      }
      return color;
    },
    getShape(context, shape, shapes) {
      let openShapes = Object.keys(shapes).filter(shapeName =>
        shapes[shapeName].closed === this.invertedVision ? true : false
      );
      // console.log("open", openShapes);
      context.beginPath();
      //Hago un cuadrado de todo el tamaño solo una vez
      if (!this.invertedVision) {
        context.moveTo(0, 0);
        context.lineTo(this.windowWidth, 0);
        context.lineTo(this.windowWidth, this.windowHeight);
        context.lineTo(0, this.windowHeight);
        context.lineTo(0, 0);
      }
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
    getCurrentShape(context, shape, currentShape) {
      // console.log("currentShape", currentShape.coors);
      currentShape.coors.forEach(function(point, index) {
        // console.log("culete", point[0], point[1], index);
        if (index === 0) {
          context.moveTo(point[0], point[1]);
        } else {
          context.lineTo(point[0], point[1]);
        }
      });
      context.closePath();
      // special Konva.js method
      context.fillStrokeShape(shape);
      listening: false;
    },
    exportShape() {
      // console.log("escribo la base", this.currentShape);
      this.shapes[this.currentShape.name] = this.currentShape;
      firebase
        .database()
        .ref(
          `Aventuras/${this.$store.getters.getAventura}/mapas/${this.currentMap}/formas/`
        )
        .set(this.shapes);
      this.currentShape = false;
      firebase
        .database()
        .ref(`Aventuras/${this.$store.getters.getAventura}/currentShape`)
        .set(this.currentShape);
    },
    createShape(e) {
      if (this.currentShape.name && this.user === "Dj") {
        this.$refs["panZoomItem"].$panZoomInstance.pause();
        setTimeout(() => {
          this.$refs["panZoomItem"].$panZoomInstance.resume();
        }, 1000);
        let stage = this.$refs.stage.getStage();
        let pos = stage.getPointerPosition();
        if (!this.currentShape.coors) {
          this.currentShape.coors = {
            "0": [pos.x, pos.y]
          };
        } else {
          // console.log(
          //   "adjudico",
          //   this.currentShape.coors,
          //   Object.keys(this.currentShape.coors).length
          // );
          let keyName = Object.keys(this.currentShape.coors).length;
          this.currentShape.coors[keyName] = [pos.x, pos.y];
        }
        firebase
          .database()
          .ref(`Aventuras/${this.$store.getters.getAventura}/currentShape`)
          .set(this.currentShape);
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
    clickPoint() {
      this.$refs["panZoomItem"].$panZoomInstance.pause();
      setTimeout(() => {
        this.$refs["panZoomItem"].$panZoomInstance.resume();
      }, 1000);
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
    rightClick() {
      let stage = this.$refs.stage.getStage();
      let pos = stage.getPointerPosition();
      this.pointerPos = pos;
      firebase
        .database()
        .ref(`Aventuras/pointerPos`)
        .set(pos);
      //Si tenemos marcado una distancia ya en el mapa
      if (
        !this.currentDjMap ||
        (this.aventura.mapas[this.currentMap].squaresPerWidth &&
          this.aventura.mapas[this.currentMap].squareWidth)
      ) {
        let user;
        //Si somos Dj le damos bola al usuario que tenemos focalizado, si somos PJ le damos bola a nuestro user
        this.user === "Dj" ? (user = this.focusOnPlayer) : (user = this.user);
        let xPos =
          (this.aventura.currentPercentagePos[user][0] * this.windowWidth) /
          100;
        let yPos =
          (this.aventura.currentPercentagePos[user][1] * this.windowHeight) /
          100;
        let a = pos.x - xPos;
        let b = pos.y - yPos;
        let distance = Math.sqrt(a * a + b * b);
        // console.log("DISTANCIA", distance);
        let squaresPerWidth = this.aventura.mapas[this.currentMap]
          .squaresPerWidth;
        let squareWidth = this.aventura.mapas[this.currentMap].squareWidth;
        this.distanceInMts = parseInt(
          (distance * (squaresPerWidth * squareWidth)) / this.windowWidth
        );
      }
      if (
        !this.aventura.mapas[this.currentMap].squaresPerWidth &&
        !this.aventura.mapas[this.currentMap].squareWidth
      ) {
        this.distanceInMts = 0;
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
    isPj(pj) {
      return Object.keys(this.pjsInfo).some(j => j === pj);
    },
    isPnjVisible(pj) {
      let invisible = false;
      //Si es una criatura y estan montados en ella que no se vea
      if (!this.isPj(pj) && !this.isAPoint(pj)) {
        if (
          this.aventura.Pnjs[pj].owner &&
          this.pjsInfo[this.aventura.Pnjs[pj].owner].estado.montado === pj
        ) {
          invisible = true;
        }
      }
      if (invisible) {
        return false;
      }
      //Si es Dj mostra todo
      if (this.user === "Dj") {
        return true;
      }
      //Si no es Dj y es un punto no lo muestres
      //Si no es Dj y dice que el pnj no es visible no lo muestres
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
      // console.log(i);
      this.isDragging = true;
      this.$refs["panZoomItem"].$panZoomInstance.pause();
    },
    handlePointDragEnd(e, i) {
      // console.log(i);
      this.isDragging = false;
      this.$refs["panZoomItem"].$panZoomInstance.resume();
      let newPosition = [e.target.x(), e.target.y()];
      firebase
        .database()
        .ref(
          `Aventuras/${this.$store.getters.getAventura}/currentShape/coors/${i}`
        )
        .set(newPosition);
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
    pointerPos(newValue, oldValue) {
      // console.log("oldValue", oldValue);
      if (oldValue) {
        if (newValue.x !== oldValue.x || newValue.y !== oldValue.y) {
          if (this.showPointer) {
            clearTimeout(this.timer);
          }
          this.showPointer = true;
          this.timer = setTimeout(() => {
            this.showPointer = false;
          }, 8000);
        }
      }
    },
    currentShape(newValue, oldValue) {
      if (newValue.status) {
        this.exportShape();
      }
    },
    focusOnPlayer() {
      if (this.user === "Dj") {
        // debugger;
        //Si clickeo en un jugador y esta el revealAll: mostrame lo que ve en su habitacion
        if (this.allPlayers.some(name => name === this.focusOnPlayer)) {
          if (this.aventura.mapas[this.currentMap].revealAll) {
            // console.log("esta el reveal");
            this.showDjVision = false;
          }
          //Si clickeo en un jugador y no esta el revealAll: mostrame lo que ve en su habitacion y activa la vision linterna
          if (!this.aventura.mapas[this.currentMap].revealAll) {
            // console.log("no esta el reveal");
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
    // debugger;
    console.log("created!!!!");
    this.isPjLoading = true;
    this.isMapLoading = true;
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
      this.currentDjMap = aventura.currentDjMap;
      //Si existe un mapa en edicion y sos el Dj
      if (aventura.currentDjMap && this.user === "Dj") {
        this.currentMap = aventura.currentDjMap;
        this.editMode = true;
      } else {
        this.currentMap = aventura.currentMap;
        this.editMode = false;
      }
      this.focusOnPlayer = aventura.focusOnPlayer;
      this.currentPlayer = aventura.currentPlayer;
      this.invertedVision = aventura.mapas[this.currentMap].invertedVision;
      this.userVision = aventura.mapas[this.currentMap].pjVisibility;
      this.currentShape = aventura.currentShape;
      //Cargo las formas de la bbdd solo si tiene y si el currentShape esta sacado
      if (aventura.mapas[this.currentMap].formas && !this.currentShape) {
        // console.log(
        //   "traigo desde la bbdd las shapes",
        //   aventura.mapas[this.currentMap].formas
        // );
        this.shapes = aventura.mapas[this.currentMap].formas;
      }
      if (aventura.mapas[this.currentMap].pjsSize) {
        this.pjsSize = aventura.mapas[this.currentMap].pjsSize;
      }
      //CARGO LOS PNJS
      let pnjs = this.aventura.Pnjs;
      let pnjNames = [];
      let pnjUrls = [];
      let points = this.aventura.mapas[this.currentMap].puntos;
      let pointNames = [];
      let pointUrls = [];
      let pjsNames = [];
      let pjsUrls = [];
      if (this.aventura.mapas[this.currentMap].pnjs != undefined) {
        pnjNames = this.aventura.mapas[this.currentMap].pnjs;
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
      if (!this.editMode) {
        let pjsData = [
          {
            name: "Biriuk",
            min:
              "https://firebasestorage.googleapis.com/v0/b/merp-vue.appspot.com/o/PJs%2Fcircle-cropped%20(12).png?alt=media&token=0c94f67c-0966-4eb1-a979-896b0f6b372d"
          },
          {
            name: "Soma",
            min:
              "https://firebasestorage.googleapis.com/v0/b/merp-vue.appspot.com/o/PJs%2Fcircle-cropped%20(9).png?alt=media&token=f0076384-e9a4-4525-b4b1-533452672e3e"
          },
          {
            name: "Baader",
            min:
              "https://firebasestorage.googleapis.com/v0/b/merp-vue.appspot.com/o/PJs%2Fcircle-cropped%20(14).png?alt=media&token=cccd969b-ff28-493b-ba86-267b5ef4a479"
          },
          {
            name: "Lolindir",
            min:
              "https://firebasestorage.googleapis.com/v0/b/merp-vue.appspot.com/o/PJs%2Fcircle-cropped%20(10).png?alt=media&token=0985908b-7317-48a0-bc13-f6860610c16e"
          },
          {
            name: "Icaro",
            min:
              "https://firebasestorage.googleapis.com/v0/b/merp-vue.appspot.com/o/PJs%2Fcircle-cropped%20(11).png?alt=media&token=c3f13cf7-7d34-4ac3-aa22-a0442bdd402c"
          }
        ];
        let sortedItems = _.sortBy(pjsData, ({ name }) =>
          name === this.user ? pjsData.length - 1 : 1
        );
        pjsNames = sortedItems.map(function(item) {
          return item.name;
        });
        pjsUrls = sortedItems.map(function(item) {
          return item.min;
        });
      }
      //CARGO LAS IMAGENES
      let imageLoaded = 0;
      let jugadores = [...pointNames, ...pjsNames, ...pnjNames];
      this.allPlayers = [...pjsNames, ...pnjNames];
      let srcs = [...pointUrls, ...pjsUrls, ...pnjUrls];
      // console.log(pnjNames, pnjUrls)
      this.stageSize.width = this.aventura.mapas[this.currentMap].size[0];
      this.stageSize.height = this.aventura.mapas[this.currentMap].size[1];
      this.windowWidth = this.aventura.mapas[this.currentMap].size[0];
      this.windowHeight = this.aventura.mapas[this.currentMap].size[1];
      //Hago los avatares de estado
      let estados = ["montado"];
      let estadosSrcs = [
        "https://firebasestorage.googleapis.com/v0/b/merp-vue.appspot.com/o/Maps%2Fhorseshoe%20(1).png?alt=media&token=2ecb5570-2077-4ca3-bf0b-16e4058987cd"
      ];
      estados.forEach(function(estado, index) {
        const image = new window.Image();
        image.src = estadosSrcs[index];
        image.id = estado;
        image.ref = estado;
        image.width = this.pjsSize * 0.5;
        image.height = this.pjsSize * 0.5;
        image.onload = () => {
          imageLoaded++;
          this.estados[estado] = image;
        };
      }, this);
      //Hago los avatares de los personajes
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
    let ref2 = firebase.database().ref(`/`);
    ref2.on("value", snapshot => {
      const game = snapshot.val();
      this.pjsInfo = game.pjs;
      this.pointerPos = game.Aventuras.pointerPos;
      this.luz = game.Clima.luz;
      this.showFooter = game.Dj.showFooter;
      let configName = "Config " + this.currentMap;
      this.configInfo =
        game.Aventuras[this.$store.getters.getAventura].mapas[
          this.currentMap
        ].puntos[configName];
    });
    if (this.configInfo.currentSound) {
      firebase
        .database()
        .ref(`/Ambient/currentSound`)
        .set(this.configInfo.currentSound);
    }
    if (this.configInfo.currentImage) {
      firebase
        .database()
        .ref(`/Ambient/currentImage`)
        .set(this.configInfo.currentImage);
    }
    // debugger;
    if (
      this.user != "Dj" &&
      this.aventura &&
      !this.aventura.mapas[this.currentMap].revealAll
    ) {
      let configName = "Config " + this.currentMap;
      this.mapPosition = [
        (this.aventura.currentPercentagePos[configName][0] * this.windowWidth) /
          100,
        (this.aventura.currentPercentagePos[configName][1] *
          this.windowHeight) /
          100
      ];
      this.lantern = true;
    }
    this.isMapLoading = false;
  },
  beforeDestroy() {
    // console.log("me fui");
    $nuxt.$emit("lookPj", this.user);
    firebase
      .database()
      .ref(`/Aventuras/${this.$store.getters.getAventura}/currentShape`)
      .set(false);
    firebase
      .database()
      .ref(`Dj/showFooter`)
      .set(false);
  }
};
</script>
<style>
.height-no-footer {
  height: calc(100vh - 56px);
}
.height-with-footer {
  height: calc(74vh - 56px);
  overflow: hidden !important;
}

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
  background: rgba(0, 0, 120, 0.2) !important;
}
.Noche-oscura .layer {
  filter: brightness(55%) !important;
}
.Atardecer-amanecer canvas {
  background: rgba(245, 55, 55, 0.08) !important;
}
.Atardecer-amanecer .layer {
  filter: brightness(75%) grayscale(20%) !important;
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
    circle var(--userVision) at var(--userX) var(--userY),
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
