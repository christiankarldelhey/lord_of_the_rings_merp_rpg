<template>
  <div class="inventory pt-2">
    <!-- <div
      v-if="isLoading"
      class="background-stone"
      style="padding-left: 35vw; padding-top: 40vh; height:100vh"
    >
      <merp-spinner> </merp-spinner>
    </div> -->
    <template>
      <inventario-filtro
        :key="this.mode"
        v-if="this.$route.path === '/inventario-general'"
      >
      </inventario-filtro>
      <div class="row">
        <div class="col-12">
          <template v-if="!this.filtered">
            <h4 class="ml-4 mt-3">No hay resultados para esta búsqueda.</h4>
          </template>
          <template v-else>
            <slot-inv
              v-for="(n, i) in this.filtered.length + 1"
              :user="'Dj'"
              :key="i"
              :idSlot="String(i)"
              :inventario="filtered"
              :changeItemPlace="changeItemPlace"
              :newItem="newItem"
            >
            </slot-inv>
          </template>
        </div>
      </div>
    </template>
    <b-modal id="my-modal" hide-footer @hide="modeToNone">
      <upload-form
        :user="'Dj'"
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
import SlotInv from "~/components/slot.vue";
import UploadForm from "~/components/uploadform.vue";
import penporcarga from "~/store/penalizacion-carga.json";
import InventarioFiltro from "~/components/inventarioFiltro.vue";
import merpSpinner from "~/components/merpSpinner.vue";
import * as firebase from "firebase/app";
import "firebase/storage";
import "firebase/database";

export default {
  layout: "dashboard",
  data() {
    return {
      loading: true,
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
    UploadForm,
    merpSpinner
  },
  methods: {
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
    },
    //Cuando el modal se cierra vuelvo el modo de edicion a none
    modeToNone() {
      firebase
        .database()
        .ref(`/Dj/itemEditMode`)
        .set("none");
    },
    //Le dice al modal que se abra o cierra
    handleModal(mode) {
      if (mode === "show") {
        this.$bvModal.show("my-modal");
      } else {
        this.$bvModal.hide("my-modal");
      }
    },
    //Cuando se hace click en un slot vacio
    newItem(idSlot) {
      firebase
        .database()
        .ref(`/Dj/itemEditMode`)
        .set("create");
      this.currentEmptySlotId = idSlot;
      this.handleModal("show");
    },
    editItem(item) {
      this.handleModal("show");
    },
    deleteItem(item) {
      if (window.confirm("¿Seguro querés eliminar este item?")) {
        firebase
          .database()
          .ref(`/Dj/itemEditMode`)
          .set("delete");
        //Capture actual inventory
        let newState = this.inventario;
        //Capture index of item to erase
        let indexItem = this.inventario.indexOf(
          this.inventario.filter(i => i.id === item.id)[0]
        );
        //Delete element in the index
        newState.splice(indexItem, 1);
        this.inventario = newState;
        firebase
          .database()
          .ref(`/Dj/inventario`)
          .set(newState);
        firebase
          .database()
          .ref(`/Dj/itemSelected`)
          .set("");
      }
      firebase
        .database()
        .ref(`/Dj/itemEditMode`)
        .set("none");
    }
  },
  watch: {
    //Se fija si se borra o edita y activa la edicion o borrar item
    mode: function(newValue, oldValue) {
      if (newValue === "edit") {
        this.editItem(this.selectedItem);
      }
      if (newValue === "delete") {
        this.deleteItem(this.selectedItem);
      } else {
        return;
      }
    }
  },
  created() {
    //Recibe el inventario de Dj
    let ref = firebase.database().ref(`/Dj`);
    ref.on("value", snapshot => {
      const pj = snapshot.val();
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
    this.loading = false;
  }
};
</script>

<style></style>
