<template>
  <form class="row" style="padding-left:10px; padding-right:20px;">
    <div class="col-4">
      <div class="form-group">
        <label for="categoria">
          <span
            @click="selectCategory('categoria')"
            :class="filterType === 'categoria' ? 'active' : 'inactive'"
            >Categoria</span
          >
          |
          <span
            @click="selectCategory('tienda')"
            :class="filterType === 'tienda' ? 'active' : 'inactive'"
            >Negocio</span
          >
          |
          <span
            @click="selectCategory('region')"
            :class="filterType === 'region' ? 'active' : 'inactive'"
            >Región</span
          ></label
        >
        <select
          v-model="filterOption"
          name="categoria"
          id="categoria"
          size="sm"
          class="form-control"
        >
          <option v-for="(option, i) in this[filterType]" :key="i">
            {{ option }}
          </option>
        </select>
      </div>
    </div>
    <div class="col-4"></div>
  </form>
</template>
<script>
import * as firebase from "firebase/app";
import "firebase/storage";
import "firebase/database";

export default {
  data() {
    return {
      region: [
        "todas",
        "Gondor",
        "Rohan",
        "Eriador",
        "Rhovanion",
        "Lindon",
        "Mordor",
        "Harad",
        "Forodwaith",
        "Arnor"
      ],
      tienda: [
        "ramos generales",
        "mercado",
        "herreria",
        "flecheria",
        "orfebreria",
        "curtidor",
        "herboristeria",
        "carpinteria",
        "establo",
        "biblioteca",
        "textiles",
        "silvestre"
      ],
      categoria: [
        "Alimento",
        "Bebida",
        "Hierba",
        "Objeto magico",
        "Supervivencia",
        "Contenedor",
        "Herramientas",
        "Domestico",
        "Ropa",
        "Instrumento",
        "Armadura",
        "Arma",
        "Dinero"
      ],
      filterType: "",
      filterOption: "",
      user: "",
      filtered: ""
    };
  },
  props: ["inventario"],
  methods: {
    selectCategory(newCat) {
      ("init selectCategory");
      this.filterType = newCat;
      this.filterOption = this[newCat][0];
      firebase
        .database()
        .ref(`/Dj/filterBy`)
        .set([newCat, this.filterOption]);
      ("fin selectCategory");
    }
  },
  watch: {
    filterOption(newValue, oldValue) {
      console.log("init filtro");
      let itemsFound = this.inventario
        .filter(r => r.hasOwnProperty(this.filterType))
        .filter(r => r[this.filterType].search(newValue) !== -1);
      itemsFound.forEach((el, i) => (el.slotid = i));
      firebase
        .database()
        .ref(`/Dj/inventarioFiltered`)
        .set(itemsFound);
      firebase
        .database()
        .ref(`/Dj/filterBy`)
        .set([this.filterType, newValue]);
      console.log("fin filtro");
    }
  },
  created() {
    // debugger;
    console.log("init created");
    this.user = this.$store.getters.getPj;
    let ref = firebase.database().ref(`/Dj/`);
    ref.on("value", snapshot => {
      const dj = snapshot.val();
      this.filtered = dj.inventarioFiltered;
      this.filterType = dj.filterBy[0];
      this.filterOption = dj.filterBy[1];
    });
    console.log("fin created");
  }
};
</script>
<style>
span.inactive {
  cursor: pointer;
  opacity: 0.3 !important;
}
span.active {
  font-weight: bold !important;
}
</style>
