<template>
  <div class="modal-body">
    <form class="">
      <div class="form-group">
        <label for="examplePassword" class="">Subi o cambia la imagen</label>
        <input
          name="file"
          id="exampleFile"
          type="file"
          class="form-control-file"
          @change="handleUpload($event)"
        />
        <progress class="col-4" :value="this.uploadValue" max="100"> </progress>
        <div class="col-12">
          <img width="150" :src="setSource(this.item)" alt="" />
        </div>
      </div>
      <div class="form-group">
        <label for="name" class="">Nombre del lugar</label>
        <input
          name="name"
          id="name"
          placeholder="description"
          type="text"
          class="form-control"
          @change="handleInput($event)"
          :value="this.item.name"
        />
      </div>
      <div class="form-group">
        <label for="tipo" class="">Tipo de lugar</label>
        <select
          name="tipo"
          id="tipo"
          class="form-control"
          @change="handleInput($event)"
          :value="this.item.tipo"
        >
          <option>aldea</option>
          <option>pueblo</option>
          <option>ciudad</option>
          <option>ciudad fortaleza</option>
          <option>fortaleza</option>
          <option>castillo</option>
          <option>mansion</option>
          <option>mina enana</option>
          <option>ciudad en ruinas</option>
          <option>castillo en ruinas</option>
          <option>torre</option>
          <option>puente</option>
          <option>lugar destacado</option>
          <option>colina</option>
          <option>bosque</option>
          <option>rio</option>
        </select>
      </div>
      <div class="form-group">
        <label for="pop" class="">Poblacion</label>
        <input
          name="pop"
          id="pop"
          placeholder="description"
          type="number"
          class="form-control"
          @change="handleInput($event)"
          :value="this.item['pop']"
        />
      </div>
      <div class="form-group">
        <label for="pop" class="">Raza/Reino</label>
        <input
          name="raza"
          id="raza"
          placeholder="description"
          type="text"
          class="form-control"
          @change="handleInput($event)"
          :value="this.item.raza"
        />
      </div>
      <div class="form-group">
        <label for="desc" class="">Descripción del punto</label>
        <textarea
          name="desc"
          @change="handleInput($event)"
          id="desc"
          placeholder="descripción"
          type="text"
          class="form-control"
          :value="this.item.desc"
          rows="4"
        >
        </textarea>
      </div>
      <div class="form-group">
        <label for="visiblePjs" class="">¿Visible para los PJS?</label>
        <select
          name="visiblePjs"
          id="visiblePjs"
          class="form-control"
          @change="handleInput($event)"
          :value="this.item.visiblePjs"
        >
          <option>Visible</option>
          <option>Invisible</option>
        </select>
      </div>
      <footer id="my-modal___BV_modal_footer_" class="modal-footer">
        <button
          type="button"
          class="btn btn-secondary"
          @click="handleModal('hide')"
        >
          Cancel
        </button>
        <button type="button" class="btn btn-primary" @click="uploadPoint">
          Subir Locacion
        </button>
      </footer>
    </form>
  </div>
</template>

<script>
import * as firebase from "firebase/app";
import "firebase/storage";
import "firebase/database";
import Multiselect from "vue-multiselect";

export default {
  data() {
    return {
      uploadValue: 0,
      item: {},
      locations: "",
      currentCoordinates: ""
    };
  },
  props: ["currentLocation", "handleModal", "modePoint", "setSource"],
  methods: {
    handleInput(event) {
      let value;
      isNaN(event.target.value)
        ? (value = event.target.value)
        : (value = parseInt(event.target.value));
      this.$set(this.item, [event.target.name], value);
      console.log(this.item);
    },
    //Subo img del punto
    handleUpload(event) {
      console.log(event.target.files[0]);
      const file = event.target.files[0];
      const storageRef = firebase.storage().ref(`/Maps/${file.name}`);
      const task = storageRef.put(file);
      task.on(
        "state_changed",
        snapshot => {
          let percentage =
            (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
          this.uploadValue = percentage;
        },
        error => {
          console.log(error.message);
        },
        () => {
          storageRef.getDownloadURL().then(url => {
            this.item.url = url;
          });
        }
      );
    },
    uploadPoint() {
      let newState = this.locations.data.features;
      if (this.modePoint === "edit") {
        console.log(this.item, this.currentLocation.name);
        console.log(newState);
        let itemFound = newState.filter(
          res => res.properties.name === this.currentLocation.name
        );
        // Busco el index del item en el state
        let indexItem = newState.indexOf(itemFound[0]);
        console.log(newState[indexItem].properties);
        newState[indexItem].properties = this.item;
        console.log("new", newState[indexItem].properties);
        console.log(newState);
      }
      if (this.modePoint === "new") {
        let item = this.item;
        console.log(item);
        let coors = this.currentCoordinates;
        let id =
          Date.now().toString(36) +
          Math.random()
            .toString(36)
            .substr(2);
        let newItem = {
          type: "Feature",
          properties: item,
          geometry: {
            coordinates: coors,
            type: "Point"
          },
          id: id
        };
        newState = [...newState, newItem];
        console.log(newState);
      }
      firebase
        .database()
        .ref(`/MapLocations/data/features`)
        .set(newState);
      firebase
        .database()
        .ref(`/MapLocations/currentMapLocation`)
        .set(this.item);
      firebase
        .database()
        .ref(`/MapLocations/updateMap`)
        .set(!this.updateMap);
      this.handleModal("sidebar-location-point", "hide");
    }
  },

  created() {
    this.user = this.$store.getters.getPj;
    let ref = firebase.database().ref(`/MapLocations`);
    ref.on("value", snapshot => {
      const locations = snapshot.val();
      this.locations = locations;
      this.updateMap = locations.updateMap;
      this.currentCoordinates = locations.currentCoordinates;
    });
    if (this.modePoint === "edit") {
      console.log(this.modePoint);
      this.item = this.currentLocation;
      //console.log(this.mapas);
    }
  }
};
</script>

<style lang="css" scoped></style>
