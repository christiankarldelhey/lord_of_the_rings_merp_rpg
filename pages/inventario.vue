<template>
  <div class="inventory">
    <div style="padding-right:30px; padding-left:30px;">
      <div class="row">
        <div class="col-4 pj-slots pr-0">
          <p class="mb-0">
            Equipo puesto {{ getWeight("equipo") }} kg
            <span v-if="this.penxcarga !== 0"
              >( Pen. por carga: -{{ this.penxcarga }})</span
            >
          </p>
          <slot-inv
            v-for="(n, i) in 24"
            :user="user"
            :key="i"
            name="puesto"
            :idSlot="String(i)"
            :inventario="inventario"
            :changeItemPlace="changeItemPlace"
            :from="['pjInventario', user]"
          >
          </slot-inv>
        </div>
        <div class="col-2 px-0">
          <div v-if="familiares" class="row" style="margin-bottom: 55px;">
            <div
              class="col-12"
              :style="{ backgroundImage: `url(${familiares[famIndex].min})` }"
              style="z-index: 1000;"
            >
              <p class="mb-0 mr-2 pr-4">
                <i
                  v-if="famIndex > 0"
                  class="fa fa-chevron-left pull-left"
                  aria-hidden="true"
                  style="mr-2 font-size: 14px; opacity:0.9; cursor:pointer;"
                  @click="famIndex = famIndex - 1"
                ></i>
                {{ familiares[famIndex].nombre }} ({{
                  familiares[famIndex].type
                }})
                <i
                  v-if="
                    familiares.length > 1 && familiares.length != famIndex + 1
                  "
                  class="fa fa-chevron-right pull-right"
                  aria-hidden="true"
                  style="font-size: 14px; opacity:0.9; cursor:pointer;"
                  @click="famIndex = famIndex + 1"
                ></i>
              </p>
              <slot-inv
                v-for="(n, i) in 12"
                :user="user"
                name="caballo"
                :key="i + 2000 * (famIndex + 1)"
                :idSlot="String(i + 2000 * (famIndex + 1))"
                :inventario="inventario"
                :changeItemPlace="changeItemPlace"
                :from="['pjInventario', user]"
              >
              </slot-inv>
            </div>
          </div>
          <div class="row">
            <div class="col-12">
              <p class="mb-0">
                Piso
              </p>
              <slot-inv
                v-for="(n, i) in 12"
                :user="user"
                name="piso"
                :key="i + 1000"
                :idSlot="String(i + 1000)"
                :inventario="inventario"
                :changeItemPlace="changeItemPlace"
                :from="['pjInventario', user]"
              >
              </slot-inv>
            </div>
          </div>
        </div>
        <div class="col-6">
          <p class="mb-0">Equipo en mochila {{ getWeight("guardado") }}kg</p>
          <slot-inv
            v-for="(n, i) in 54"
            :user="user"
            name="mochila"
            :key="i + 24"
            :idSlot="String(i + 24)"
            :inventario="inventario"
            :changeItemPlace="changeItemPlace"
            :from="['pjInventario', user]"
          >
          </slot-inv>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import SlotInv from "~/components/slot.vue";
import penporcarga from "~/store/penalizacion-carga.json";
import * as firebase from "firebase/app";
import "firebase/storage";
import "firebase/database";

export default {
  layout: "dashboard",
  data() {
    return {
      familiares: false,
      famIndex: 0,
      informacion: "",
      user: "",
      mode: "",
      selectedItem: "",
      inventario: "",
      peso: 80,
      penxcarga: false,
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
    SlotInv
  },
  methods: {
    armaduraEspecial(type, operator) {
      // console.log(type, operator);
      //Busco la habilidad del objeto relacionado
      let info = this.informacion;
      let actionType;
      if (type === "grebas") {
        actionType = "MM";
      }
      if (type === "brazales") {
        actionType = "BO";
      }
      info.forEach(function(hab, index) {
        if (hab.final === actionType && operator === "add") {
          let oldValue;
          isNaN(hab.obj) ? (oldValue = 0) : (oldValue = hab.obj);
          hab.obj = oldValue - 5;
          hab.total = hab.total - 5;
          // console.log(operator, actionType, hab);
        }
        if (hab.final === actionType && operator === "subs") {
          let oldValue;
          isNaN(hab.obj) ? (oldValue = 0) : (oldValue = hab.obj);
          hab.obj = oldValue + 5;
          hab.total = hab.total + 5;
          // console.log(operator, actionType, hab);
        }
      });
      firebase
        .database()
        .ref(`pjs/${this.user}/habilidades`)
        .set(info);
    },
    objectsHandler(item, operator, order) {
      // debugger;
      //Busco la habilidad a la que se relaciona el item en mis habilidades
      // console.log("objectsHandler item", item);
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
          item.bon2 === undefined ? (bon = 0) : (bon = item.bon2);
        } else {
          return;
        }
      }
      //Busco la habilidad del objeto relacionado
      let newInfo = info.filter(i => i.name === hab)[0];
      // console.log("habilidad del objeto relacionado", newInfo);
      if (hab) {
        // debugger;
        //Encuentro el index de esa habilidad en mi data
        let indexInfo = info.indexOf(newInfo);
        // console.log("indexInfo", indexInfo);
        if (operator === "add") {
          // console.log("add", order, bon);
          info[indexInfo].obj = info[indexInfo].obj + bon;
          info[indexInfo].total = info[indexInfo].total + bon;
        }
        if (operator === "subs") {
          // console.log("subs", order, bon);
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
        if (
          itemFound[0].categoria === "Contenedor" &&
          slot.id >= 24 &&
          slot.id < 1000
        ) {
          alert("No podes poner tu mochila dentro de la mochila!");
          return;
        }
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
            if (
              itemFound[0].especial &&
              itemFound[0].categoria === "Armadura"
            ) {
              this.armaduraEspecial(itemFound[0].especial, "add");
            }
          }
          //Si el item va de puesto al equipo
          if (slot.id >= 24 && originalPosition <= 23) {
            console.log("DE ADENTRO A AFUERA");
            this.objectsHandler(itemFound[0], "subs", 1);
            this.objectsHandler(itemFound[0], "subs", 2);
            if (
              itemFound[0].especial &&
              itemFound[0].categoria === "Armadura"
            ) {
              this.armaduraEspecial(itemFound[0].especial, "subs");
            }
          }
        }
        //Si es un ARMA
        if (itemFound[0].categoria === "Arma") {
          // console.log("es un arma");
          if (
            (slot.id === "8" &&
              originalPosition != 8 &&
              originalPosition != 11) ||
            (slot.id === "11" &&
              originalPosition != 8 &&
              originalPosition != 11)
          ) {
            // console.log("en la mano");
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
          // console.log("armadura");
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
            // console.log("saco armadura");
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
          // console.log("saco de la mano");
          let side;
          originalPosition == "8" ? (side = "der") : (side = "izq");
          firebase
            .database()
            .ref(`pjs/${user}/enMano/${side}`)
            .set({ name: "Mano vacía" });
        }
      }
    },
    getWeight(type) {
      let total = 0;
      let filtered;
      let user = this.user;
      if (this.inventario) {
        //Si es equipo solo filtra lo que no es ropa ni armadura
        if (type === "equipo") {
          filtered = this.inventario.filter(
            item =>
              item.slotid < 24 &&
              item.categoria !== "Ropa" &&
              item.categoria !== "Armadura"
          );
        }
        if (type === "guardado") {
          filtered = this.inventario.filter(
            item => item.slotid >= 24 && item.slotid < 1000
          );
        }
        filtered.forEach(function(item, index) {
          if (item.kg === undefined) {
            item.kg = 0;
          }
          total = total + item.kg;
        });
        if (type === "guardado") {
          this.getMochilaWeight(total);
        }
        if (type === "equipo") {
          firebase
            .database()
            .ref(`pjs/${user}/pesoEquipo`)
            .set(total);
          this.getPenalization(total);
        }
        console.log("getWeight", type, total);
        return total.toFixed(1);
      }
    },
    getPenalization(total) {
      console.log("getPen");
      let user = this.user;
      //Encuentro el rango de valores segun el peso del personaje
      let rango = penporcarga.filter(
        item => this.peso >= item.min && this.peso <= item.max
      );
      rango = rango[0];
      // console.log("rango", rango);
      //Me fijo en cada rango de valores y filtro a ver si coincide con el peso que lleva el PJ
      let penalization = this.penxcarga;
      if (total >= 8) {
        Object.keys(rango).forEach(function(keys, index) {
          let keysArray = keys.split("-");
          let keyMin = parseInt(keysArray[0]);
          let keyMax = parseInt(keysArray[1]);
          if (total >= keyMin && total <= keyMax) {
            // console.log(rango[keys]);
            penalization = rango[keys];
            firebase
              .database()
              .ref(`pjs/${user}/penPorCarga`)
              .set(rango[keys]);
            console.log("DATA WRITTEN");
          }
        });
        return;
      }
      if (total < 8) {
        firebase
          .database()
          .ref(`pjs/${user}/penPorCarga`)
          .set(0);
      }
      return;
    },
    getMochilaWeight(total) {
      let itemFound = this.inventario.filter(
        item => item.categoria == "Contenedor"
      );
      // console.log(itemFound);
      if (itemFound.length !== 0) {
        //Busco el index del item en el state
        let indexItem = this.inventario.indexOf(itemFound[0]);
        //Modifico el data con la nueva posicion
        let newState = this.inventario;
        newState[indexItem].kg = parseInt(total) + 2;
        this.inventario = newState;
        firebase
          .database()
          .ref(`pjs/${this.user}/inventario`)
          .set(this.inventario);
      }
      return;
    }
  },
  watch: {
    penxcarga(newValue, oldValue) {
      if (newValue !== oldValue && oldValue !== false) {
        // debugger;
        console.log("oldValue", oldValue, "newValue", newValue);
        let info = this.informacion;
        info.forEach(function(hab, index) {
          if (hab.final === "MM") {
            let oldObjValue;
            isNaN(hab.obj) ? (oldObjValue = 0) : (oldObjValue = hab.obj);
            hab.obj = oldObjValue + oldValue - newValue;
            hab.total = hab.total + oldValue - newValue;
          }
        });
        firebase
          .database()
          .ref(`pjs/${this.user}/habilidades`)
          .set(info);
      }
    }
  },
  created() {
    this.user = this.$store.getters.getPj;
    let ref = firebase.database().ref(`pjs/${this.$store.getters.getPj}`);
    ref.on("value", snapshot => {
      const pj = snapshot.val();
      pj.familiares
        ? (this.familiares = pj.familiares)
        : (this.familiares = false);
      this.mode = pj.itemEditMode;
      this.inventario = pj.inventario;
      this.penxcarga = pj.penPorCarga;
      this.selectedItem = pj.itemSelected;
      this.informacion = pj.habilidades;
      let peso = pj.habilidades.filter(item => item.name === "Peso");
      this.peso = peso[0].descripcion;
    });
    //Encuentro el peso del PJ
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
