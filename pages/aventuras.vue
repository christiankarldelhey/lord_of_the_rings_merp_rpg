<template>
    <div class="aventuras">
    <!-- <div v-if="isLoading === true">
      <p>Cargando...</p>
    </div> -->
    <div 
       
        class="background-stone" 
        style="height:100vh">
          <v-zoomer 
          :limitTranslation="false"
          style="width: 100%; height: 100%; border: solid 0px silver;">
          <v-stage 
          ref="stage" 
          :config="stageSize"
          style="object-fit: contain; width: 100%; height: 100%;"
          >
            <v-layer ref="layer">
              <v-image :config="{
                image: image,
                draggable: true
              }"/>
              <!-- <v-image 
              v-for="(pj, i) in Object.keys(pjs)"
              :key="i"
              @click="clickPj"
              @dragstart="handleDragStart"
              @dragend="handleDragEnd"
              :config="{
              image: pjs[pj],
              x: 500 + (i * 100),
              y: 400,
              draggable: true,
              }"/> -->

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
      image: null,
      isLoading: true,
      user: '',
      currentPlayer: '',
      stageSize: {
      width: width,
      height: height,
      },
      pngs: {
        Jarmar: null,
        Julie: null
      },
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
    clickPj(e){
    console.log(e.target.attrs.image.id);
    this.currentPlayer = e.target.attrs.image.id;
    firebase.database().ref(`/NanAnduin/currentPlayer`).set(e.target.attrs.image.id);
    },
    handleDragStart(e) {
      this.isDragging = true;
      this.currentPlayer = e.target.attrs.image.id;
      firebase.database().ref(`/NanAnduin/currentPlayer`).set(e.target.attrs.image.id);
    },
    handleDragEnd(e) {
      this.isDragging = false;
      console.log(e.target.x(), e.target.y());
    }
  },
    created () {
    const image = new window.Image();
    image.src = "https://konvajs.org/assets/yoda.jpg";
    image.onload = () => {
      // set image only when it is loaded
      this.image = image;
    };
    // this.user = this.$store.getters.getPj;
    // let imageLoaded = 0;
    // let jugadores = ['Biriuk', 'Soma', 'Baader', 'Lolindir', 'Icaro'];
    // jugadores.forEach(function (player, index) {
    // const pj =  new window.Image();
    // pj.src = '_nuxt/static/img/' + player + '-min.png';
    // pj.id = player;
    // pj.width = 100;
    // pj.height = 100;
    // setTimeout(
    // pj.onload = () => {
    //     imageLoaded++;
    //     if (imageLoaded === jugadores.length) {
    //       console.log("Done !");
    //       this.isLoading = false;
    // }
    // this.pjs[player] =  pj;
    // console.log(this.pjs[player])
    // }, 8000);
    // }, this);
    
    }
}
</script>

<style>


</style>