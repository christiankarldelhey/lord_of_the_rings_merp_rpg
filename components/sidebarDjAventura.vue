<template>
  <div class="sidebar-dj" role="tablist">
    <b-card no-body class="mb-1">
      <b-card-header header-tag="header" class="p-1" role="tab">
        <b-button block v-b-toggle.accordion-1 >MAPAS</b-button>
      </b-card-header>
      <b-collapse id="accordion-1" accordion="my-accordion" role="tabpanel">
          <b-list-group flush>
            <b-list-group-item
            v-for="(location, i) in mapas"
            :key="i"
            :style="{ backgroundImage: `url(${location.url})` }"
            style="background-size: cover; cursor: pointer;"
            @click="changeMap(location.name)"
            >{{location.name}}</b-list-group-item>
          </b-list-group>
          <b-list-group flush>
            <b-list-group-item
            v-b-modal.sidebar-location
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
            >
            </upload-location>
          </b-modal>
      </b-collapse>
    </b-card>

    <b-card no-body class="mb-1">
      <b-card-header header-tag="header" class="p-1" role="tab">
        <b-button block v-b-toggle.accordion-2 >PNJS</b-button>
      </b-card-header>
      <b-collapse id="accordion-2" accordion="my-accordion" role="tabpanel">
          <b-list-group flush>
            <b-list-group-item
            class='img-pnj'
            v-for="(pnj, i) in pnjs"
            :key="i"
            @click="editPnj(pnj.nombre)"
            >
            <!-- <div 
            :style="{ backgroundImage: `url(${pnj.url})`}" 
            style="height:47px; width:47px;" ></div> -->
            <img 
            :src="`${pnj.url}`" alt=""
            style="height:45px; width:45px;"
            >
            <span class='pl-2'>{{pnj.nombre}}  <span class="detail-pnj">({{pnj.raza}})</span></span>
            </b-list-group-item>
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
            >
            </upload-pnj>
          </b-modal>
      </b-collapse>
    </b-card>

    <b-card no-body class="mb-1">
      <b-card-header header-tag="header" class="p-1" role="tab">
        <b-button block v-b-toggle.accordion-3 >OBJETOS</b-button>
      </b-card-header>
      <b-collapse id="accordion-3" accordion="my-accordion" role="tabpanel">
        <b-card-body>
          <b-card-text>{{ text }}</b-card-text>
        </b-card-body>
      </b-collapse>
    </b-card>
    <button @click="upload">up</button>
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
        selectedPnj: 'newPnj',
        text: '',
        currentMap: 'posada',
        mapas: {},
        pnjs: {}
      }
    },
    methods: {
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
        this.mapas = aventura.mapas;
        });
    },
    components: {
        UploadLocation,
        UploadPnj
    },
    
  }
</script>

