<template>
  <div class="inventory">
    <div class="row">
      <div class="col-4 pj-slots">
        <p class="mb-0">
          Equipo puesto {{ getWeight("equipo") }} kg ( Pen. por carga: -{{
            this.penxcarga
          }}
          )
        </p>
        <slot-inv
          v-for="(n, i) in 24"
          :user="user"
          :key="i"
          name="puesto"
          :idSlot="String(i)"
          :inventario="inventario"
          :changeItemPlace="changeItemPlace"
          :newItem="newItem"
          from="pjInventario"
        >
        </slot-inv>
      </div>
      <div class="col-8">
        <p class="mb-0">
          Equipo en mochila o caballo {{ getWeight("guardado") }}kg
        </p>
        <slot-inv
          v-for="(n, i) in 54"
          :user="user"
          name="mochila"
          :key="i + 24"
          :idSlot="String(i + 24)"
          :inventario="inventario"
          :changeItemPlace="changeItemPlace"
          :newItem="newItem"
        >
        </slot-inv>
      </div>
    </div>
    <b-modal id="my-modal" hide-footer @hide="modeToNone">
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
import SlotInv from "~/components/slot.vue";
import UploadForm from "~/components/uploadform.vue";
import penporcarga from "~/store/penalizacion-carga.json";
import * as firebase from "firebase/app";
import "firebase/storage";
import "firebase/database";

export default {
  layout: "dashboard",
  data() {
    return {
      informacion: "",
      user: "",
      mode: "",
      selectedItem: "",
      inventario: "",
      peso: 80,
      penxcarga: 0,
      currentEmptySlotId: "",
      armaduras: [
        "Cota de Placas (pl)",
        "Cota de Malla (cm)",
        "Cuero Tachonado (ct)",
        "Cuero Endurecido (ce)",
        "Cuero (cu)",
        "Sin Armadura (sa)"
      ]
    };
  },
  components: {
    SlotInv,
    UploadForm
  },
  methods: {
    objectsHandler(item, operator, order) {
      debugger;
      //Busco la habilidad a la que se relaciona el item en mis habilidades
      console.log("objectsHandler item", item);
      let info = this.informacion;
      let bon;
      let hab;
      if (order == 1) {
        if (item.habilidad) {
          hab = item.habilidad;
          item.bon === undefined ? (bon = 0) : (bon = item.bon);
        } else {
          return;
        }
      }
      if (order == 2) {
        if (item.habilidad2) {
          hab = item.habilidad2;
          item.bon2 === undefined ? (bon = 0) : (bon = item.bon);
        } else {
          return;
        }
      }
      //Busco la habilidad del objeto relacionado
      let newInfo = info.filter(i => i.name === hab)[0];
      if (hab) {
        //Encuentro el index de esa habilidad en mi data
        let indexInfo = info.indexOf(newInfo);
        if (operator === "add") {
          info[indexInfo].obj = info[indexInfo].obj + bon;
          info[indexInfo].total = info[indexInfo].total + bon;
        }
        if (operator === "subs") {
          info[indexInfo].obj = info[indexInfo].obj - bon;
          info[indexInfo].total = info[indexInfo].total - bon;
        }
        firebase
          .database()
          .ref(`pjs/${this.user}/habilidades`)
          .set(info);
      }
    },
    changeItemPlace(itemId, slot) {
      let user = this.user;
      if (slot.name !== "imagen") {
        let itemFound = this.inventario.filter(item => item.id == itemId);
        let originalPosition = itemFound[0].slotid;
        //Busco el index del item en el state
        let indexItem = this.inventario.indexOf(itemFound[0]);
        //Modifico el data con la nueva posicion
        let newState = this.inventario;
        newState[indexItem].slotid = parseInt(slot.id);
        this.inventario = newState;
        //Copy to firebase
        firebase
          .database()
          .ref(`pjs/${user}/inventario`)
          .set(this.inventario);
        console.log("DATA WRITTEN");

        if (itemFound[0].categoria !== "Arma") {
          //Si el item va de equipo a puesto
          if (slot.id <= 23 && originalPosition >= 24) {
            console.log("DE AFUERA A ADENTRO");
            this.objectsHandler(itemFound[0], "add", 1);
            this.objectsHandler(itemFound[0], "add", 2);
          }
          //Si el item va de puesto al equipo
          if (slot.id >= 24 && originalPosition <= 23) {
            console.log("DE ADENTRO A AFUERA");
            this.objectsHandler(itemFound[0], "subs", 1);
            this.objectsHandler(itemFound[0], "subs", 2);
          }
        }
        //Si es un ARMA
        if (itemFound[0].categoria === "Arma") {
          console.log("es un arma");
          if (
            (slot.id === "8" &&
              originalPosition != 8 &&
              originalPosition != 11) ||
            (slot.id === "11" &&
              originalPosition != 8 &&
              originalPosition != 11)
          ) {
            console.log("en la mano");
            this.objectsHandler(itemFound[0], "add", 1);
            this.objectsHandler(itemFound[0], "add", 2);
          }
          //Si el pj se saca el arma de su mano
          if (
            (originalPosition == "11" || originalPosition == "8") &&
            slot.id != 8 &&
            slot.id != 11
          ) {
            this.objectsHandler(itemFound[0], "subs", 1);
            this.objectsHandler(itemFound[0], "subs", 2);
          }
        }
        //Si es una ARMADURA y la ponemos en el slot de ARMADURA
        if (
          itemFound[0].categoria === "Armadura" &&
          this.armaduras.some(r => r === itemFound[0].habilidad)
        ) {
          console.log("armadura");
          let newObject = {};
          if (slot.id == 10 && originalPosition != 10) {
            let habilidad = this.informacion.filter(
              item => item.name === itemFound[0].habilidad
            )[0];
            newObject[itemFound[0].habilidad] = habilidad.total;
            firebase
              .database()
              .ref(`pjs/${user}/armadura/`)
              .set(newObject);
          }
          if (slot.id != 10 && originalPosition == 10) {
            console.log("saco armadura");
            let habilidad = this.informacion.filter(
              item => item.name === "Sin Armadura (sa)"
            )[0];
            newObject["Sin Armadura (sa)"] = habilidad.total;
            firebase
              .database()
              .ref(`pjs/${user}/armadura/`)
              .set(newObject);
          }
        }
        //Mostrar/sacar en las manos
        if (slot.id === "8" || slot.id === "11") {
          let side;
          slot.id === "8" ? (side = "der") : (side = "izq");
          firebase
            .database()
            .ref(`pjs/${user}/enMano/${side}`)
            .set(itemFound[0]);
        }
        if (originalPosition == "8" || originalPosition == "11") {
          console.log("saco de la mano");
          let side;
          originalPosition == "8" ? (side = "der") : (side = "izq");
          firebase
            .database()
            .ref(`pjs/${user}/enMano/${side}`)
            .set({ name: "Mano vacía" });
        }
      }
    },
    modeToNone() {
      let user = this.user;
      //Cuando el modal se cierra vuelvo el modo de edicion a none
      firebase
        .database()
        .ref(`pjs/${user}/itemEditMode`)
        .set("none");
    },
    handleModal(mode) {
      if (mode === "show") {
        this.$bvModal.show("my-modal");
      } else {
        this.$bvModal.hide("my-modal");
      }
    },
    newItem(idSlot) {
      let user = this.user;
      firebase
        .database()
        .ref(`pjs/${user}/itemEditMode`)
        .set("create");
      this.currentEmptySlotId = idSlot;
      this.handleModal("show");
    },
    editItem(item) {
      this.handleModal("show");
    },
    deleteItem(item) {
      let user = this.user;
      if (window.confirm("¿Seguro querés eliminar este item?")) {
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
          .ref(`pjs/${user}/inventario`)
          .set(newState);
        firebase
          .database()
          .ref(`pjs/${user}/itemSelected`)
          .set("");
      }
      firebase
        .database()
        .ref(`pjs/${user}/itemEditMode`)
        .set("none");
    },
    getWeight(type) {
      let total = 0;
      let filtered;
      let user = this.user;
      if (this.inventario) {
        if (type === "equipo") {
          filtered = this.inventario.filter(item => item.slotid < 24);
        }
        if (type === "guardado") {
          filtered = this.inventario.filter(item => item.slotid >= 24);
        }
        filtered.forEach(function(item, index) {
          if (item.kg === undefined) {
            item.kg = 0;
          }
          total = total + item.kg;
        });
        if (type === "equipo") {
          firebase
            .database()
            .ref(`pjs/${user}/pesoEquipo`)
            .set(total);
          this.getPenalization(total);
        }
        return total;
      }
    },
    getPenalization(total) {
      let user = this.user;
      //Encuentro el rango de valores segun el peso del personaje
      let rango = penporcarga.filter(
        item => this.peso >= item.min && this.peso <= item.max
      );
      rango = rango[0];
      //Me fijo en cada rango de valores y filtro a ver si coincide con el peso que lleva el PJ
      Object.keys(rango).forEach(function(keys, index) {
        let keysArray = keys.split("-");
        let keyMin = parseInt(keysArray[0]);
        let keyMax = parseInt(keysArray[1]);
        if (total >= keyMin && total <= keyMax) {
          // console.log(rango[keys])
          firebase
            .database()
            .ref(`pjs/${user}/penPorCarga`)
            .set(rango[keys]);
          // console.log('DATA WRITTEN')
        }
      });
    }
  },
  watch: {
    //Se fija si se borra o edita
    mode: function(newValue, oldValue) {
      console.log(newValue, oldValue);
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
    let ref = firebase.database().ref(`pjs/${this.$store.getters.getPj}`);
    ref.on("value", snapshot => {
      const pj = snapshot.val();
      this.mode = pj.itemEditMode;
      this.inventario = pj.inventario;
      this.penxcarga = pj.penPorCarga;
      this.selectedItem = pj.itemSelected;
      this.informacion = pj.habilidades;
    });
    //Encuentro el peso del PJ
    // let peso = this.informacion.filter((item) => item.name === 'Peso')
    // console.log(peso.descripcion)
    // if (this.mode === 'edit') {
    //   this.editItem(this.selectedItem)
    // }
    // this.inventario = this.$store.state.pj.inventario
    // console.log(this.inventario)
  }
};
</script>

<style>
.pj-slots .card[id="8"] .item-wrapper,
.pj-slots .card[id="11"] .item-wrapper {
  background: radial-gradient(rgb(255, 255, 255, 0.6), transparent) !important;
}
.pj-slots .card[id="10"] .item-wrapper {
  background: radial-gradient(rgb(255, 215, 0, 0.6), transparent) !important;
}
</style>
