<template>
    <div 
    v-if="aventura !== null"
    class="aventuras">
    <div 
        v-if="isLoading === true"
        class="background-stone" 
        style="height:100vh">
      <p>Cargando...</p>
    </div>
    <div 
        v-if="isLoading === false && aventura !== null"
        class="background-stone" 
        style="height:100vh">
          <v-zoomer 
          :limitTranslation="false"
          style="width: 100%; height: 100%; border: solid 0px silver;">
          <v-stage 
          ref="stage" 
          :config="stageSize"
          class="layer"
          :style="{ backgroundImage: `url(${aventura.mapas[aventura.currentMap].url})` }"
          >
            <v-layer ref="layer">
              <v-image 
              v-for="(pj, i) in Object.keys(pjs)"
              :key="i"
              @click="clickPj"
              @dragstart="handleDragStart"
              @dragend="handleDragEnd"
              :config="{
              image: pjs[pj],
              x: (aventura.currentPercentagePos[pj][0]*windowWidth)/100,
              y: (aventura.currentPercentagePos[pj][1]*windowHeight)/100,
              draggable: true,
              }"/>
            </v-layer>
          </v-stage>
          </v-zoomer>
        </div>
    </div>
</template>

<script>
import * as firebase from 'firebase/app';
import 'firebase/storage';  
import 'firebase/database';
import VueZoomer from 'vue-zoomer';
import VueKonva from 'vue-konva';

const width = window.innerWidth;
const height = window.innerHeight;

export default {
  layout:'dashboard',
  data() {
      return {
      mapas: null,
      currentMap: 'posada',
      percentagePos: null,
      windowWidth: width,
      windowHeight: height,
      aventura: null,
      isLoading: true,
      user: '',
      currentPlayer: '',
      stageSize: {
      width: width,
      height: height,
      },
      pngs: {},
      pjs: {
      Biriuk: null,
      Soma: null,
      Baader: null,
      Lolindir: null,
      Icaro: null,
      },
      isDragging: false,
    };
  },
  methods: {
    //Recibe el width y height cuando cambias el tamaño y lleva al data
    onResize() {
      this.windowHeight = window.innerHeight
      this.windowWidth = window.innerWidth
    },
    //Reconoce el click en los PJ y lo pasa a firebase
    clickPj(e){
    this.currentPlayer = e.target.attrs.image.id;
    firebase.database().ref(`/NanAnduin/currentPlayer`).set(e.target.attrs.image.id);
    },
    //Cuando comienza el drag reconoce el PJ y lo lleva a firebase
    handleDragStart(e) {
      this.isDragging = true;
      this.currentPlayer = e.target.attrs.image.id;
      firebase.database().ref(`/NanAnduin/currentPlayer`).set(e.target.attrs.image.id);
    },
    //Al final del drag sube la posicion fisica al firebase
    handleDragEnd(e) {
      this.isDragging = false;
      let position = [e.target.x(), e.target.y()]
      firebase.database().ref(`/NanAnduin/currentPosition/${this.currentPlayer}`).set(position);
      this.getPercentage(position)
    },
    //Calculo el tamaño en porcentaje y lo mando a firebase
    getPercentage(position){
      let porcentajeWidth = (position[0]*100) / innerWidth;
      let porcentajeHeight = (position[1]*100) / innerHeight;
      this.percentagePos = [porcentajeWidth, porcentajeHeight]
      firebase.database().ref(`/NanAnduin/currentPercentagePos/${this.currentPlayer}`).set([porcentajeWidth, porcentajeHeight]);
    }
  },
  watch: {
    windowHeight(newHeight, oldHeight) {
     this.stageSize.height = newHeight;
    },
    windowWidth(newWidth, oldWidth) {
     this.stageSize.width = newWidth;
    }
  },
    created () {
    this.user = this.$store.getters.getPj;
    //CARGO LAS IMAGENES
    let imageLoaded = 0;
    let jugadores = ['Biriuk', 'Soma', 'Baader', 'Lolindir', 'Icaro'];
    let srcs = ['https://i.ibb.co/Pw6P67r/Biriuk-min.png', 'https://i.ibb.co/4SqxnjK/Soma-min.png', 'https://i.ibb.co/7xhjGG6/Baader-min.png', 'https://i.ibb.co/Gx9Xdsv/Lolindir-min.png', 'https://i.ibb.co/86SHzPR/Icaro-min.png']
    jugadores.forEach(function (player, index) {
    const image =  new window.Image();
    image.src = srcs[index];
    image.id = player;
    image.width = 100;
    image.height = 100;
    image.onload = () => {
        imageLoaded++;
        if (imageLoaded === jugadores.length) {
          console.log("Done !");
          this.isLoading = false;
    }
    this.pjs[player] =  image;
    }
    }, this);
    //CARGO LAS POSICIONES EN PORCENTAJE
    let ref = firebase.database().ref(`/NanAnduin/`);
        ref.on('value', snapshot => {
        const aventura = snapshot.val();
        this.aventura = aventura;
        })
  },
  //DETECTO EL CAMBIO DE TAMAÑO
  mounted () {
    window.addEventListener('resize', this.onResize);
  },
  beforeDestroy() { 
    window.removeEventListener('resize', this.onResize); 
    console.log('me fui')
  },
}
</script>
<style>
  .layer {
    /* background-image: url("https://firebasestorage.googleapis.com/v0/b/merp-vue.appspot.com/o/PJs%2Fposada.jpg?alt=media&token=55b4fc43-b0a0-40f4-b1ec-2e750c4536ed")!important; */
    background-size: contain!important;
    background-repeat: no-repeat!important;
    background-position: center;
    width: 100%!important; 
    height: 100%!important; 
    /* ATARDECER */
    filter: brightness(80%)!important;
    /* NOCHE */
    /* filter: brightness(55%)!important; */
    }
  canvas {
    /* ATARDECER */
    background: rgba(245, 55, 55, 0.07)!important;
    /* NOCHE */
    /* background: rgba(0, 0, 120, 0.317)!important; */
  }

</style>
