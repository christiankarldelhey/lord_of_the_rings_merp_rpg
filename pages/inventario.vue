<template>
    <div class="inventory">
    <div class="row">
        <div class="col-4 pj-slots">
          <p class="mb-0">Equipo puesto {{getWeight('equipo')}} kg ( Pen. por carga: -{{this.penxcarga}} )</p>
          <slot-inv 
          v-for="(n, i) in 24"
          :user="user"
          :key="i"
          :idSlot="String(i)"
          :inventario="inventario"
          :changeItemPlace="changeItemPlace"
          :newItem = "newItem"
          from = "pjInventario"
          >
          </slot-inv>
        </div>
        <div class="col-8">
          <p class="mb-0">Equipo en mochila o caballo {{getWeight('guardado')}}kg</p>
          <slot-inv 
            v-for="(n, i) in 54"
            :user="user"
            :key="(i + 24)"
            :idSlot="String(i + 24)"
            :inventario="inventario"
            :changeItemPlace="changeItemPlace"
            :newItem = "newItem"
            >
          </slot-inv>
        </div>  
    </div>
    <b-modal 
    id="my-modal"
    hide-footer 
    @hide="modeToNone">
      <upload-form
      :user="user"
      :currentEmptySlotId="currentEmptySlotId"
      :inventario="this.inventario"
      :mode="this.mode"
      :selectedItem="this.selectedItem"
      :handleModal="handleModal"
      >
      </upload-form>
    </b-modal>
</div>

</template>

<script>
import SlotInv from '~/components/slot.vue';
import UploadForm from '~/components/uploadform.vue';
import penporcarga from '~/store/penalizacion-carga.json';
import * as firebase from 'firebase/app';
import 'firebase/storage';  
import 'firebase/database';

export default {
  layout:'dashboard',
  data() {
    return {
      informacion: '',
      user: '',
      mode: '',
      selectedItem: '',
      inventario: '',
      peso: 80,
      penxcarga: 0,
      currentEmptySlotId: ''
    }
  },
  components: {
        SlotInv,
        UploadForm
    },
    methods: {
      changeItemPlace(itemId, slot){
        let user = this.user
        if (slot.name !== 'imagen') {
        let itemFound = this.inventario.filter((item) => item.id == itemId)
        let originalPosition = itemFound[0].slotid;
        //Busco el index del item en el state
        let indexItem = this.inventario.indexOf(itemFound[0])
        //Modifico el data con la nueva posicion
        let newState = this.inventario;
        newState[indexItem].slotid = parseInt(slot.id);
        this.inventario = newState
        //Copy to firebase
        firebase.database().ref(`/${user}/inventario`).set(this.inventario);
        console.log('DATA WRITTEN');

        let info = this.informacion;
        let bon;
        let hab = itemFound[0].habilidad;
        let newInfo;
        let indexInfo;
        if(hab) {
          itemFound[0].bon === undefined ? bon = 0 : bon = itemFound[0].bon;
          newInfo = (this.informacion.filter(i => i.name === hab))[0];
          indexInfo = this.informacion.indexOf(newInfo)
        }
        //Si el pj lleva el arma a su mano
        if(slot.id === '8' && originalPosition != 8 && originalPosition != 11 
          || slot.id === '11' && originalPosition != 8 && originalPosition != 11){
          console.log('en la mano');
          //Empiezo a escribir las habilidades solo si la habilidad existe en el item
          if(hab){
            info[indexInfo].obj = bon + newInfo.obj;
            firebase.database().ref(`/${user}/habilidades`).set(info);
          }
          if (slot.id === '8'){
            console.log('pongo en la mano')
            firebase.database().ref(`/${user}/enMano/der`).set(itemFound[0]);
          }
          if (slot.id === '11'){
            console.log('pongo en la mano')
            firebase.database().ref(`/${user}/enMano/izq`).set(itemFound[0]);
          }
        }
        //Si el pj se saca el arma de su mano
        if((originalPosition == '11' || originalPosition == '8') && slot.id != 8 && slot.id != 11) {
          console.log('saca de la mano', slot.id);
          //Empiezo a escribir las habilidades solo si la habilidad existe en el item
          if(hab){
          info[indexInfo].obj = newInfo.obj;
          firebase.database().ref(`/${user}/habilidades`).set(info);
          }
          if (originalPosition == '8'){
            console.log('saco de la mano')
            firebase.database().ref(`/${user}/enMano/der`).set({name: 'Mano vacía'});
          }
          if (originalPosition == '11'){
            console.log('saco de la mano')
            firebase.database().ref(`/${user}/enMano/izq`).set({name: 'Mano vacía'});
          }
        }
        }
      },
      modeToNone(){
        let user = this.user
        //Cuando el modal se cierra vuelvo el modo de edicion a none
        firebase.database().ref(`/${user}/itemEditMode`).set('none');
      },
      handleModal(mode){
        if (mode === 'show') {
          this.$bvModal.show('my-modal')
        } else {
          this.$bvModal.hide('my-modal')
        }
      },
      newItem(idSlot) {
        let user = this.user
        firebase.database().ref(`/${user}/itemEditMode`).set('create');
        this.currentEmptySlotId = idSlot
        this.handleModal('show')
      },
      editItem(item){
        this.handleModal('show')
      },
      deleteItem(item){
        let user = this.user
        if (window.confirm('¿Seguro querés eliminar este item?')) {
        //Capture actual inventory
        let newState = this.inventario
        //Capture index of item to erase
        let indexItem = this.inventario.indexOf(this.inventario.filter(i => i.id === item.id)[0]) 
        //Delete element in the index
        newState.splice(indexItem, 1); 
        this.inventario = newState
        firebase.database().ref(`/${user}/inventario`).set(newState);
        firebase.database().ref(`/${user}/itemSelected`).set('');
        }
        firebase.database().ref(`/${user}/itemEditMode`).set('none');
      },
      getWeight(type){
      let total = 0
      let filtered 
      let user = this.user
      if (this.inventario){
        if (type === 'equipo'){
        filtered = this.inventario.filter((item) => item.slotid < 24)}
      if (type === 'guardado'){
        filtered = this.inventario.filter((item) => item.slotid >= 24)}
      filtered.forEach(function (item, index) {
        if (item.kg === undefined) {item.kg = 0}
        total = total + item.kg});
      if (type === 'equipo') {
        firebase.database().ref(`/${user}/pesoEquipo`).set(total);
        this.getPenalization(total)
        }
      return total
      }
      },
      getPenalization(total){
        let user = this.user
        //Encuentro el rango de valores segun el peso del personaje
        let rango = penporcarga.filter((item) => this.peso >= item.min && this.peso <= item.max)
        rango = rango[0]
        //Me fijo en cada rango de valores y filtro a ver si coincide con el peso que lleva el PJ
        Object.keys(rango).forEach(function (keys, index) {
        let keysArray = keys.split("-");
        let keyMin = parseInt(keysArray[0])
        let keyMax = parseInt(keysArray[1])
        if (total >= keyMin && total <= keyMax) {
          // console.log(rango[keys])
          firebase.database().ref(`/${user}/penPorCarga`).set(rango[keys]);
          // console.log('DATA WRITTEN')
        }
      });
      }
    },
    watch: {
    //Se fija si se borra o edita
    mode: function(newValue, oldValue) {
      console.log(newValue, oldValue)
      if (newValue === 'edit'){this.editItem(this.selectedItem)}
      if (newValue === 'delete'){this.deleteItem(this.selectedItem)}
      else {return}
    }
  },
  created() {
    this.user = this.$store.getters.getPj
    let ref = firebase.database().ref(`/${this.$store.getters.getPj}`);
        ref.on('value', snapshot => {
        const pj = snapshot.val();
        this.mode = pj.itemEditMode;
        this.inventario = pj.inventario;
        this.penxcarga = pj.penPorCarga;
        this.selectedItem = pj.itemSelected;
        this.informacion = pj.habilidades;
        })
        //Encuentro el peso del PJ 
        // let peso = this.informacion.filter((item) => item.name === 'Peso')
        // console.log(peso.descripcion)
        // if (this.mode === 'edit') {
        //   this.editItem(this.selectedItem)
        // }
    // this.inventario = this.$store.state.pj.inventario
    // console.log(this.inventario)
  }
  
  
}
</script>

<style>
  .pj-slots .card[id="8"] .item-wrapper, .pj-slots .card[id="11"] .item-wrapper  {
    background: radial-gradient(rgb(255, 255, 255, 0.6), transparent)!important;
  }
</style>