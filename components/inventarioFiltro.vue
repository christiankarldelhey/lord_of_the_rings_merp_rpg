<template>
  <form action="" class="row" style="padding-left:20px; padding-right:20px;">
    <div class="col-4">
      <div class="form-group">
        <label for="categoria" class="">Categoría</label>
        <select
          v-model="categoria"
          name="categoria"
          id="categoria"
          size="sm"
          class="form-control"
        >
          <option>Todas las categorias</option>
          <option>Alimento</option>
          <option>Bebida</option>
          <option>Hierba</option>
          <option>Objeto magico</option>
          <option>Supervivencia</option>
          <option>Contenedor</option>
          <option>Herramientas</option>
          <option>Domestico</option>
          <option>Ropa</option>
          <option>Instrumento</option>
          <option>Armadura</option>
          <option>Arma</option>
          <option>Dinero</option>
        </select>
      </div>
    </div>
    <div class="col-4">
      <div class="form-group">
        <label for="categoria" class="">Negocio</label>
        <select
          v-model="tienda"
          name="tienda"
          id="tienda"
          size="sm"
          class="form-control"
        >
          <option>ramos generales</option>
          <option>mercado</option>
          <option>herreria</option>
          <option>flecheria</option>
          <option>orfebreria</option>
          <option>curtidor</option>
          <option>herboristeria</option>
          <option>carpinteria</option>
          <option>establo</option>
          <option>biblioteca</option>
          <option>textiles</option>
          <option>silvestre</option>
        </select>
      </div>
    </div>
    <div class="col-4">
      <div class="form-group">
        <label for="region" class="">Región</label>
        <select
          size="sm"
          v-model="region"
          name="region"
          id="region"
          class="form-control"
        >
          <option>todas</option>
          <option>Gondor</option>
          <option>Rohan</option>
          <option>Eriador</option>
          <option>Rhovanion</option>
          <option>Lindon</option>
          <option>Mordor</option>
          <option>Harad</option>
          <option>Forodwaith</option>
          <option>Arnor</option>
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
      user: "",
      region: "todas",
      tienda: "",
      categoria: "",
      filtered: "",
      inventario: ""
    };
  },
  watch: {
    categoria(newValue, oldValue) {
      // console.log("filtro");
      let itemsFound;
      if (newValue === "Todas las categorias") {
        itemsFound = this.inventario;
      } else {
        // encuentra los items que responden a la query y les asigna slotids en orden
        itemsFound = this.inventario.filter(r => r.categoria == newValue);
        // console.log(itemsFound);
        itemsFound.forEach((el, i) => (el.slotid = i));
        firebase
          .database()
          .ref(`/Dj/inventarioFiltered`)
          .set(itemsFound);
        firebase
          .database()
          .ref(`/Dj/filterBy`)
          .set(["categoria", newValue]);
      }
    },
    tienda(newValue, oldValue) {
      // console.log("filtro");
      this.categoria = "Todas las categorias";
      let itemsFound = this.inventario
        .filter(r => r.hasOwnProperty("tienda"))
        .filter(r => r.tienda.search(newValue) !== -1);
      itemsFound.forEach((el, i) => (el.slotid = i));
      firebase
        .database()
        .ref(`/Dj/inventarioFiltered`)
        .set(itemsFound);
      firebase
        .database()
        .ref(`/Dj/filterBy`)
        .set(["tienda", newValue]);
    },
    region(newValue, oldValue) {
      // console.log("filtro");
      this.categoria = "Todas las categorias";
      let itemsFound = this.inventario
        .filter(r => r.hasOwnProperty("region"))
        .filter(r => r.region.search(newValue) !== -1);
      itemsFound.forEach((el, i) => (el.slotid = i));
      firebase
        .database()
        .ref(`/Dj/inventarioFiltered`)
        .set(itemsFound);
      firebase
        .database()
        .ref(`/Dj/filterBy`)
        .set(["region", newValue]);
    }
  },
  created() {
    console.log("created");
    this.user = this.$store.getters.getPj;
    //Recibe el inventario filtrado de Dj
    // let ref = firebase.database().ref(`/Dj/inventario`);
    let ref = firebase.database().ref(`/Dj/`);
    ref.on("value", snapshot => {
      const dj = snapshot.val();
      this.inventario = dj.inventario;
      this.filtered = dj.inventarioFiltered;
      this[dj.filterBy[0]] = dj.filterBy[1];
      //this.categoria = dj.filterBy[1];
      // firebase.database().ref(`/Dj/inventarioFiltered`).set(inventario);
    });
    //Limpio el filtro siempre antes de empezar
  }
};
</script>
