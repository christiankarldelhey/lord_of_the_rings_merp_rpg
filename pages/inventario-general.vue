<template>
  <div class="inventory pt-2">
    <div
      v-if="isLoading"
      style="padding-left: 35vw; padding-top: 25vh; height:100vh"
    >
      <merp-spinner> </merp-spinner>
    </div>
    <template v-if="!isLoading">
      <div class="row">
        <div class="col-8">
          <inventario-filtro
            :key="this.mode"
            v-if="this.$route.path === '/inventario-general'"
            :inventario="this.inventario"
          >
          </inventario-filtro>
        </div>
      </div>
      <div class="row">
        <div class="col-12" style="padding-left:25px">
          <template v-if="!this.filtered">
            <h4 class="ml-4 mt-3">No hay resultados para esta búsqueda.</h4>
          </template>
          <template v-else>
            <slot-inv
              :from="['Inventario general', 'Inventario general']"
              v-for="(n, i) in this.filtered.length + 1"
              :user="'Dj'"
              :key="i"
              :idSlot="String(i)"
              :inventario="filtered"
              :changeItemPlace="changeItemPlace"
            >
            </slot-inv>
          </template>
        </div>
      </div>
    </template>
  </div>
</template>

<script>
import SlotInv from "~/components/slot.vue";
import InventarioFiltro from "~/components/inventarioFiltro.vue";
import merpSpinner from "~/components/merpSpinner.vue";
import * as firebase from "firebase/app";
import "firebase/storage";
import "firebase/database";

export default {
  layout: "dashboard",
  data() {
    return {
      currentInventario: "",
      isLoading: true,
      mode: "",
      selectedItem: "",
      inventario: "",
      peso: 0,
      currentEmptySlotId: "",
      filtered: ""
    };
  },
  components: {
    SlotInv,
    merpSpinner
  },
  methods: {
    isLoaded() {
      isLoading = false;
    },
    //Cambio de lugar un item
    changeItemPlace(itemId, slot) {
      // debugger
      if (slot.name !== "imagen") {
        let itemFound = this.inventario.filter(item => item.id == itemId);
        //Busco el index del item en el state
        let indexItem = this.inventario.indexOf(itemFound[0]);
        //Modifico el data con la nueva posicion
        let newState = this.inventario;
        newState[indexItem].slotid = parseInt(slot.id);
        this.inventario = newState;
        //Copy to firebase
        firebase
          .database()
          .ref(`/Dj/inventario`)
          .set(this.inventario);
        console.log("DATA WRITTEN");
      }
    }
  },
  created() {
    // debugger;
    //Recibe el inventario de Dj
    let ref = firebase.database().ref(`/Dj`);
    ref.on("value", snapshot => {
      const pj = snapshot.val();
      this.currentInventario = pj.currentInventario;
      this.mode = pj.itemEditMode;
      this.inventario = pj.inventario;
      this.selectedItem = pj.itemSelected;
      this.filtered = pj.inventarioFiltered;
    });
    //Limpio el filtro siempre antes de empezar
    firebase
      .database()
      .ref(`/Dj/inventarioFiltered`)
      .set(this.inventario);
    this.isLoading = false;
  }
};
</script>

<style></style>
