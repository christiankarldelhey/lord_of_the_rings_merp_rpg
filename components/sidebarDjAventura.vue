<template>
  <div class="sidebar-dj" role="tablist">
    <div 
    class="row px-3 row-categorias"
    style="border: 0px;"
    >
      <div class='col-1'></div>
      <div 
      name="general" 
      class="col-2 mt-2 celda-categoria mb-2">
        <i 
        @click="handleSelected($event, 'dashboard')"
        id="general" 
        class="fa fa-gear fa-2x active"></i>
      </div>
      <div 
      name="historia" 
      class="col-2 mt-2 celda-categoria mb-2">
        <i 
        @click="handleSelected($event, 'dashboard')"
        id="mapa"  
        class="fa fa-map fa-2x">
        </i>
      </div>
      <div 
      name="pnjs" 
      class="col-2 mt-2 celda-categoria mb-2">
      <i 
        @click="handleSelected($event, 'dashboard')"
        id="pnjs"  
        class="ra  ra-helmet ra-2x"
        ></i>
        
        
      </div>
      <div 
      name="pjs" 
      class="col-2 mt-2 celda-categoria mb-2">
        <i 
        @click="handleSelected($event, 'dashboard')"
        id="pjs"  
        class="fa fa-user-circle fa-2x">
        </i>
      </div>
      <div
      name="aventura" 
      class="col-2 mt-2 celda-categoria mb-2"
      style="border-right: 0px;"
      >
        <i 
        @click="handleSelected($event, 'dashboard')"
        id="aventura"  
        class="ra ra-perspective-dice-one ra-2x">
        </i> 
      </div>
      <div class='col-1'></div>
    </div>

<!-- GENERAL MAPAS-->
    <div 
    style="padding-right:30px; padding-left:30px;"
    v-if="currentElement === 'general'">
    <b-card no-body class="mt-2 maps-cards">
          <b-list-group flush>
            <b-list-group-item
            @click="changeMap(location.name)"
            v-for="(location, i) in mapas"
            :id="location.name"
            :key="i"
            :style="{ backgroundImage: `url(${location.url})` }"
            :class="currentMap === location.name ? 'active' : ''"
            style="background-size: cover; cursor: pointer; "
            > 
            <span 
            <i 
            aria-hidden="true" 
            class="fa fa-pencil float-right" 
            role="button" 
            tabindex="0"
            @click="editMap('edit')"
            ></i>
            {{location.name}}</span>
            </b-list-group-item>
          </b-list-group>
          <b-list-group flush>
            <b-list-group-item
            @click="editMap('new')"
            style="background-image: url('_nuxt/static/img/stone3-bkg.png'); background-size: cover; cursor: pointer;"
            >+  Agregar Mapa</b-list-group-item>
          </b-list-group>
          <b-modal 
          id="sidebar-location" 
          title="Crear Mapa de juego"
          hide-footer 
          >
            <upload-location
            :mapas= this.mapas
            :mapInfo = this.mapas[currentMap]
            :handleModal="this.handleModal"
            :modeMap="modeMap"
            >
            </upload-location>
          </b-modal>
    </b-card>

    

    <b-card no-body class="mb-0">
      <b-card-header header-tag="header" class="p-1" role="tab">
        <b-button block v-b-toggle.accordion-3 >LUGARES DEL MAPA</b-button>
      </b-card-header>
      <b-collapse id="accordion-3" accordion="my-accordion" role="tabpanel">
        <b-card-body>
          <b-card-text>{{ text }}</b-card-text>
        </b-card-body>
      </b-collapse>
    </b-card>
  </div>

  <!-- MAPA -->

  <div v-if="currentElement === 'mapa'">
    <div class="sidebar-dj-body">
    <div class="row rows-tabla">
      <div class="col-12 celda-rows-tabla py-2">
        <p> {{this.mapas[this.currentMap].name}} ({{this.mapas[this.currentMap].type}})
          <i aria-hidden="true" class="fa fa-pencil float-right" role="button" tabindex="0"></i>
        </p>
      </div>
    </div>
    <div class="row rows-tabla">
      <div class="col-12 celda-rows-tabla aventura-description py-2">
        <p class="aventura-text"> {{this.mapas[this.currentMap].description}}
          <i aria-hidden="true" class="fa fa-pencil float-right" role="button" tabindex="0"></i>
        </p>
      </div>
    </div>
    </div>
  </div>

  <!-- PNJS -->

  <div 
  v-if="currentElement === 'pnjs'">
  <div class="sidebar-dj-body">
          <b-card no-body class="mb-0">
      <b-collapse 
      visible
      id="accordion-2" 
      accordion="my-accordion" 
      role="tabpanel">
          <b-list-group flush>
            <div
            v-for="(pnj, i) in pnjs"
            :key="i"
            >
            <b-list-group-item
            class='img-pnj'
            @click="editPnj(pnj.nombre)"
            v-if="pnjsMapa != undefined && pnjsMapa.some(r => r === pnj.nombre)"
            >
            <img 
            :src="`${pnj.min}`" alt=""
            style="height:45px; width:45px;"
            >
            <span class='pl-2'>{{pnj.nombre}}  <span class="detail-pnj">({{pnj.raza}})</span></span>
            </b-list-group-item>
            </div>
          </b-list-group>
          <b-list-group flush>
            <b-list-group-item
            @click="editPnj('newPnj')"
            style="background-image: url('_nuxt/static/img/stone3-bkg.png'); background-size: cover;  cursor: pointer;"
            >+  Agregar PNJ</b-list-group-item>
          </b-list-group>
          <b-modal 
          size="lg"
          id="sidebar-pnj" 
          title="Crear Personaje no jugador"
          hide-footer 
          >
            <upload-pnj
            :selectedPnj="selectedPnj"
            :handleModal="this.handleModal"
            :deletePnj="this.deletePnj"
            :currentMap = this.mapas[currentMap].name
            :mapas= this.mapas
            >
            </upload-pnj>
          </b-modal>
      </b-collapse>
    </b-card>
  </div> 

 </div>
<!-- <button @click="upload">up</button> -->
  </div>
</template>

<script>
import UploadLocation from '~/components/sidebar-upload-location.vue';
import UploadPnj from '~/components/sidebar-upload-pnj.vue';
import * as firebase from 'firebase/app';
import 'firebase/storage';  
import 'firebase/database';

  export default {
    data() {
      return {
        currentPj: '',
        currentElement: 'general',
        modeMap: 'none',
        selectedPnj: 'newPnj',
        text: '',
        currentMap: '',
        mapas: {},
        pnjs: {},
        pnjsMapa: null,
      }
    },
    methods: {
       handleSelected(e, type) {
        let element;
        element = this.currentElement;
        let elementErase = document.getElementById(element)
        elementErase.classList.remove("active");
        this.currentElement = (e.target.id)
        let elementSelected = document.getElementById(e.target.id)
        elementSelected.classList.add("active");
        },
      changeMap(param){
        this.currentMap = param;
        console.log(this.currentMap)
        firebase.database().ref(`/NanAnduin/currentMap`).set(param);
      },
      upload() {
        firebase.database().ref(`/NanAnduin/mapas`).set(this.mapas);
        firebase.database().ref(`/NanAnduin/currentMap`).set(this.currentMap);
      },
      editPnj(pnj){
        this.selectedPnj = pnj;
        this.$bvModal.show('sidebar-pnj')
      },
      editMap(mode){
        this.modeMap = mode;
        this.$bvModal.show('sidebar-location');
      },
      deletePnj(pnj){
        this.handleModal('sidebar-pnj', 'hide')
        console.log(pnj)
        delete this.pnjs[pnj];
        firebase.database().ref(`/NanAnduin/Pnjs`).set(this.pnjs);
      },
      handleModal(modalId, mode){
        if (mode === 'show') {
          this.$bvModal.show(modalId)
        } else {
          this.$bvModal.hide(modalId)
        }
      }
    },
    created () {
      let ref = firebase.database().ref(`/NanAnduin/`);
        ref.on('value', snapshot => {
        const aventura = snapshot.val();
        this.pnjs = aventura.Pnjs;
        
        this.pnjsMapa = aventura.mapas[aventura.currentMap].pnjs;
        this.mapas = aventura.mapas;
        this.currentMap = aventura.currentMap;
        this.currentPj = aventura.currentPlayer;
        });
    },
    computed: {
      fas () {
         return fas
      },
      faGithub () {
         return faGithub
      }
    },
    components: {
        UploadLocation,
        UploadPnj
    },
    
  }
</script>

