<template>
  <div>
    <div class="row">
      <div class="col-12 px-0" :class="'pnj' ? 'pnj-slots' : ''">
        <div
          class="slot-pnj"
          v-for="(n, i) in type === 'pnj' ? 16 : 48"
          :key="i"
          @click="show = !show"
        >
          <slot-inv
            :user="user"
            :idSlot="String(i)"
            :inventario="inventario"
            :changeItemPlace="changeItemPlace"
            :from="pnj ? 'pnjInventario' : 'negInventario'"
          >
          </slot-inv>
        </div>
      </div>
    </div>
    <b-popover
      target="popover-target-1"
      :show.sync="show"
      triggers="hover"
      placement="right"
    >
      <sidebar-item-info :deleteItem="deleteItem"> </sidebar-item-info>
    </b-popover>
  </div>
</template>

<script>
import SlotInv from "~/components/slot.vue";
import SidebarItemInfo from "~/components/sidebar-item-info.vue";
import * as firebase from "firebase/app";
import "firebase/storage";
import "firebase/database";

export default {
  layout: "dashboard",
  data() {
    return {
      show: false,
      inventarioGeneral: "",
      informacion: "",
      user: "",
      mode: "",
      selectedItem: "",
      inventario: "",
      currentEmptySlotId: "",
      currentMap: ""
    };
  },
  components: {
    SlotInv,
    SidebarItemInfo
  },
  methods: {
    changeItemPlace(itemId, slot) {
      console.log(itemId, slot);
      //debugger
      //Si el espacio al que lo movemos no esta ocupado
      if (slot.name !== "imagen") {
        let newState = this.inventario;
        // chequea si estamos moviendo un archivo internamente o no
        let movInterno = this.inventario.some(j => j.id == parseInt(itemId));
        //Si estamos trayendo algo de otro inventario
        let originalPosition;
        if (movInterno === false) {
          // console.log("gral", this.inventarioGeneral, itemId);
          let itemFound = this.inventarioGeneral.filter(
            item => item.id == itemId
          );
          originalPosition = itemFound[0].slotid;
          //Busco el index del item en el general
          let indexItem = this.inventarioGeneral.indexOf(itemFound[0]);
          // console.log(this.inventarioGeneral[indexItem]);
          //Modifico el data con la nueva posicion
          newState[this.inventario.length] = this.inventarioGeneral[indexItem];
          // console.log(newState[this.inventario.length - 1]);
          //Asigno un id unico con timestamps
          newState[this.inventario.length - 1].id = Math.floor(
            new Date().getTime() + Math.random()
          );
          //Le asigno el slot al cual lo tire
          newState[this.inventario.length - 1].slotid = slot.id;
          if (this.type === "pnj") {
            this.moveToHand(itemFound, originalPosition, slot);
          }
        }
        //Si estamos moviendo algo dentro del inventario
        else {
          let itemFound = this.inventario.filter(item => item.id == itemId);
          originalPosition = itemFound[0].slotid;
          //Busco el index del item en el state
          let indexItem = this.inventario.indexOf(itemFound[0]);
          //Modifico el data con la nueva posicion
          newState[indexItem].slotid = parseInt(slot.id);
          if (this.type === "pnj") {
            this.moveToHand(itemFound, originalPosition, slot);
          }
        }
        newState = newState.filter(function(v) {
          return v !== "";
        });
        this.inventario = newState;
        //Copy to firebase
        if (this.type === "pnj") {
          firebase
            .database()
            .ref(
              `/Aventuras/${this.$store.getters.getAventura}/Pnjs/${this.pnj.nombre}/inventario`
            )
            .set(newState);
        } else {
          // console.log('a verr', this.currentMap, this.point)
          firebase
            .database()
            .ref(
              `/Aventuras/${this.$store.getters.getAventura}/mapas/${this.currentMap}/puntos/${this.point.nombre}/inventario`
            )
            .set(newState);
        }
        console.log("DATA WRITTEN");
      }
    },
    moveToHand(itemFound, originalPosition, slot) {
      let hab = itemFound[0].habilidad;
      let bon;
      itemFound[0].bon === undefined ? (bon = 0) : (bon = itemFound[0].bon);
      let newInfo = this.pnj.habilidades[hab];
      //Si el pnj no tiene la habilidad en la cual se le bonifica:
      if (
        (slot.id === "4" && originalPosition != 4 && originalPosition != 7) ||
        (slot.id === "7" && originalPosition != 4 && originalPosition != 7)
      ) {
        console.log("adentro");
        if (hab && newInfo) {
          newInfo = this.pnj.habilidades[hab] + bon;
          console.log(newInfo);
          console.log(this.pnj.nombre);
          firebase
            .database()
            .ref(
              `/Aventuras/${this.$store.getters.getAventura}/Pnjs/${this.pnj.nombre}/habilidades/${hab}`
            )
            .set(newInfo);
        }
        if (slot.id === "4") {
          console.log("mano");
          firebase
            .database()
            .ref(
              `/Aventuras/${this.$store.getters.getAventura}/Pnjs/${this.pnj.nombre}/enMano/der`
            )
            .set(itemFound[0]);
        } else {
          console.log("mano");
          firebase
            .database()
            .ref(
              `/Aventuras/${this.$store.getters.getAventura}/Pnjs/${this.pnj.nombre}/enMano/izq`
            )
            .set(itemFound[0]);
        }
      }
      if (
        (originalPosition == "4" || originalPosition == "7") &&
        slot.id != 4 &&
        slot.id != 7
      ) {
        console.log("afuera");
        if (hab && newInfo) {
          newInfo = this.pnj.habilidades[hab];
          console.log(newInfo);
          console.log(this.pnj.nombre);
          firebase
            .database()
            .ref(
              `/Aventuras/${this.$store.getters.getAventura}/Pnjs/${this.pnj.nombre}/habilidades/${hab}`
            )
            .set(newInfo);
        }
        if (originalPosition == "4") {
          console.log("mano");
          firebase
            .database()
            .ref(
              `/Aventuras/${this.$store.getters.getAventura}/Pnjs/${this.pnj.nombre}/enMano/der`
            )
            .set({ name: "Mano vacía" });
        }
        if (originalPosition == "7") {
          console.log("mano");
          firebase
            .database()
            .ref(
              `/Aventuras/${this.$store.getters.getAventura}/Pnjs/${this.pnj.nombre}/enMano/izq`
            )
            .set({ name: "Mano vacía" });
        }
        // }
      }
      //  let indexInfo = this.informacion.indexOf(newInfo)
      console.log("pnjhab", this.pnj.habilidades);
    },
    modeToNone() {
      let user = this.user;
      //Cuando el modal se cierra vuelvo el modo de edicion a none
      firebase
        .database()
        .ref(`pjs/${user}/itemEditMode`)
        .set("none");
    },
    deleteItem() {
      if (window.confirm("¿Estas Seguro querés eliminar este item?")) {
        //Capture actual inventory
        let item = this.selectedItem;
        let newState = this.inventario;
        //Capture index of item to erase
        let indexItem = this.inventario.indexOf(
          this.inventario.filter(i => i.id === item.id)[0]
        );
        //Delete element in the index
        newState.splice(indexItem, 1);
        this.inventario = newState;
        if (this.type === "pnj") {
          firebase
            .database()
            .ref(
              `/Aventuras/${this.$store.getters.getAventura}/Pnjs/${this.pnj.nombre}/inventario`
            )
            .set(newState);
        } else {
          console.log("antes de firebase", this.currentMap, this.point);
          //firebase.database().ref(`/Aventuras/${this.$store.getters.getAventura}/mapas/${this.currentMap}/puntos/${this.point}/inventario`).set(newState);
        }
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
  props: ["pnj", "type", "point"],
  created() {
    console.log("el pnj", this.pnj);
    this.user = this.$store.getters.getPj;
    let ref = firebase.database().ref(`/Dj`);
    ref.on("value", snapshot => {
      const Dj = snapshot.val();
      this.inventarioGeneral = Dj.inventario;
      this.selectedItem = Dj.itemSelected;
    });
    let ref2 = firebase
      .database()
      .ref(`/Aventuras/${this.$store.getters.getAventura}`);
    ref2.on("value", snapshot => {
      const aventura = snapshot.val();
      if (this.type === "pnj") {
        if (aventura.Pnjs[this.pnj.nombre].inventario != undefined) {
          this.inventario = aventura.Pnjs[this.pnj.nombre].inventario;
        } else {
          this.inventario = [""];
        }
      } else {
        if (
          aventura.mapas[aventura.currentMap].puntos[this.point.nombre]
            .inventario != undefined
        ) {
          this.inventario =
            aventura.mapas[aventura.currentMap].puntos[
              this.point.nombre
            ].inventario;
        } else {
          this.inventario = [""];
        }
      }
      this.currentMap = aventura.currentMap;
    });
  }
};
</script>

<style>
.pnj-slots .card[id="4"] .item-wrapper,
.pnj-slots .card[id="7"] .item-wrapper {
  background: radial-gradient(rgb(255, 255, 255, 0.6), transparent) !important;
}
</style>
