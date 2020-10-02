<template>
    <div>
    <div class="row">
        <div class="col-12">
          <div 
          class="slot-pnj"
          v-for="(n, i) in type === 'pnj' ? 12 : 48"
          :key="i"
          @click="show = !show"
          >
          <slot-inv 
            :user="user"
            :idSlot="String(i)"
            :inventario="inventario"
            :changeItemPlace="changeItemPlace"
            >
          </slot-inv>
          </div>
        </div>  
    </div>
    <b-popover target="popover-target-1" :show.sync="show" triggers="hover" placement="right">
      <sidebar-item-info
      :deleteItem = "deleteItem"
      >
      </sidebar-item-info>
    </b-popover>
    
</div>

</template>

<script>
import SlotInv from '~/components/slot.vue';
import SidebarItemInfo from '~/components/sidebar-item-info.vue';
import * as firebase from 'firebase/app';
import 'firebase/storage';  
import 'firebase/database';

export default {
  layout:'dashboard',
  data() {
    return {
      show: false,
      inventarioGeneral: '',
      informacion: '',
      user: '',
      mode: '',
      selectedItem: '',
      inventario: '',
      currentEmptySlotId: '',
      currentMap: '',
    }
  },
  components: {
        SlotInv,
        SidebarItemInfo
    },
    methods: {
      changeItemPlace(itemId, slot){
        console.log(itemId, slot)
        let newState = this.inventario;
        //Si el espacio al que lo movemos no esta ocupado
        if (slot.name !== 'imagen') {
        // chequea si estamos moviendo un archivo internamente o no
        let movInterno = this.inventario.some(j => j.id == parseInt(itemId));
        //Si estamos trayendo algo de otro inventario
        if (movInterno === false) {
          let itemFound = this.inventarioGeneral.filter((item) => item.id == itemId)
          //Busco el index del item en el state
          let indexItem = this.inventarioGeneral.indexOf(itemFound[0])
          console.log(this.inventarioGeneral[indexItem])
          //Modifico el data con la nueva posicion
          //Asigno un id unico con timestamp
          // newState[this.inventario.length - 1].id = new Date().getUTCMilliseconds();
          newState[this.inventario.length] = this.inventarioGeneral[indexItem]
          newState[this.inventario.length - 1].slotid = slot.id;
         
        }
        //Si estamos moviendo algo dentro del inventario
        else {
        let itemFound = this.inventario.filter((item) => item.id == itemId)
        //Busco el index del item en el state
        let indexItem = this.inventario.indexOf(itemFound[0])
        //Modifico el data con la nueva posicion
        newState[indexItem].slotid = parseInt(slot.id);
        }
        this.inventario = newState
        newState = newState.filter(function(v){return v !== ''});
        //Copy to firebase
        if(this.type === 'pnj'){
          firebase.database().ref(`/NanAnduin/Pnjs/${this.pnj.nombre}/inventario`).set(newState);
        } else {
          // console.log('a verr', this.currentMap, this.point)
          firebase.database().ref(`/NanAnduin/mapas/${this.currentMap}/puntos/${this.point.nombre}/inventario`).set(newState);
        }
         console.log('DATA WRITTEN')
        }
      },
      modeToNone(){
        let user = this.user
        //Cuando el modal se cierra vuelvo el modo de edicion a none
        firebase.database().ref(`/${user}/itemEditMode`).set('none');
      },
      deleteItem(){
        if (window.confirm('¿Estas Seguro querés eliminar este item?')) {
        //Capture actual inventory
        let item = this.selectedItem;
        let newState = this.inventario;
        //Capture index of item to erase
        let indexItem = this.inventario.indexOf(this.inventario.filter(i => i.id === item.id)[0]) 
        //Delete element in the index
        newState.splice(indexItem, 1); 
        this.inventario = newState;
        if(this.type === 'pnj'){
          firebase.database().ref(`/NanAnduin/Pnjs/${this.pnj.nombre}/inventario`).set(newState);
        } else {
          console.log('antes de firebase', this.currentMap, this.point)
          //firebase.database().ref(`/NanAnduin/mapas/${this.currentMap}/puntos/${this.point}/inventario`).set(newState);
        }
        firebase.database().ref(`/Dj/itemSelected`).set('');
        }
        firebase.database().ref(`/Dj/itemEditMode`).set('none');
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
  props: [
    "pnj",
    "type",
    "point"
  ],
  created() {
    console.log('el pnj', this.pnj)
    this.user = this.$store.getters.getPj
    let ref = firebase.database().ref(`/Dj`);
        ref.on('value', snapshot => {
        const Dj = snapshot.val();
        this.inventarioGeneral = Dj.inventario;
        this.selectedItem = Dj.itemSelected;
        })
        console.log(this.pnj.inventario)  
    // let ref2 = firebase.database().ref(`/NanAnduin/Pnjs/${this.pnj.nombre}/inventario`);
    let ref2 = firebase.database().ref(`/NanAnduin`);
        ref2.on('value', snapshot => {
        const aventura = snapshot.val();
        if (this.type === 'pnj') {
          if (aventura.Pnjs[this.pnj.nombre].inventario != undefined) {
           this.inventario = aventura.Pnjs[this.pnj.nombre].inventario;
        } else {
          this.inventario = [ '' ];
        }} else {
          if (aventura.mapas[aventura.currentMap].puntos[this.point.nombre].inventario != undefined){
            this.inventario = aventura.mapas[aventura.currentMap].puntos[this.point.nombre].inventario;
          }else{
          this.inventario = [ '' ];
        }
        } 
        this.currentMap = aventura.currentMap;
    })
  }
  
  
}
</script>

<style>
  
</style>