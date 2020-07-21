<template>
    <div class="inventory">
    <div class="row">
        <div class="col-4">
          <p class="mb-0">Equipo puesto 9.5kg</p>
          <slot-pj 
          v-for="(n, i) in 24"
          :key="i"
          :idSlot="String(i)"
          :inventario="inventario"
          :changeItemPlace="changeItemPlace"
          >
          </slot-pj>
        </div>
        <div class="col-8">
          <p class="mb-0">Guardado en mochila o caballo 75.95kg</p>
          <slot-pj 
            v-for="(n, i) in 54"
            :key="(i + 24)"
            :idSlot="String( i + 24)"
            :inventario="inventario"
            :changeItemPlace="changeItemPlace"
            >
          </slot-pj>
        </div>  
    </div>
</div>

</template>

<script>
import SlotPj from '~/components/slotpj.vue';
import * as firebase from 'firebase/app';
import 'firebase/storage';  
import 'firebase/database';

export default {
  layout:'dashboard',
  data() {
    return {
      inventario: '',
    }
  },
  components: {
        SlotPj
    },
    methods: {
      changeItemPlace(itemId, slot){
        let itemFound = this.inventario.filter((item) => item.id == itemId)
        //Busco el index del item en el state
        let indexItem = this.inventario.indexOf(itemFound[0])
        //Modifico el data con la nueva posicion
        let newState = this.inventario;
        newState[indexItem].slotid = parseInt(slot.id);
        this.inventario = newState
        //Copy to firebase
        firebase.database().ref(`/Soma/inventario`).set(this.inventario);
        console.log('DATA WRITTEN')
      },

    },
  created() {
    let ref = firebase.database().ref(`/Soma/inventario`);
    ref.on('value', snapshot => {
      const inventario = snapshot.val();
      this.inventario = inventario;
    })
  }
  
  
}
</script>

<style>

</style>