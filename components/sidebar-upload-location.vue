<template>
  <div class="modal-body">
    <form class="">
      <div class="form-group">
        <label for="examplePassword" class="">Subi la imagen</label>
        <input
          name="file"
          id="exampleFile"
          type="file"
          class="form-control-file"
          @change="handleUpload($event)"
        />
        <progress class="col-4" :value="this.uploadValue" max="100"> </progress>
        <div class="col-12">
          <img width="150" :src="this.item.url" alt="" />
        </div>
      </div>
      <div class="form-group">
        <label for="name" class="">Nombre del mapa</label>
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
        <label for="type" class="">Tipo de mapa</label>
        <select
          name="type"
          id="type"
          class="form-control"
          @change="handleInput($event)"
          :value="this.item.type"
        >
          <option>Regional</option>
          <option>Localidad</option>
          <option>Aventuras</option>
          <option>Casa</option>
          <option>Negocio</option>
        </select>
      </div>
      <div class="form-group">
        <label for="type" class=""
          >Revelar totalidad del mapa a los jugadores?</label
        >
        <select name="type" id="type" class="form-control" v-model="revealAll">
          <option>Niebla de Guerra</option>
          <option>Mapa revelado</option>
        </select>
      </div>
      <div>
        <!-- <label class="typo__label">Personajes no jugadores del mapa</label>
        <multiselect
          v-model="pnjs"
          :options="totalPnjs"
          :multiple="true"
          :searchable="true"
          :preserve-search="true"
          placeholder="Elegi los pnjs de este mapa"
        >
        </multiselect> -->
        <div class="form-group">
          <label for="description" class="">Descripción del lugar</label>
          <textarea
            name="description"
            @change="handleInput($event)"
            id="description"
            placeholder="descripción"
            type="text"
            class="form-control"
            :value="this.item.description"
            rows="8"
          >
          </textarea>
        </div>
      </div>

      <footer id="my-modal___BV_modal_footer_" class="modal-footer">
        <button
          type="button"
          class="btn btn-secondary"
          @click="handleModal('sidebar-location', 'hide')"
        >
          Cancel
        </button>
        <button type="button" class="btn btn-danger" @click="deleteMap(item)">
          Borrar mapa
        </button>
        <button
          v-if="this.modeMap != 'edit'"
          type="button"
          class="btn btn-primary"
          @click="uploadMap"
        >
          Subir mapa
        </button>
        <button
          v-if="this.modeMap === 'edit'"
          type="button"
          class="btn btn-primary"
          @click="editMap"
        >
          Aceptar cambios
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
      revealAll: "Mapa revelado",
      item: {},
      pnjs: "",
      totalPnjs: [],
      oldMapName: "",
      configTemplate: {
        currentImage: "Default",
        currentSound: "Default",
        movilidad: "Movil",
        nombre: "",
        desc:
          "Este punto es para configurar el mapa. Le podes agregar sonido e imagen para ambientarlo. La posicion en la que lo dejes va ser en la que empiecen los jugadores al entrar al mapa. Tambien podes agregarle un inventario si se trata de un negocio",
        type: "Configuracion",
        url:
          "https://firebasestorage.googleapis.com/v0/b/merp-vue.appspot.com/o/Maps%2Fgear-hammer.png?alt=media&token=bb4aec37-c881-4f1d-a448-14896bbcdc74"
      }
    };
  },
  props: ["mapas", "mapInfo", "handleModal", "modeMap", "changeMap"],
  methods: {
    getMapSize() {
      // debugger;
      let img = new Image();
      img.src = this.item.url;
      console.log(img.src);
      img.onload = () => {
        console.log(`the image dimensions are ${img.width}x${img.height}`);
        let imgWidth = img.width;
        let imgHeight = img.height;
        if (img.width > 1400 || img.height > 1400) {
          if (img.width > img.height) {
            imgWidth = 1400;
            imgHeight = (1400 * img.height) / img.width;
            console.log("mas ancho que alto", imgWidth, imgHeight);
          }
          if (img.height > img.width) {
            imgHeight = 1400;
            imgWidth = (1400 * img.width) / img.height;
            console.log("mas alto que ancho", imgWidth, imgHeight);
          }
          if (img.height === img.width) {
            imgHeight = 1400;
            imgWidth = 1400;
            console.log("iguales", imgWidth, imgHeight);
          }
        }
        this.item.size = [imgWidth, imgHeight];
        console.log("acabo de crear el tam", this.item);
      };
    },
    deleteMap(map) {
      if (
        window.confirm(
          "¿Estás seguro querés eliminar el mapa de " + map.name + "?"
        )
      ) {
        if (map.name === "Jugar sin mapa") {
          window.alert("No se puede borrar este mapa");
          return;
        }
        let maps = this.mapas;
        delete maps[map.name];
        firebase
          .database()
          .ref(`/Aventuras/${this.$store.getters.getAventura}/mapas/`)
          .set(maps);
        firebase
          .database()
          .ref(`/Aventuras/${this.$store.getters.getAventura}/currentMap`)
          .set("Jugar sin mapa");
        firebase
          .database()
          .ref(`/Aventuras/${this.$store.getters.getAventura}/currentDjMap`)
          .set(false);
        this.changeMap(true, true);
        this.handleModal("sidebar-location", "hide");
      }
    },
    handleInput(event) {
      let value;
      isNaN(event.target.value)
        ? (value = event.target.value)
        : (value = parseInt(event.target.value));
      this.$set(this.item, [event.target.name], value);
      console.log(this.item);
    },
    //Subo img del mapa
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
    uploadMap() {
      // debugger;
      console.log(this.item);
      if (this.validateName(this.item.name)) {
        alert("Ese nombre ya esta en uso, favor cambialo por otro");
        this.item.name = this.oldMapName;
        return;
      }
      this.item.pnjs = [];
      this.item.invertedVision = false;
      let configName = "Config " + this.item.name;
      this.configTemplate.nombre = configName;
      this.revealAll === "Mapa revelado"
        ? (this.item.revealAll = true)
        : (this.item.revealAll = false);
      this.item.puntos = {};
      this.item.puntos[configName] = this.configTemplate;
      this.getMapSize();
      if (this.item.size) {
        firebase
          .database()
          .ref(
            `/Aventuras/${this.$store.getters.getAventura}/mapas/${this.item.name}`
          )
          .set(this.item);
        firebase
          .database()
          .ref(
            `/Aventuras/${this.$store.getters.getAventura}/currentPercentagePos/${configName}`
          )
          .set([50, 50]);
        this.handleModal("sidebar-location", "hide");
      }
    },
    editMap() {
      console.log(this.item);
      //Si le cambiamos el nombre al mapa
      this.getMapSize();
      this.revealAll === "Mapa revelado"
        ? (this.item.revealAll = true)
        : (this.item.revealAll = false);
      if (this.item.name != this.oldMapName) {
        if (this.validateName(this.item.name)) {
          alert("Ese nombre ya esta en uso, favor cambialo por otro");
          return;
        }
        //Reasignamos el nuevo nombre cada Pnj del mapa (si tiene)
        let mapPnjs = this.item.pnjs;
        let pnjs = this.pnjs;
        let newMapName = this.item.name;
        if (this.item.pnjs) {
          mapPnjs.forEach(function(mapPnj, index) {
            pnjs[mapPnj].mapa = newMapName;
          });
        }
        firebase
          .database()
          .ref(`/Aventuras/${this.$store.getters.getAventura}/Pnjs/`)
          .set(pnjs);
        //Borramos el viejo mapa con nombre viejo
        let maps = this.mapas;
        delete maps[this.oldMapName];
        firebase
          .database()
          .ref(`/Aventuras/${this.$store.getters.getAventura}/mapas/`)
          .set(maps);
        firebase
          .database()
          .ref(`/Aventuras/${this.$store.getters.getAventura}/`)
          .set(this.item.name);
      }
      firebase
        .database()
        .ref(
          `/Aventuras/${this.$store.getters.getAventura}/mapas/${this.item.name}`
        )
        .set(this.item);
      this.handleModal("sidebar-location", "hide");
    },
    validateName(name) {
      return Object.keys(this.mapas).some(j => j === name);
    }
  },
  created() {
    this.user = this.$store.getters.getPj;
    let ref = firebase
      .database()
      .ref(`/Aventuras/${this.$store.getters.getAventura}`);
    ref.on("value", snapshot => {
      const aventura = snapshot.val();
      this.totalPnjs = Object.keys(aventura.Pnjs);
      this.pnjs = aventura.Pnjs;
      this.mapas = aventura.mapas;
    });
    if (this.modeMap === "edit") {
      console.log(this.modeMap);
      this.item = this.mapInfo;
      console.log(this.mapas);
      this.oldMapName = this.mapInfo.name;
    }
  }
};
</script>

<style lang="css" scoped></style>
