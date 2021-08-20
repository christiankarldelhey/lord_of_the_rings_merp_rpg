<template>
  <div
    name="card"
    style="position: relative"
    :id="idSlot"
    @drop="drop($event)"
    @dragover.prevent
    @click="selectItem"
    @contextmenu="openPopover($event)"
    class="droppable card"
  >
    <div
      class="inv-logo"
      v-if="
        (from[0] === 'pnj' && idSlot === '4') ||
          (from[0] === 'pnj' && idSlot === '7') ||
          (from[0] === 'pjInventario' && idSlot === '8') ||
          (from[0] === 'pjInventario' && idSlot === '11')
      "
    >
      <img width="16" src="~/static/img/manoo.png" alt="" />
    </div>
    <div class="inv-logo" v-if="from[0] === 'pjInventario' && idSlot === '10'">
      <img
        width="16"
        style="opacity: 0.4;"
        src="~/static/img/armadura.png"
        alt=""
      />
    </div>
    <item
      v-if="isSlotEmpty()"
      :id="itemInfo.id"
      :idItem="itemInfo.id"
      :itemInfo="itemInfo"
    >
    </item>
    <b-popover
      :target="idSlot"
      :show="popoverShow"
      triggers=""
      placement="top"
      @blur="closePopover"
    >
      <template v-slot:title>Pasar item a compañero </template>
      <form action="">
        <div class="form-group">
          <select
            v-model="toPj"
            @change="getInventarioPJ"
            name="pj"
            id="pj"
            class="form-control"
          >
            <option v-if="user !== 'Baader'">Baader</option>
            <option v-if="user !== 'Biriuk'">Biriuk</option>
            <option v-if="user !== 'Icaro'">Icaro</option>
            <option v-if="user !== 'Lolindir'">Lolindir</option>
            <option v-if="user !== 'Soma'">Soma</option>
          </select>
        </div>
        <footer class="modal-footer">
          <button type="button" class="btn btn-secondary" @click="closePopover">
            Cancelar
          </button>
          <button
            :disabled="!toPj"
            type="button"
            class="btn btn-primary"
            @click="pasarItem(itemInfo)"
          >
            Pasar item
          </button>
        </footer>
      </form>
    </b-popover>
  </div>
</template>

<script>
import Item from "~/components/item.vue";
import * as firebase from "firebase/app";
import "firebase/storage";
import "firebase/database";

export default {
  props: ["user", "idSlot", "inventario", "changeItemPlace", "from"],
  data: () => ({
    itemInfo: "",
    popoverShow: false,
    toPj: "",
    inventarioPj: null,
    idNewObject: null
  }),
  components: {
    Item
  },
  // created() {
  //   console.log("created");
  // },
  methods: {
    //Nos fijamos si el slot esta vacio, sino lo populamos
    isSlotEmpty() {
      if (this.inventario) {
        let r = this.inventario.filter(item => item.slotid == this.idSlot);
        this.itemInfo = r[0];
        if (r.length > 0) {
          this.hasItem = true;
          return true;
        } else {
          this.hasItem = false;
          return false;
        }
      }
    },
    selectItem() {
      let user = this.user;
      //Muestro el footer en Aventuras
      if (user === "Dj" && this.$route.path === "/aventuras") {
        firebase
          .database()
          .ref(`Dj/showFooter`)
          .set(true);
      }
      if (this.hasItem === true) {
        //Escribo item seleccionado a firebase
        if (this.user === "Dj") {
          firebase
            .database()
            .ref(`Dj/itemSelected`)
            .set(this.itemInfo);
        } else {
          firebase
            .database()
            .ref(`pjs/${user}/itemSelected`)
            .set(this.itemInfo);
        }
      } else {
        this.itemInfo = "";
        //Si el user es Dj
        if (this.user === "Dj") {
          firebase
            .database()
            .ref(`Dj/itemSelected`)
            .set(this.itemInfo);
          firebase
            .database()
            .ref(`Dj/itemEditMode`)
            .set(this.idSlot);
          //Si el user es PJ
        } else {
          firebase
            .database()
            .ref(`pjs/${user}/itemSelected`)
            .set(this.itemInfo);
          firebase
            .database()
            .ref(`pjs/${this.user}/itemEditMode`)
            .set(this.idSlot);
        }
        if (this.from[0] === "pnj") {
          return;
        }
      }
      if (this.from[0] != "pjInventario") {
        firebase
          .database()
          .ref(`Dj/currentInventario`)
          .set(this.from);
      }
    },
    openPopover(e) {
      console.log("click derecho");
      this.popoverShow = !this.popoverShow;
      e.preventDefault();
    },
    closePopover(e) {
      this.popoverShow = false;
      e.preventDefault();
    },
    async getInventarioPJ() {
      let ref = await firebase.database().ref(`pjs/${this.toPj}`);
      ref.on("value", snapshot => {
        const invPj = snapshot.val();
        this.inventarioPj = invPj.inventario;
        this.idNewObject = invPj.id;
      });
      // console.log("getInventarioPJ", this.toPj, invPj.id);
      // console.log("fin getInventarioPJ");
    },
    pasarItem(item) {
      //Borro el item si es de un PJ a otro
      if (this.user !== "Dj") {
        let user = this.user;
        //Capture index of item to erase
        let indexItem = this.inventario.indexOf(
          this.inventario.filter(i => i.id === item.id)[0]
        );
        //Delete element in the index
        this.inventario.splice(indexItem, 1);
        firebase
          .database()
          .ref(`pjs/${user}/inventario`)
          .set(this.inventario);
        firebase
          .database()
          .ref(`pjs/${user}/itemSelected`)
          .set("");
      }
      //Cambio de lugar el item
      let newState = this.inventarioPj;
      //Le asigno un id unico al nuevo elemento y subo el numero del id de cada PJ
      item.id = this.idNewObject + 1;
      firebase
        .database()
        .ref(`pjs/${this.toPj}/id`)
        .set(item.id);
      let newItem = item;
      //Le digo al item que tome la posicion 0 en el inventario del compañero
      newItem.slotid = 1000;
      newState.push(newItem);
      console.log("item a mover", newItem);
      // newState[newState.length - 1].slotid = 0;
      console.log(newState);
      setTimeout(() => {
        firebase
          .database()
          .ref(`pjs/${this.toPj}/inventario`)
          .set(newState);
        console.log("DATA WRITTEN");
      }, 3000);
      // item.slotid = originalSlotid;
      this.popoverShow = false;
    },
    drop(e) {
      //Transfiero la data del item a el slot
      e.preventDefault();
      const data = e.dataTransfer.getData("transfer");
      this.changeItemPlace(data, e.target);
    }
  }
};
</script>

<style>
.inv-logo {
  position: absolute;
  bottom: 5px;
  left: 62px;
}
</style>
