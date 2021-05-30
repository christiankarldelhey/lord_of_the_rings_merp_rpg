<template>
  <div class="inventory pt-2 bck-stone">
    <div class="row">
      <div class="col-10">
        <template>
          <slot-inv
            v-for="(n, i) in 55"
            :user="user"
            :key="i"
            :idSlot="String(i)"
            :inventario="inventario"
            :changeItemPlace="changeItemPlace"
            :newItem="newItem"
          >
          </slot-inv>
        </template>
      </div>
      <div class="col-2 pr-0">
        <template>
          <slot-inv
            v-for="(n, i) in 10"
            :user="user"
            :key="i + 55"
            :idSlot="String(i + 55)"
            :inventario="inventario"
            :changeItemPlace="changeItemPlace"
            :newItem="newItem"
          >
          </slot-inv>
        </template>
      </div>
    </div>
    <div class="col-12 mt-3">
      <iteminfo
        :carrito="carrito"
        :resetCarrito="resetCarrito"
        :precio="precioTotal"
        :modal="true"
      >
      </iteminfo>
    </div>
  </div>
</template>

<script>
import SlotInv from "~/components/slot.vue";
import Iteminfo from "~/components/iteminfo.vue";
import * as firebase from "firebase/app";
import "firebase/storage";
import "firebase/database";

export default {
  layout: "dashboard",
  data() {
    return {
      user: "",
      aventura: "",
      currentMap: "",
      mode: "",
      selectedItem: "",
      peso: 0,
      currentEmptySlotId: "",
      inventario: "",
      carrito: "",
      carritoDj: "",
      precioTotal: 0
    };
  },
  components: {
    SlotInv
  },
  props: ["venta"],
  methods: {
    calculateTotal() {
      console.log("calculateTotal");
      let total = 0;
      if (this.carrito) {
        this.carrito.forEach(function(prod, index) {
          total = total + parseFloat(prod.precio);
        });
        total = Number.parseFloat(total).toFixed(4);
        this.precioTotal = total;
      }
    },
    resetCarrito() {
      console.log("reset carrito");
      firebase
        .database()
        .ref(`pjs/${this.user}/carrito/`)
        .set(this.carritoDj);
      this.precioTotal = 0;
      this.carrito = "";
    },
    //Cambio de lugar un item
    changeItemPlace(itemId, slot) {
      console.log("voce", itemId, slot);
      // debugger
      if (slot.name !== "imagen") {
        let itemFound = this.inventario.filter(item => item.id == itemId);
        //Busco el index del item en el state
        let indexItem = this.inventario.indexOf(itemFound[0]);
        //Modifico el data con la nueva posicion
        let newState = this.inventario;
        console.log("de", newState[indexItem].slotid, "a", parseInt(slot.id));
        if (newState[indexItem].slotid <= 54 && parseInt(slot.id) >= 55) {
          this.carrito = [...this.carrito, itemFound[0]];
          console.log("entro a carrito");
          this.calculateTotal();
        }
        if (newState[indexItem].slotid >= 55 && parseInt(slot.id) <= 54) {
          let indexToErase = this.carrito.indexOf(itemFound[0]);
          console.log("saco de carrito");
          this.carrito.splice(indexToErase, 1);
          this.calculateTotal();
        }
        newState[indexItem].slotid = parseInt(slot.id);
        this.inventario = newState;

        //Copy to firebase
        firebase
          .database()
          .ref(`pjs/${this.user}/carrito`)
          .set(this.inventario);
        // val.Aventuras[this.aventura].mapas[this.currentMap].puntos[this.venta.nombre].inventario;
        // console.log("DATA WRITTEN");
      }
    },
    newItem(idSlot) {
      firebase
        .database()
        .ref(`/Dj/itemEditMode`)
        .set("create");
      this.currentEmptySlotId = idSlot;
      // this.handleModal("show");
    },
    editItem(item) {
      // this.handleModal("show");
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
    this.user = this.$store.getters.getPj;
    let ref = firebase.database().ref(`pjs/${this.user}/carrito/`);
    ref.on("value", snapshot => {
      const carrito = snapshot.val();
      this.inventario = carrito;
    });
    let ref2 = firebase.database().ref(`Dj/carrito/`);
    ref2.on("value", snapshot => {
      const carrito = snapshot.val();
      this.carritoDj = carrito;
    });
  }
};
</script>

<style></style>
