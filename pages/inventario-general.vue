<template>
    <div class="inventory">
    <div class="row">
        <div class="col-12">
          <slot-inv 
          v-for="(n, i) in 500"
          :key="i"
          :idSlot="String(i)"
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
      mode: '',
      selectedItem: '',
      inventario: '',
      peso: 0,
      currentEmptySlotId: ''
    }
  },
  components: {
        SlotInv,
        UploadForm
    },
    methods: {
      changeItemPlace(itemId, slot){
        // debugger
        if (slot.name !== 'imagen') {
        let itemFound = this.inventario.filter((item) => item.id == itemId)
        //Busco el index del item en el state
        let indexItem = this.inventario.indexOf(itemFound[0])
        //Modifico el data con la nueva posicion
        let newState = this.inventario;
        newState[indexItem].slotid = parseInt(slot.id);
        this.inventario = newState
        //Copy to firebase
        firebase.database().ref(`/Dj/inventario`).set(this.inventario);
        console.log('DATA WRITTEN')
        }
      },
      modeToNone(){
        //Cuando el modal se cierra vuelvo el modo de edicion a none
        firebase.database().ref(`/Dj/itemEditMode`).set('none');
      },
      handleModal(mode){
        if (mode === 'show') {
          this.$bvModal.show('my-modal')
        } else {
          this.$bvModal.hide('my-modal')
        }
      },
      newItem(idSlot) {
        firebase.database().ref(`/Dj/itemEditMode`).set('create');
        this.currentEmptySlotId = idSlot
        this.handleModal('show')
      },
      editItem(item){
        this.handleModal('show')
      },
      deleteItem(item){
        if (window.confirm('¿Seguro querés eliminar este item?')) {
        //Capture actual inventory
        let newState = this.inventario
        //Capture index of item to erase
        let indexItem = this.inventario.indexOf(this.inventario.filter(i => i.id === item.id)[0]) 
        //Delete element in the index
        newState.splice(indexItem, 1); 
        this.inventario = newState
        firebase.database().ref(`/Dj/inventario`).set(newState);
        firebase.database().ref(`/Dj/itemSelected`).set('');
        }
        firebase.database().ref(`/Dj/itemEditMode`).set('none');
      },
    },
    watch: {
    //Se fija si se borra o edita
    mode: function(newValue, oldValue) {
      if (newValue === 'edit'){this.editItem(this.selectedItem)}
      if (newValue === 'delete'){this.deleteItem(this.selectedItem)}
      else {return}
    }
  },
  created() {
    let ref = firebase.database().ref(`/Dj/inventario`);
        ref.on('value', snapshot => {
        const inventario = snapshot.val();
        // this.mode = itemEditMode;
        this.inventario = inventario;
        // this.selectedItem = pj.itemSelected;
        })

  }
  
  
}
</script>

<style>

</style>