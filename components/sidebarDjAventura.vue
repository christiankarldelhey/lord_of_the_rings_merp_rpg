<template>
<!-- HEADER -->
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
    class="sidebar-dj-body"
    v-if="currentElement === 'mapa'">
    <b-card 
    no-body 
    class="mb-0 pnj-card maps-cards">
    <b-card-header header-tag="header" class="p-1" role="tab">
        <b-button block v-b-toggle.accordion-8>{{this.currentMap}}</b-button>
      </b-card-header>
      <b-collapse
        id="accordion-8"
        accordion="my-accordion"
        role="tabpanel"
        
      >
          <b-list-group 
          class="pnj-cards maps-list"
          style="max-height: 240px !important; overflow:scroll;"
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
            class="bck-stone"
            style=" background-size: cover; cursor: pointer;"
            >+  Agregar Mapa</b-list-group-item>
          </b-list-group>
          </b-collapse>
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
    <div class="col-12" v-if="this.mapas[this.currentMap]">
      <div class="row">
      <p v-if="this.mapas[this.currentMap].description" class="px-2 mt-3">Descripción: <br>{{this.mapas[this.currentMap].description}}</p>
      <div class="form-group mt-3 col-12">
        <label for="luz" class="">Luz del mapa</label>
        <select
          v-model="luz"
          name="luz"
          id="luz"
          size="sm"
          class="form-control"
          @change="changeLight($event)"
        >
          <option>Dia-despejado</option>
          <option>Dia-nublado</option>
          <option>Noche-luminosa</option>
          <option>Noche-oscura</option>
          <option>Atardecer-amanecer</option>
        </select>
      </div>
      <div class="form-group col-12">
        <label for="pjsSize" class="">Tamaño Pjs</label>
        <b-input-group>
    <b-form-input type="number" v-model="pjsSize"></b-form-input>
    <b-input-group-append>
      <b-button text="Button" style="border-color:transparent;" @click="changeSize" class="btn-merp ml-0">Aceptar</b-button>
      </b-input-group-append>
    </b-input-group>
      </div>
      <div class="form-group col-12">
        <label for="newShape" class="">Crear habitacion cerrada</label>
        <b-input-group>
        <b-form-input type="text" v-model="newShape"></b-form-input>
        <b-input-group-append>
          <b-button text="Button" style="border-color:transparent;" @click="createNewShape" class="btn-merp ml-0">Dibujar</b-button>
          </b-input-group-append>
        </b-input-group>
        <button class="btn btn-merp mt-2" @click="endDrawing">Terminar dibujo</button>
      </div>
      
      </div>
    </div>


  </div>

  <!-- PUNTO DEL MAPA -->

  <div v-if="currentElement === 'punto'">

  <sidebar-dj-puntos
  :selectCategory = this.selectCategory
  :selectElement = this.selectElement
  :editPoint = this.editPoint
  :puntos = this.puntos
  :currentPoint = this.currentPoint
  :handleModal = this.handleModal
  :mapas = this.mapas
  :currentMap = this.currentMap
  :modePoint = this.modePoint
  :pointCat = this.pointCat
  :aventuraTitle = this.aventura.title
  >

  </sidebar-dj-puntos>

 </div>


  <!-- PNJS -->
  <div 
  v-if="currentElement === 'pnjs'">
    <sidebar-dj-pnj
    :key = this.currentPnj.nombre
    :handleModal = this.handleModal
    :currentMap = this.currentMap
    :currentPnj = this.currentPnj
    :currentPoint = this.currentPoint
    :mapas = this.mapas
    :selectElement = this.selectElement
    :selectCategory = this.selectCategory
    :pnjs = this.pnjs
    :pnjsMapa = this.pnjsMapa
    :editPnj = this.editPnj
    :selectedPnj = this.selectedPnj
    :deletePnj = this.deletePnj
    :hojaPnjCat = this.hojaPnjCat
    >
    </sidebar-dj-pnj>

 </div>
  <!-- PJS -->
<div 
  v-if="currentElement === 'pjs'">
    <sidebar-dj-pj
    :key = this.currentPnj.nombre
    :handleModal = this.handleModal
    :currentMap = this.currentMap
    :currentPnj = this.currentPnj
    :currentPoint = this.currentPoint
    :mapas = this.mapas
    :selectElement = this.selectElement
    :pnjs = this.pnjs
    :pnjsMapa = this.pnjsMapa
    :editPnj = this.editPnj
    :selectedPnj = this.selectedPnj
    :deletePnj = this.deletePnj
    >
    </sidebar-dj-pj>

 </div>

  <!-- AVENTURA -->
 <div 
  v-if="currentElement === 'aventura'">
    <sidebar-dj-acciones
    :key="playerTurn"
    :playerTurn="playerTurn"
    :pjName="currentPj"
    >
    </sidebar-dj-acciones>

 </div>

  </div>
</template>

<script>
import UploadLocation from '~/components/sidebar-upload-location.vue';
import SidebarInventario from '~/components/sidebar-inventario.vue';
import SidebarDjPuntos from '~/components/sidebarDj-puntos.vue';
import SidebarDjPnj from '~/components/sidebarDj-Pnj.vue';
import SidebarDjPj from '~/components/sidebarDj-Pj.vue';
import SidebarDjacciones from '~/components/sidebarDj-acciones.vue';
import * as firebase from 'firebase/app';
import 'firebase/storage';  
import 'firebase/database';

  export default {
    data() {
      return {
        puntos: {},
        aventura: null,
        newShape: "",
        playerTurn: '',
        currentPj: 'Baader',
        currentElement: 'mapa',
        modeMap: 'none',
        modePoint: 'none',
        currentPnj: '',
        currentPoint: '',
        selectedPnj: 'newPnj',
        text: '',
        currentMap: '',
        mapas: {},
        pnjs: {},
        pjs: "",
        pnjsMapa: null,
        hojaPnjCat: 'descripcion',
        pointCat: 'descripcion',
        focusOnPlayer: "",
        luz:"Dia-despejado",
        pjsSize: 45,
      }
    },
    methods: {
      endDrawing(){
        console.log("terminar dibujo drawMode=finished", )
        this.newShape = "";
        firebase.database().ref(`/Aventuras/${this.$store.getters.getAventura}/currentShape`).set('finished');
        console.log("WRITE BBDD")
      },
      createNewShape(){
        console.log("nuevo dibujo drawMode=", this.newShape)
        firebase.database().ref(`/Aventuras/${this.$store.getters.getAventura}/currentShape`).set(this.newShape);
        console.log("WRITE BBDD")
      },
      changeLight(e){
        console.log(e.target.value)
        firebase.database().ref(`/Clima/luz`).set(e.target.value);
      },
      changeSize(){
        firebase.database().ref(`/Aventuras/${this.$store.getters.getAventura}/mapas/${this.currentMap}/pjsSize`).set(this.pjsSize);
      },
      editPoint(mode){
        this.modePoint = mode;
        this.$bvModal.show('sidebar-point')
      },
       handleSelected(e, type) {
        let element;
        element = this.currentElement;
        let elementErase = document.getElementById(element)
        elementErase.classList.remove("active");
        if(type === 'dashboard'){
           this.currentElement = (e.target.id)
         } else {
           this.currentElement = type
         }
        let elementSelected = document.getElementById(this.currentElement)
        elementSelected.classList.add("active");
        },
      changeMap(param){
        if(this.aventura.partida.status === false){
          this.currentMap = param;
        console.log(this.currentMap)
        firebase.database().ref(`/Aventuras/${this.$store.getters.getAventura}/currentMap`).set(param);
        firebase.database().ref(`/Aventuras/${this.$store.getters.getAventura}/currentPlayer`).set('Soma');
        let configName = 'Config ' + param;
        if(this.aventura.currentPercentagePos[configName]){
          let newState = this.aventura.currentPercentagePos;
          let initialPos = newState[configName];
          let pjs = this.pjs;
          pjs.forEach(function(player, index) {
            newState[player] = initialPos;
          });
          firebase.database().ref(`/Aventuras/${this.$store.getters.getAventura}/currentPercentagePos`).set(newState);
        }
        return
        }else{
          alert("No se puede cambiar de mapa en el medio de un asalto!");
          return
        }
      },
      editMap(mode){
        this.modeMap = mode;
        this.$bvModal.show('sidebar-location');
      },
      selectElement(el, data){
        //Este es el boludo
        console.log(el)
        this[data] = el;
      },
      editPnj(pnj){
        this.selectedPnj = pnj;
        this.$bvModal.show('sidebar-pnj');
      },
      deletePnj(pnj){
        this.handleModal('sidebar-pnj', 'hide')
        console.log(pnj)
        delete this.pnjs[pnj];
        firebase.database().ref(`/Aventuras/${this.$store.getters.getAventura}/Pnjs`).set(this.pnjs);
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
        firebase.database().ref(`/Aventuras/${this.$store.getters.getAventura}/currentPercentagePos`).set(pnjPosition1);
        firebase.database().ref(`/Aventuras/${this.$store.getters.getAventura}/currentPosition`).set(pnjPosition2);
        firebase.database().ref(`/Aventuras/${this.$store.getters.getAventura}/mapas/${this.currentMap}/pnjs`).set(pnjInMap);
        console.log(pnjPosition1, pnjPosition2, pnjInMap);
        //Saco el currentPnj de esa criatura
        this.selectElement('', 'currentPnj')
      },
      handleModal(modalId, mode){
        console.log('modal')
        if (mode === 'show') {
          this.$bvModal.show(modalId)
        } else {
          this.$bvModal.hide(modalId)
        }
      },
      selectCategory(e, data){
        console.log("selectCategory", e.currentTarget.id, data)
        this[data] = e.currentTarget.id;
      },
      isPnj(pj) {
      return Object.keys(this.pnjs).some(j => j === pj);
    },
    },
    watch: {
    focusOnPlayer(newValue, oldValue) {
      // debugger
      if(this.isPnj(newValue)){
        this.handleSelected("noEvent", "pnjs")
      this.currentPnj = this.pnjs[newValue];
      return
      }
      if(this.aventura.mapas[this.aventura.currentMap].puntos && Object.keys(this.aventura.mapas[this.aventura.currentMap].puntos).some(j => j === newValue)){
        this.currentPoint = this.aventura.mapas[this.aventura.currentMap].puntos[newValue]
        this.handleSelected("noEvent", "punto")
      return
      }
      else{
        this.handleSelected("noEvent", "pjs")
        return
      }
      
    }},
    created () {
      let ref = firebase.database().ref(`/Aventuras/${this.$store.getters.getAventura}/`);
        ref.on('value', snapshot => {
        const aventura = snapshot.val();
        this.pnjs = aventura.Pnjs;
        this.aventura = aventura;
        this.pnjsMapa = aventura.mapas[aventura.currentMap].pnjs;
        this.mapas = aventura.mapas;
        this.currentMap = aventura.currentMap;
        if (aventura.mapas[aventura.currentMap].pjsSize) {
        this.pjsSize = aventura.mapas[aventura.currentMap].pjsSize;
      }
        this.currentPj = aventura.currentPlayer;
        this.puntos = aventura.mapas[aventura.currentMap].puntos;
        this.playerTurn = aventura.playerTurn
        this.focusOnPlayer = aventura.focusOnPlayer;
        });
        let ref2 = firebase.database().ref(`/Clima/luz/`);
        ref2.on('value', snapshot => {
        const luz = snapshot.val();
        this.luz = luz;
        });
        let ref4 = firebase.database().ref(`/`);
        ref4.on('value', snapshot => {
        const game = snapshot.val();
        this.pjs = Object.keys(game.pjs);
        });
    },
    
    components: {
        UploadLocation,
        SidebarInventario,
        SidebarDjPnj,
        SidebarDjPj,
        SidebarDjacciones
    },
    
  }
</script>

