<template>
  <div 
  class="sidebar-dj" role="tablist">
    <div 
    class="row px-3 row-categorias text-center"
    style="border: 0px;"
    >
      <div class='col-1'></div>
      <div 
      name="mapa" 
      class="col-2 mt-2 celda-categoria mb-2">
        <i 
        @click="handleSelected($event, 'dashboard')"
        id="mapa" 
        class="fa fa-map fa-2x active"></i>
      </div>
      <div 
      name="punto" 
      class="col-2 mt-2 celda-categoria mb-2">
        <i 
        @click="handleSelected($event, 'dashboard')"
        id="punto"  
        class="fa fa-map-marker fa-2x">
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
    v-if="currentElement === 'mapa'">
    <b-card 
    style="background: black;"
    no-body 
    class="mt-2 maps-cards">
          <b-list-group 
          class="maps-list"
          flush>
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

  </div>

  <!-- PUNTO DEL MAPA -->

  <div v-if="currentElement === 'punto'">
  <div class="sidebar-dj-body">
    <b-card no-body class="mb-0 pnj-card">
      <b-card-header header-tag="header" class="p-1" role="tab">
        <b-button block v-b-toggle.accordion-7 >PUNTOS DEL MAPA</b-button>
      </b-card-header>
      <b-collapse 
      visible
      id="accordion-7" 
      accordion="my-accordion" 
      role="tabpanel">
          <b-list-group 
          class="pnj-cards"
          flush>
            <div
            v-for="(punto, i) in this.puntos"
            :key="i"
            @click="selectElement(punto, 'currentPoint')"
            >
            <b-list-group-item
            class='img-pnj'
            v-b-toggle.accordion-7
            v-b-toggle.accordion-8
            >
            <img 
            :src="`${punto.url}`" alt=""
            style="height:45px; width:45px;"
            >
            <span class='pl-2'>
              {{punto.nombre}} ({{punto.type}})
              <span>
              <i 
            aria-hidden="true" 
            class="fa fa-pencil float-right" 
            role="button" 
            tabindex="0"
            style="padding-top: 12px; padding-right: 20px;"
            ></i>
            </span>
            </span>
            
            </b-list-group-item>
            </div>
          </b-list-group>
          <b-list-group flush>
            <b-list-group-item
            style="background-image: url('_nuxt/static/img/stone3-bkg.png'); background-size: cover;  cursor: pointer;"
            @click="editPoint('new')"
            >+  Agregar Punto</b-list-group-item>
            <b-modal 
          size="lg"
          id="sidebar-point" 
          title="Crear Punto en el mapa"
          hide-footer 
          >
            <upload-point
            :handleModal="this.handleModal"
            :currentMap = this.mapas[currentMap].name
            :mapas= this.mapas
            >
            </upload-point>
          </b-modal>
          </b-list-group>
      </b-collapse>
    </b-card>

    <b-card no-body class="mb-0 pnj-card">
      <b-collapse id="accordion-8" accordion="my-accordion" role="tabpanel">
        <b-card-body
        style="height: calc(100vh - 180px); overflow: scroll;"
        >
        <div class="row">
        <div class="col-5 pr-0">
          <img :src="this.currentPoint.url" width="100%" alt="">
          <div class="row row-categorias" style="border: 0px;">
                <!-- <div name="descripcion" class="text-center col-4 mt-2 celda-categoria mb-2">
                  <i 
                  style="font-size: 20px;"
                  id="descripcion" 
                  @click="selectPnjCategory($event)"
                  :class="pointCat === 'descripcion' ? 'active' : ''"
                  class="ra ra-scroll-unfurled "></i>
                </div> -->
                <!-- <div name="habilidades" class="text-center col-4 mt-2 celda-categoria mb-2">
                  <i 
                  style="font-size: 20px;"
                  id="habilidades" 
                  @click="selectPnjCategory($event)"
                  :class="pointCat === 'habilidades' ? 'active' : ''"
                  class="ra ra-sword "></i>
                </div> -->
                <div name="inventario" class="text-center col-4 mt-2 celda-categoria mb-2">
                  <i 
                  style="font-size: 20px;"
                  id="inventario" 
                  @click="selectCategory($event, 'pointCat')"
                  :class="pointCat === 'inventario' ? 'active' : ''"
                  class="fa fa-briefcase"></i>
                </div>
            </div> 
        </div>
        
        <div class="col-7 px-0" style="font-size: 14px;">
          <ul>
            <li> {{this.currentPoint.nombre}} ({{this.currentPoint.type}})</li>
            <li> Otra categoria </li>
            <!-- <li>{{this.currentPnj.habilidades.totalPv}} <span>/{{this.currentPnj.habilidades.totalPv}}</span></li> -->
          </ul>
        </div>
        </div>
        <!-- <div
        v-if="hojaPnjCat === 'descripcion'"
        >
        <p>{{this.currentPnj.description}} </p>
        </div> -->
        <!-- <div
        v-if="hojaPnjCat === 'habilidades'"
        >
        <div class="row rows-tabla">
          <div class="col-9 celda-rows-tabla py-2">
            <p>
              Habilidad
            </p>
          </div>
          <div class="col-3 celda-rows-tabla py-2 total">
            <strong>Total</strong>
            <strong class="float-right"></strong>
          </div>
        </div>
        <div
          v-for="(hab, key, i) in currentPnj.habilidades"
          :key="i"
          class="row rows-tabla"
        >
          <div class="col-9 celda-rows-tabla py-2">
            <p>&nbsp;&nbsp;{{ key }}</p>
          </div>

          <div class="col-3 celda-rows-tabla py-0">
             <p>{{ hab }}</p>
          </div>
        </div>
        </div> -->
        <div
        v-if="pointCat === 'inventario'"
        >
        <sidebar-inventario
        type = 'point'
        :pnj = "currentPnj"
        :key = "currentPoint"
        :point = "currentPoint"
        >
        </sidebar-inventario>
        </div>
        </b-card-body>
      </b-collapse>
      <button @click="subirInv">subir este inventario</button>
    </b-card>
  </div> 

 </div>


  <!-- PNJS -->

  <div 
  v-if="currentElement === 'pnjs'">
  <div class="sidebar-dj-body">
    <b-card no-body class="mb-0 pnj-card">
      <b-card-header header-tag="header" class="p-1" role="tab">
        <b-button block v-b-toggle.accordion-2 >PNJS</b-button>
      </b-card-header>
      <b-collapse 
      visible
      id="accordion-2" 
      accordion="my-accordion" 
      role="tabpanel">
          <b-list-group 
          class="pnj-cards"
          flush>
            <div
            v-for="(pnj, i) in pnjs"
            :key="i"
            @click="selectElement(pnj, 'currentPnj')"
            >
            <b-list-group-item
            class='img-pnj'
            v-b-toggle.accordion-2
            v-b-toggle.accordion-3
            v-if="pnjsMapa != undefined && pnjsMapa.some(r => r === pnj.nombre)"
            >
            <img 
            :src="`${pnj.min}`" alt=""
            style="height:45px; width:45px;"
            >
            <span class='pl-2'>
              {{pnj.nombre}}  
              <span class="detail-pnj">
              ({{pnj.raza}})</span>
              <span>
              <i 
            aria-hidden="true" 
            class="fa fa-pencil float-right" 
            role="button" 
            tabindex="0"
            style="padding-top: 12px; padding-right: 20px;"
            @click="editPnj(pnj.nombre)"
            ></i>
            </span>
            </span>
            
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
    <b-card no-body class="mb-0 pnj-card">
      <b-collapse id="accordion-3" accordion="my-accordion" role="tabpanel">
        <b-card-body
        style="height: calc(100vh - 180px); overflow: scroll;"
        >
        <div class="row">
        <div class="col-5 pr-0">
          <img :src="this.currentPnj.min" width="100%" alt="">
        </div>
        
        <div class="col-7 px-0" style="font-size: 14px;">
          <ul>
            <li> {{this.currentPnj.nombre}} ({{this.currentPnj.oficio}} {{this.currentPnj.raza}})</li>
            <li>{{this.currentPnj.profesion}} nivel {{this.currentPnj.nivel}} </li>
            <!-- <li>{{this.currentPnj.habilidades.totalPv}} <span>/{{this.currentPnj.habilidades.totalPv}}</span></li> -->
          </ul>
        </div>
        </div>
        <div class="row row-categorias" style="border: 0px;">
          <div name="estadoPnj" class="text-center col-3 mt-2 celda-categoria mb-2">
            <i 
            style="font-size: 20px;"
            id="estadoPnj" 
            @click="selectCategory($event, 'hojaPnjCat')"
            :class="hojaPnjCat === 'estadoPnj' ? 'active' : ''"
            class="fa fa-user "></i>
          </div>
          <div name="descripcion" class="text-center col-3 mt-2 celda-categoria mb-2">
            <i 
            style="font-size: 20px;"
            id="descripcion" 
            @click="selectCategory($event, 'hojaPnjCat')"
            :class="hojaPnjCat === 'descripcion' ? 'active' : ''"
            class="ra ra-scroll-unfurled "></i>
          </div>
          <div name="habilidades" class="text-center col-3 mt-2 celda-categoria mb-2">
            <i 
            style="font-size: 20px;"
            id="habilidades" 
            @click="selectCategory($event, 'hojaPnjCat')"
            :class="hojaPnjCat === 'habilidades' ? 'active' : ''"
            class="ra ra-sword "></i>
          </div>
          <div name="inventario" class="text-center col-3 mt-2 celda-categoria mb-2">
            <i 
            style="font-size: 20px;"
            id="inventario" 
            @click="selectCategory($event, 'hojaPnjCat')"
            :class="hojaPnjCat === 'inventario' ? 'active' : ''"
            class="fa fa-briefcase"></i>
          </div>
            </div>
        <div
        v-if="hojaPnjCat === 'descripcion'"
        class="item-description pt-2"
        >
        <p>{{this.currentPnj.description}} </p>
        </div>
        <div
        v-if="hojaPnjCat === 'habilidades'"
        >
        <div class="row rows-tabla">
          <div class="col-9 celda-rows-tabla py-2">
            <p>
              Habilidad
            </p>
          </div>
          <div class="col-3 celda-rows-tabla py-2 total">
            <strong>Total</strong>
            <strong class="float-right"></strong>
          </div>
        </div>
        <div
          v-for="(hab, key, i) in currentPnj.habilidades"
          :key="i"
          class="row rows-tabla"
        >
          <div class="col-9 celda-rows-tabla py-2">
            <p>&nbsp;&nbsp;{{ key }}</p>
          </div>

          <div class="col-3 celda-rows-tabla py-0">
             <p>{{ hab }}</p>
          </div>
        </div>
        </div>
        <div
        v-if="hojaPnjCat === 'inventario'"
        >
        <sidebar-inventario
        type = 'pnj'
        :pnj = "currentPnj"
        :key = "currentPnj"
        :point = "currentPoint"
        >
        </sidebar-inventario>
        </div>
        </b-card-body>
      </b-collapse>
    </b-card>
  </div> 

 </div>
  </div>
</template>

<script>
import UploadLocation from '~/components/sidebar-upload-location.vue';
import UploadPnj from '~/components/sidebar-upload-pnj.vue';
import SidebarInventario from '~/components/sidebar-inventario.vue';
import UploadPoint from '~/components/sidebar-upload-point.vue';
import * as firebase from 'firebase/app';
import 'firebase/storage';  
import 'firebase/database';

  export default {
    data() {
      return {
        puntos: {},
        aventura: null,
        currentPj: '',
        currentElement: 'mapa',
        modeMap: 'none',
        currentPnj: '',
        currentPoint: '',
        selectedPnj: 'newPnj',
        text: '',
        currentMap: '',
        mapas: {},
        pnjs: {},
        pnjsMapa: null,
        hojaPnjCat: 'descripcion',
        pointCat: 'inventario',
      }
    },
    methods: {
      subirInv(){
        firebase.database().ref(`/NanAnduin/mapas/${this.currentMap}/puntos`).set(this.puntos);
      },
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
      selectElement(el, data){
        console.log(el)
        this[data] = el;
      },
      editPoint(mode){
      this.$bvModal.show('sidebar-point')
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
        //Quito las posiciones de los pnjs
        let pnjPosition1 = this.aventura.currentPercentagePos;
        let pnjPosition2 = this.aventura.currentPosition;
        let pnjInMap = this.aventura.mapas[this.currentMap].pnjs;
        delete pnjPosition1[pnj];
        delete pnjPosition2[pnj];
        //y las apariciones en el objeto mapa
        const index = pnjInMap.indexOf(pnj);
        if (index > -1) {
          pnjInMap.splice(index, 1);
        };
        firebase.database().ref(`/NanAnduin/currentPercentagePos`).set(pnjPosition1);
        firebase.database().ref(`/NanAnduin/currentPosition`).set(pnjPosition2);
        firebase.database().ref(`/NanAnduin/mapas/${this.currentMap}/pnjs`).set(pnjInMap);
        console.log(pnjPosition1, pnjPosition2, pnjInMap);
      },
      handleModal(modalId, mode){
        if (mode === 'show') {
          this.$bvModal.show(modalId)
        } else {
          this.$bvModal.hide(modalId)
        }
      },
      selectCategory(e, data){
        console.log(e.currentTarget.id)
        this[data] = e.currentTarget.id;
      }
    },
    created () {
      let ref = firebase.database().ref(`/NanAnduin/`);
        ref.on('value', snapshot => {
        const aventura = snapshot.val();
        this.pnjs = aventura.Pnjs;
        this.aventura = aventura;
        this.pnjsMapa = aventura.mapas[aventura.currentMap].pnjs;
        this.mapas = aventura.mapas;
        this.currentMap = aventura.currentMap;
        this.currentPj = aventura.currentPlayer;
        this.puntos = aventura.mapas[aventura.currentMap].puntos;
        });
    },
    components: {
        UploadLocation,
        UploadPnj,
        SidebarInventario,
        UploadPoint
    },
    
  }
</script>

