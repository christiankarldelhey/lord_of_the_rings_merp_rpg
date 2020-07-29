<template>
    <div class="inventory">
    <div class="row">
        <div class="col-4">
          <p class="mb-0">Equipo puesto {{getWeight('equipo')}} kg ( Pen. por carga: -{{this.penxcarga}} )</p>
          <slot-pj 
          v-for="(n, i) in 24"
          :key="i"
          :idSlot="String(i)"
          :inventario="inventario"
          :changeItemPlace="changeItemPlace"
          :newItem = "newItem"
          >
          </slot-pj>
        </div>
        <div class="col-8">
          <p class="mb-0">Guardado en mochila o caballo {{getWeight('guardado')}}kg</p>
          <slot-pj 
            v-for="(n, i) in 54"
            :key="(i + 24)"
            :idSlot="String(i + 24)"
            :inventario="inventario"
            :changeItemPlace="changeItemPlace"
            :newItem = "newItem"
            >
          </slot-pj>
        </div>  
    </div>
    <b-modal id="my-modal">
      <upload-form>
        
      </upload-form>
    </b-modal>
</div>

</template>

<script>
import SlotPj from '~/components/slotpj.vue';
import UploadForm from '~/components/uploadform.vue';
import penporcarga from '~/store/penalizacion-carga.json';
import * as firebase from 'firebase/app';
import 'firebase/storage';  
import 'firebase/database';

export default {
  layout:'dashboard',
  data() {
    return {
      inventario: '',
      peso: 80,
      penxcarga: 0,
    }
  },
  components: {
        SlotPj,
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
        firebase.database().ref(`/Soma/inventario`).set(this.inventario);
        console.log('DATA WRITTEN')
        }
        
      },
      newItem(idSlot) {
        console.log(idSlot)
        this.$store.commit('editMode', 'Crear')
        this.$bvModal.show('my-modal')
      },
      getWeight(type){
      let total = 0
      let filtered 
      if (this.inventario){
        if (type === 'equipo'){
        filtered = this.inventario.filter((item) => item.slotid < 24)}
      if (type === 'guardado'){
        filtered = this.inventario.filter((item) => item.slotid >= 24)}
      filtered.forEach(function (item, index) {
        if (item.kg === undefined) {item.kg = 0}
        total = total + item.kg});
      if (type === 'equipo') {
        firebase.database().ref(`/Soma/pesoEquipo`).set(total);
        this.getPenalization(total)
        }
      return total
      }
      },
      getPenalization(total){
        //Encuentro el rango de valores segun el peso del personaje
        let rango = penporcarga.filter((item) => this.peso >= item.min && this.peso <= item.max)
        rango = rango[0]
        //Me fijo en cada rango de valores y filtro a ver si coincide con el peso que lleva el PJ
        Object.keys(rango).forEach(function (keys, index) {
        let keysArray = keys.split("-");
        let keyMin = parseInt(keysArray[0])
        let keyMax = parseInt(keysArray[1])
        if (total >= keyMin && total <= keyMax) {
          console.log(rango[keys])
          firebase.database().ref(`/Soma/penPorCarga`).set(rango[keys]);
          console.log('DATA WRITTEN')
        }
      });
      }
    },
  created() {
    let ref = firebase.database().ref(`/Soma/inventario`);
    ref.on('value', snapshot => {
      const inventario = snapshot.val();
      this.inventario = inventario;
    })
    let ref2 = firebase.database().ref(`/Soma/penPorCarga`);
    ref2.on('value', snapshot => {
      const pencarga = snapshot.val();
      this.penxcarga = pencarga;
    })
    // this.inventario = this.$store.state.pj.inventario
    // console.log(this.inventario)
  }
  
  
}
</script>

<style>

</style>