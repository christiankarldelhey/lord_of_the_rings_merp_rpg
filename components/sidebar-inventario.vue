<template>
  <div>
    <div class="row">
      <div class="col-12 px-0" :class="'pnj' ? 'pnj-slots' : ''">
        <div
          class="slot-pnj"
          v-for="(n, i) in type === 'pnj' ? 16 : 48"
          :key="i"
        >
          <slot-inv
            :user="user"
            :idSlot="String(i)"
            :inventario="inventario"
            :changeItemPlace="changeItemPlace"
            :from="pnj ? ['pnj', pnj.nombre] : ['punto', point.nombre]"
          >
          </slot-inv>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import SlotInv from "~/components/slot.vue";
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
      inventario: [],
      currentEmptySlotId: "",
      currentMap: ""
    };
  },
  components: {
    SlotInv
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
      console.log("pnjhab", this.pnj.habilidades);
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
      if (aventura.currentDjMap && this.user === "Dj") {
        this.currentMap = aventura.currentDjMap;
      } else {
        this.currentMap = aventura.currentMap;
      }
      if (this.type === "pnj") {
        if (aventura.Pnjs[this.pnj.nombre].inventario != undefined) {
          this.inventario = aventura.Pnjs[this.pnj.nombre].inventario;
        } else {
          this.inventario = [""];
        }
      } else {
        if (
          aventura.mapas[this.currentMap].puntos[this.point.nombre]
            .inventario != undefined
        ) {
          this.inventario =
            aventura.mapas[this.currentMap].puntos[
              this.point.nombre
            ].inventario;
        } else {
          this.inventario = [""];
        }
      }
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
