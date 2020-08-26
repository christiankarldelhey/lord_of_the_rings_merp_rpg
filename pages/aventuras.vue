<template>
    <div
    v-if="image !== null" 
    class="aventuras">
        <div class="background-stone" style="height:100vh">
          <!-- <v-zoomer 
          style="width: 98%; height: 100vh; border: solid 0px silver;"> -->
            <!-- <div 
            style="object-fit: contain; width: 100%; height: 100%;"
            class='img-bck'>
              <div class="circle"></div>
            </div> -->
            <!-- <img
              src="@/static/img/ciudad.jpg"
              style="object-fit: contain; width: 100%; height: 100%;"
            >
          </v-zoomer> -->
          <v-zoomer 
          :limitTranslation="false"
          style="width: 100%; height: 100%; border: solid 0px silver;">
          <v-stage 
          ref="stage" 
          :config="stageSize"
          style="object-fit: contain; width: 100%; height: 100%;"
          >
            <v-layer ref="layer">
              <v-image 
              v-for="(pj, i) in pjs"
              :key="i"
              @dragstart="handleDragStart"
              @dragend="handleDragEnd"
              :config="{
              image: pjs[pj],
              x: 500 + (i * 100),
              y: 400,
              draggable: true,
              }"/>
            </v-layer>
          </v-stage>
          </v-zoomer>
          
        </div>
    <!-- <div class="footer-wrapper">
        <footer class="footer-map">  
          <p 
          v-for="(pj, i) in pjs"
          :key="i">
          {{ pj }}
          </p>
        </footer>
    </div> -->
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
      Lolindir: null,
      Baader: null,
      Icaro: null,
      },
      isDragging: false,
      pjs: ['Biriuk', 'Soma', 'Baader', 'Lolindir', 'Icaro'],
    };
  },
  methods: {
    handleDragStart(e) {
      this.isDragging = true;
      console.log(e.target.attrs.image.id);
    },
    handleDragEnd(e) {
      this.isDragging = false;
      console.log(e.target.x(), e.target.y());
    }
  },
   created () {
    let jugadores = ['Biriuk', 'Soma', 'Baader', 'Lolindir', 'Icaro'];
    jugadores.forEach(function (player, index) {
    const pj =  new window.Image();
    pj.src = '_nuxt/static/img/' + player + '-min.png';
    pj.id = player;
    pj.width = 75;
    pj.height = 75;
    console.log(pj)
    // console.log(this.Biriuk)
    // if (pj.height = 100) {
    this.pjs[player] = pj;
    console.log(this.pjs[player])
    // }
    }, this);
    
  },
  mounted(){
  },

  
}
</script>

<style>
.konvajs-content {
  background-image: url("../static/img/posada.jpg")!important;
  background-size: contain!important;
  background-repeat: no-repeat!important;
  background-position: center;
  width: 100%!important; 
  height: 100%!important; 
}
canvas {
  cursor: pointer;
  
}

</style>