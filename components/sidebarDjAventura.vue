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
      v-if="!this.currentDjMap"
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
        accordion="accordion-8"
        role="tabpanel"
      >
          <b-list-group 
          class="pnj-cards maps-list"
          flush>
            <b-list-group-item
            @click="openDecisionModal(location.name)"
            v-b-toggle.accordion-8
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
            :changeMap = this.changeMap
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
        <div v-if="currentDjMap" class="mt-3 col-12">
          <button @click="changeMap(true, false)" class="ml-0 btn btn-merp">Entrar al mapa con los jugadores</button>
        </div>
        
      <!-- <p v-if="this.mapas[this.currentMap].description" class="px-2 mt-3">Descripción: <br>{{this.mapas[this.currentMap].description}}</p> -->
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
      <div class="form-group col-6">
        <label for="pjsSize" class="">Tamaño Pjs</label>
        <b-input-group>
    <b-form-input type="number" v-model="pjsSize"></b-form-input>
    <b-input-group-append>
      <b-button text="Button" style="border-color:transparent;" @click="changeSize" class="btn-merp ml-0">Aceptar</b-button>
      </b-input-group-append>
    </b-input-group>
      </div>
      <div class="form-group col-6">
        <label for="pjsSize">Visibilidad en mapa</label>
        <input
          @change="handleInput($event)"
          :value="pjVisibility"
          id="pjVisibility"
          type="number"
          class="form-control"
        />
      </div>
      <div class="form-group col-6">
        <label for="pjsSize">Medida de un cuadrado</label>
        <input
          @change="handleInput($event)"
          :value="squareWidth"
          id="squareWidth"
          placeholder="En metros"
          type="number"
          class="form-control"
        />
      </div>
      <div class="form-group col-6">
        <label for="asd">Cuadros por ancho</label>
        <input
          @change="handleInput($event)"
          :value="squaresPerWidth"
          id="squaresPerWidth"
          placeholder="En cantidad"
          type="number"
          class="form-control"
        />
      </div>
      <div class="form-group col-6 mt-2">
        <label>Habilitar vista <span v-if="invertedVision">interior</span> <span v-else>exterior</span> </label>
        <b-form-checkbox
          @change="toggleView"
          name="check-button"
          :value="invertedVision"
          switch
        >
        </b-form-checkbox>
      </div>
      <div class="form-group col-6 mt-2">
        <label> <span v-if="revealAll">Revelar todo</span> <span v-else>Niebla de guerra</span> </label>
        <b-form-checkbox
          @change="toggleReveal"
          name="check-button"
          :value="revealAll"
          switch
        >
        </b-form-checkbox>
      </div>
      <div class="form-group mt-3 col-12">
        <label class="">Editar o crear nueva habitacion</label>
        <select
          name="forma"
          id="forma"
          size="sm"
          class="form-control"
          @change="handleSelectHab($event)"
        >
          <option>Ninguna</option>
          <template v-if="formas">
            <option v-for="(hab, i) in Object.keys(formas)" :key="i">{{hab}}</option>
          </template>
          <option>Nueva habitacion</option>
        </select>
      </div>
      <template v-if="currentShape" >
        <div class="form-group col-12">
        <label for="newShape" class="">Nombre de habitacion</label>
        <b-input-group>
        <b-form-input type="text" v-model="newShape"></b-form-input>
        <b-input-group-append>
          <b-button :disabled="newShape === ''" text="Button" style="border-color:transparent;" @click="createNewShape" class="btn-merp ml-0">Dibujar</b-button>
          </b-input-group-append>
        </b-input-group>
      </div>
      <div class="form-group col-12 mt-2">
        <label>Apreta para <span v-if="currentShape.closed">abrir</span><span v-else>cerrar</span> habitacion a los jugadores</label>
        <b-form-checkbox
          @change="toggleDoor"
          name="check-button"
          :value="currentShape.closed"
          switch
        >
        </b-form-checkbox>
      </div>
      <div class="col-12">
        <button :disabled="!currentShape.coors" class="ml-0 btn btn-merp mt-2" @click="endDrawing">Terminar</button>
        <button class="ml-0 btn btn-merp mt-2" @click="cancelDrawing">Cancelar</button>
        <button :disabled="!currentShape.coors" class="ml-0 btn btn-merp-alert mt-2" @click="deleteDrawing">Borrar Dibujo</button>
      </div>
      </template>
      
      
      </div>
    </div>


  </div>

  <!-- PUNTO DEL MAPA -->

  <div v-if="currentElement === 'punto'">

  <sidebar-dj-puntos
  :key = this.currentPoint.nombre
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
    :playerTurn="playerTurn"
    :pjName="currentPj"
    :passIndexToFather = "passIndexToFather"
    :indexToSon = "indexToSon"
    >
    </sidebar-dj-acciones>

 </div>
  <b-modal 
    id="decision" 
    class="background-stone"
    :title="newMap"
    hide-footer
    >
    <div>
      <div class="modal-body">
        <h5>Queres entrar a {{this.newMap}} sin los jugadores o con los jugadores?</h5>
        <p>Si entras sin los jugadores podes editar el mapa antes de jugar con ellos</p>
      <footer id="my-modal___BV_modal_footer_" class="modal-footer">
        <button
          type="button"
          class="btn btn-secondary"
          @click="changeMap(false, false)"
        >
          Entrar sin Pjs
        </button>
        <button @click="changeMap(true, false)" type="button" class="btn btn-secondary">
          Entrar con Pjs
        </button>
      </footer>
  </div>
    </div>
  </b-modal>

  </div>
</template>

<script>
import UploadLocation from '~/components/sidebar-upload-location.vue';
import SidebarInventario from '~/components/sidebar-inventario.vue';
import SidebarDjPuntos from '~/components/sidebarDj-puntos.vue';
import SidebarDjPnj from '~/components/sidebarDj-Pnj.vue';
import SidebarDjPj from '~/components/sidebarDj-Pj.vue';
import SidebarDjacciones from '~/components/sidebarDj-acciones.vue';
import _ from 'lodash';
import * as firebase from 'firebase/app';
import 'firebase/storage';  
import 'firebase/database';

  export default {
    data() {
      return {
        indexToSon: 0,
        newMap: "",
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
        currentDjMap: false,
        mapas: {},
        pnjs: {},
        pjs: "",
        pnjsMapa: null,
        hojaPnjCat: 'descripcion',
        pointCat: 'descripcion',
        focusOnPlayer: "",
        luz:"Dia-despejado",
        pjsSize: 45,
        currentShape: false,
        invertedVision: false,
        revealAll: null,
        formas: false,
        squaresPerWidth: 0,
        squareWidth: 0,
        pjVisibility: 0
      }
    },
    // computed: {
      // reRenderSidebarPuntos() {
      //   return this.currentPoint.inventario.length || -1; 
      // }
    // },
    methods: {
      passIndexToFather(index){
        // console.log("elindex", index)
        this.indexToSon = index;
      },
      handleInput(e){
        console.log(e.target.id, e.target.value)
        let res = parseFloat(e.target.value)
        this[e.target.id] = res;
        firebase.database().ref(`/Aventuras/${this.$store.getters.getAventura}/mapas/${this.currentMap}/${e.target.id}`).set(res);
      },
      handleSelectHab(e){
        let value = e.target.value;
        if(value === 'Nueva habitacion'){
          this.newShape = "";
          this.createNewShape();
          return
        }
        if(value === "Ninguna"){
          this.newShape = "";
          this.cancelDrawing();
          return
        }else{
          console.log("entraste?", value)
          this.newShape = value;
          this.currentShape = this.formas[value];
          this.currentShape.status = false;
          firebase.database().ref(`/Aventuras/${this.$store.getters.getAventura}/currentShape/`).set(this.currentShape);
          return
        }
      },
      toggleDoor(){
        // debugger
        let newBool = !this.currentShape.closed;
        this.currentShape.closed = newBool;
        firebase.database().ref(`/Aventuras/${this.$store.getters.getAventura}/currentShape/closed`).set(newBool);
      },
      toggleReveal(){
        this.revealAll = !this.revealAll;
        firebase.database().ref(`/Aventuras/${this.$store.getters.getAventura}/mapas/${this.currentMap}/revealAll`).set(this.revealAll);
      },
      toggleView(){
        this.invertedVision = !this.invertedVision;
        firebase.database().ref(`/Aventuras/${this.$store.getters.getAventura}/mapas/${this.currentMap}/invertedVision`).set(this.invertedVision);
      },
      endDrawing(){
        console.log("terminar dibujo drawMode=finished", )
        this.newShape = "";
        firebase.database().ref(`/Aventuras/${this.$store.getters.getAventura}/currentShape/status`).set('finished');
      },
      cancelDrawing(){
        firebase.database().ref(`/Aventuras/${this.$store.getters.getAventura}/currentShape`).set(false);
      },
      deleteDrawing(){
        if(window.confirm("¿Estas seguro que querés eliminar " + this.newShape + " ?")){
          if(this.formas[this.newShape]){
          let newFormas = this.formas;
          delete newFormas[this.newShape];
          this.formas = newFormas;
          this.newShape = "";
          firebase.database().ref(`/Aventuras/${this.$store.getters.getAventura}/mapas/${this.currentMap}/formas`).set(newFormas);
        }
        this.cancelDrawing();
        }
      },
      createNewShape(){
        console.log("createNewShape")
        let shapeObj= {
            name: this.newShape,
            closed: false
          }
        firebase.database().ref(`/Aventuras/${this.$store.getters.getAventura}/currentShape`).set(shapeObj);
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
      openDecisionModal(newMap){
        if(newMap != this.currentMap){
          this.newMap = newMap;
          this.$bvModal.show('decision');
        }
      },
      changeMap(withPjs, prop){
        if(prop){
          this.newMap = 'Jugar sin mapa'
        };
        //Cierro el modal de eleccion
        this.$bvModal.hide('decision');
        //Me fijo si hay una partida iniciada, si es asi no dejo pasar
        this.newMap === '' ? this.newMap = this.currentDjMap : this.newMap = this.newMap;
        if(this.aventura.partida.status === false){
        let configName = 'Config ' + this.newMap;
        //Seteo todos para que apunten a la config que se que todos los mapas la tienen
        firebase
          .database()
          .ref(`/Aventuras/${this.$store.getters.getAventura}/focusOnPlayer`)
          .set(configName);
        firebase
          .database()
          .ref(`/Aventuras/${this.$store.getters.getAventura}/currentPlayer`)
          .set(configName);
        //Si es con jugadores
        if(withPjs){
          debugger
          //Borro a familiares del mapa viejo si los hay
          let pnjsMapa = this.pnjsMapa;
          let pnjs = this.pnjs;
          let familiars = [];
          pnjsMapa.forEach(pnj => {
            if(pnjs[pnj].owner && pnjs[pnj].estado.inactivo !== true){
              familiars = [...familiars, pnj]
            }
          });
          let filtered = pnjsMapa.filter( el => !familiars.includes( el ) );
          firebase
            .database()
            .ref(
              `/Aventuras/${this.$store.getters.getAventura}/mapas/${this.currentMap}/pnjs`
            )
            .set(filtered);
          //Subo las imagenes y los sonidos del nuevo mapa
          let configName = "Config " + this.newMap;
          let configInfo =
            this.aventura.mapas[
              this.newMap
            ].puntos[configName];
          if (configInfo.currentSound) {
            firebase
              .database()
              .ref(`/Ambient/currentSound`)
              .set(configInfo.currentSound);
          }
          if (configInfo.currentImage) {
            firebase
              .database()
              .ref(`/Ambient/currentImage`)
              .set(configInfo.currentImage);
          }
          if(this.currentDjMap){this.newMap = this.currentDjMap}
          this.currentMap = this.newMap;
          firebase.database().ref(`/Aventuras/${this.$store.getters.getAventura}/currentMap`).set(this.newMap);
          //Get initial position for PJS
        if(this.aventura.currentPercentagePos[configName]){
          let newState = this.aventura.currentPercentagePos;
          let initialPos = newState[configName];
          let pjs = this.pjs;
          let separation = 0;
          pjs.forEach(function(player, index) {
            newState[player] = initialPos;
          });
          //Escribo los datos
          firebase.database().ref(`/Aventuras/${this.$store.getters.getAventura}/currentPercentagePos`).set(newState);
          firebase.database().ref(`/Aventuras/${this.$store.getters.getAventura}/currentPlayer`).set('Soma');
          firebase.database().ref(`/Aventuras/${this.$store.getters.getAventura}/currentDjMap`).set(false);
        }
        this.getFamiliars();
        return
        //Si es sin jugadores
        } if(!withPjs) {
          this.currentMap = this.newMap;
          firebase.database().ref(`/Aventuras/${this.$store.getters.getAventura}/currentDjMap`).set(this.newMap);
        return
        }
        }else{
          alert("No se puede cambiar de mapa en el medio de un asalto!");
          return
        }
      },
      getFamiliars(){
        console.log('getFamiliars')
        let pnjs = this.pnjs;
        let pjInfo = this.pjInfo;
        let newMap = this.newMap;
        let pnjNames = [];
        Object.keys(pnjs).forEach(function(pnj, index) {
          //debugger
          //Si tiene dueño y no esta inactivo o si tiene dueño y esta montado llevalo al mapa que vamos
            if(pnjs[pnj].owner && !pnjs[pnj].estado.inactivo || pnjs[pnj].owner && pjInfo[pnjs[pnj].owner].estado.montado){
              pnjs[pnj].mapa = newMap;
              pnjNames.push(pnj);
            }
          });
          firebase.database().ref(`/Aventuras/${this.$store.getters.getAventura}/Pnjs`).set(pnjs);
          if(pnjNames.length > 0){
            let arrayPnjs;
            this.mapas[newMap].pnjs ? arrayPnjs = this.mapas[newMap].pnjs : arrayPnjs = [];
          arrayPnjs = [...arrayPnjs, ...pnjNames]
          firebase
            .database()
            .ref(
              `/Aventuras/${this.$store.getters.getAventura}/mapas/${newMap}/pnjs`
            )
            .set(arrayPnjs);
          }
          
      },
      editMap(mode){
        this.$bvModal.hide('decision');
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
    currentPoint(newValue, oldValue) {
      console.log('cambie el point')
    },
    focusOnPlayer(newValue, oldValue) {
      // debugger
      if(this.isPnj(newValue)){
        this.handleSelected("noEvent", "pnjs")
      this.currentPnj = this.pnjs[newValue];
      return
      }
      if(this.aventura.mapas[this.currentMap].puntos && Object.keys(this.aventura.mapas[this.currentMap].puntos).some(j => j === newValue)){
        this.currentPoint = this.aventura.mapas[this.currentMap].puntos[newValue]
        this.handleSelected("noEvent", "punto")
      return
      }
      else{
        this.handleSelected("noEvent", "pjs")
        return
      }
    },
    currentShape(newValue, oldValue){
      console.log("watch")
      if(newValue){
        if(newValue.closed != oldValue.closed){
        console.log("watch", newValue.closed)
        firebase.database().ref(`/Aventuras/${this.$store.getters.getAventura}/mapas/${this.currentMap}/formas/${newValue.name}/closed`).set(newValue.closed);
        // aventura.mapas[aventura.currentMap].formas;
      }
      }
    }
    
    },
    created () {
      let ref = firebase.database().ref(`/Aventuras/${this.$store.getters.getAventura}/`);
        ref.on('value', snapshot => {
        const aventura = snapshot.val();
        this.pnjs = aventura.Pnjs;
        this.aventura = aventura;
        this.currentDjMap = aventura.currentDjMap;
        if (aventura.currentDjMap && this.$store.getters.getPj === "Dj") {
        this.currentMap = aventura.currentDjMap;
        } else {
          this.currentMap = aventura.currentMap;
        }
        this.invertedVision = aventura.mapas[this.currentMap].invertedVision;
        this.revealAll = aventura.mapas[this.currentMap].revealAll;
        this.squaresPerWidth = aventura.mapas[this.currentMap].squaresPerWidth || 0;
        this.squareWidth = aventura.mapas[this.currentMap].squareWidth || 0;
        this.pjVisibility = aventura.mapas[this.currentMap].pjVisibility || 0;
        this.currentShape = aventura.currentShape;
        this.newShape = aventura.currentShape.name || "";
        this.formas = aventura.mapas[this.currentMap].formas;
        this.pnjsMapa = aventura.mapas[this.currentMap].pnjs || [];
        this.mapas = aventura.mapas;
        
        if (aventura.mapas[this.currentMap].pjsSize) {
        this.pjsSize = aventura.mapas[this.currentMap].pjsSize;
      }
        this.currentPj = aventura.currentPlayer;
        this.puntos = aventura.mapas[this.currentMap].puntos;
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
        this.pjInfo = game.pjs;
        });
    },
    beforeDestroy(){
      console.log('destroyed');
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

