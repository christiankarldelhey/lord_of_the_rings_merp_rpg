<template>
  <div
    name="card"
    :id="idSlot"
    @drop="drop($event)"
    @dragover.prevent
    @click="selectItem"
    class="droppable card"
  >
    <item
      v-if="isSlotEmpty()"
      :id="itemInfo.id"
      :idItem="itemInfo.id"
      :itemInfo="itemInfo"
    >
    </item>
  </div>
</template>

<script>
import Item from "~/components/item.vue";
import * as firebase from "firebase/app";
import "firebase/storage";
import "firebase/database";

export default {
  props: ["idSlot", "inventario", "changeItemPlace", "newItem"],
  data: () => ({
    itemInfo: ""
  }),
  components: {
    Item
  },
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
      let user = this.$store.getters.getPj;
      if (this.hasItem === true) {
        //Escribo item seleccionado a firebase
        firebase
          .database()
          .ref(`pjs/${user}/itemSelected`)
          .set(this.itemInfo);
        this.$store.commit("selectItem", this.itemInfo);
      } else {
        this.itemInfo = "";
        firebase
          .database()
          .ref(`pjs/${user}/itemSelected`)
          .set(this.itemInfo);
        // this.newItem(this.idSlot);
      }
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

<style></style>
