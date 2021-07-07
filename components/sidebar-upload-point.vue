<template>
  <div class="modal-body">
    <form class="">
      <div class="form-group">
        <label class="">Selecciona una imagen para el punto</label>
        <div class="col-12">
          <img
            v-for="(img, i) in imagesPoints"
            :key="i"
            width="45"
            :src="img"
            alt=""
            class="mx-1"
            style="cursor: pointer;"
            @click="selectImg(img)"
          />
        </div>
      </div>
      <div class="form-group">
        <label for="examplePassword" class="">O subi una imagen nueva</label>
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
        <label for="name" class="">Nombre del punto</label>
        <input
          name="nombre"
          id="nombre"
          placeholder="description"
          type="text"
          class="form-control"
          @change="handleInput($event)"
          :value="this.item.nombre"
        />
      </div>
      <div class="form-group">
        <label for="type" class="">Tipo de punto</label>
        <select
          name="type"
          id="type"
          class="form-control"
          @change="handleInput($event)"
          :value="this.item.type"
        >
          <option>Venta</option>
          <option>Objeto contenedor</option>
          <option>Punto</option>
          <option>Configuracion</option>
        </select>
      </div>
      <div class="form-group">
        <label for="description" class="">Descripción del punto</label>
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
        <label for="movilidad" class="">Movilidad</label>
        <select
          name="movilidad"
          id="movilidad"
          class="form-control"
          @change="handleInput($event)"
          :value="this.item.movilidad"
        >
          <option>Movil</option>
          <option>Inmovil</option>
        </select>
      </div>
      <label for="precio">Elegir sonido de ambiente para el punto</label>
      <div class="multi-wrapper">
        <multiselect
          name="accion"
          :options="Object.keys(this.soundList)"
          :multiple="false"
          :searchable="true"
          :preserve-search="true"
          placeholder=""
          v-model="currentSound"
        >
        </multiselect>
      </div>
      <div class="mt-4">
        <div v-b-toggle.collapse-1 class="btn btn-merp mb-4 ml-0">
          <b style="font-size:18px">+</b> Sonido nuevo
        </div>
      </div>
      <b-collapse id="collapse-1" class="mt-2">
        <div class="form-group">
          <label for="precio">Nombre del sonido</label>
          <input
            name="newSoundName"
            id="newSoundName"
            placeholder="Nombre"
            type="text"
            class="form-control"
            v-model="newSoundName"
          />
        </div>
        <div class="form-group">
          <label for="precio">Url del video sonoro</label>
          <input
            name="newSoundUrl"
            id="newSoundUrl"
            placeholder="Nombre"
            type="text"
            class="form-control"
            v-model="newSoundUrl"
          />
        </div>
        <div @click="uploadNewSound" class="btn btn-merp ml-0">
          Aceptar y subir sonido
        </div>
      </b-collapse>
      <label for="precio">Elegir imagen de ambientacion para el punto</label>
      <div class="multi-wrapper">
        <multiselect
          name="accion"
          :options="Object.keys(this.imageList)"
          :multiple="false"
          :searchable="true"
          :preserve-search="true"
          placeholder=""
          v-model="currentImage"
        >
        </multiselect>
      </div>
      <img :src="imageList[currentImage]" alt="" width="100%" />
      <div class="mt-4">
        <div v-b-toggle.collapse-2 class="btn btn-merp mb-4 ml-0">
          <b style="font-size:18px">+</b> Imagen nueva
        </div>
      </div>

      <b-collapse id="collapse-2" class="mt-2">
        <div class="form-group">
          <label for="precio">Nombre de la Imagen</label>
          <input
            name="newImgName"
            id="newImgName"
            placeholder="Nombre"
            type="text"
            class="form-control"
            v-model="newImgName"
          />
        </div>
        <div class="form-group">
          <label for="precio">Url de la imagen</label>
          <input
            name="newImgUrl"
            id="newImgUrl"
            placeholder="Nombre"
            type="text"
            class="form-control"
            v-model="newImgUrl"
          />
        </div>
        <div @click="uploadNewImg" class="btn btn-merp ml-0">
          Aceptar y subir Imagen
        </div>
      </b-collapse>
      <footer id="my-modal___BV_modal_footer_" class="modal-footer">
        <button type="button" class="btn btn-danger" @click="deletePoint">
          Borrar punto
        </button>
        <button
          type="button"
          class="btn btn-secondary"
          @click="handleModal('hide')"
        >
          Cancel
        </button>
        <button
          v-if="modePoint != 'edit'"
          type="button"
          class="btn btn-primary"
          @click="uploadPoint"
        >
          Subir Punto
        </button>
        <button
          v-if="modePoint === 'edit'"
          type="button"
          class="btn btn-primary"
          @click="editPoint"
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
import ImagesPoints from "~/store/imagesPoints.json";

export default {
  data() {
    return {
      currentMap: "",
      uploadValue: 0,
      aventura: "",
      item: {
        url:
          "https://firebasestorage.googleapis.com/v0/b/merp-vue.appspot.com/o/Maps%2Fplain-circle%20(1).png?alt=media&token=4c105f89-205b-4173-b565-27cdf6c73047"
      },
      currentSound: "Default",
      currentImage: "Default",
      soundList: {},
      imageList: {},
      newSoundName: "",
      newSoundUrl: "",
      newImgName: "",
      newImgUrl: "",
      imagesPoints: ImagesPoints,
      oldPointName: "",
      points: ""
    };
  },
  props: ["point", "handleModal", "modePoint"],
  methods: {
    selectImg(src) {
      this.item.url = src;
    },
    uploadNewSound() {
      if (this.newSoundName != "" && this.newSoundUrl != "") {
        let list = this.soundList;
        list[this.newSoundName] = this.newSoundUrl;
        this.soundList = list;
        console.log(this.soundList);
        this.newSoundName = "";
        this.newSoundUrl = "";
        firebase
          .database()
          .ref(`/Ambient/soundList`)
          .set(list);
      } else {
        alert("Tenes que rellenar ambos campos");
      }
    },
    uploadNewImg() {
      if (this.newImgName != "" && this.newImgUrl != "") {
        let list = this.imageList;
        list[this.newImgName] = this.newImgUrl;
        this.imageList = list;
        console.log(this.imageList);
        this.newImgName = "";
        this.newImgUrl = "";
        firebase
          .database()
          .ref(`/Ambient/imageList`)
          .set(list);
      } else {
        alert("Tenes que rellenar ambos campos");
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
    validateName(name) {
      return Object.keys(this.aventura.currentPercentagePos).some(
        j => j === name
      );
    },
    uploadPoint() {
      this.item.currentSound = this.currentSound;
      this.item.currentImage = this.currentImage;
      console.log(this.item);
      if (this.validateName(this.item.nombre)) {
        alert("Ese nombre ya esta en uso, favor cambialo por otro");
        return;
      }
      firebase
        .database()
        .ref(
          `/Aventuras/${this.$store.getters.getAventura}/mapas/${this.currentMap}/puntos/${this.item.nombre}`
        )
        .set(this.item);
      //Cambio posicion
      if (!this.aventura.currentPercentagePos[this.item.nombre]) {
        console.log("no tiene pos");
        firebase
          .database()
          .ref(
            `/Aventuras/${this.$store.getters.getAventura}/currentPercentagePos/${this.item.nombre}`
          )
          .set([50, 50]);
      }
      this.handleModal("sidebar-point", "hide");
    },
    deletePoint() {
      let points = this.points;
      //Borro el punto con nombre viejo
      delete points[this.item.nombre];
      firebase
        .database()
        .ref(
          `/Aventuras/${this.$store.getters.getAventura}/mapas/${this.currentMap}/puntos/`
        )
        .set(points);
      //Borro antigua posicion con nombre viejo y se la adjudico al nuevo
      let position = this.aventura.currentPosition;
      delete position[this.item.nombre];
      firebase
        .database()
        .ref(`/Aventuras/${this.$store.getters.getAventura}/currentPosition/`)
        .set(position);
      //Borro antigua posicion porcentual con nombre viejo y se la adjudico al nuevo
      let percPosition = this.aventura.currentPercentagePos;
      delete percPosition[this.item.nombre];
      firebase
        .database()
        .ref(
          `/Aventuras/${this.$store.getters.getAventura}/currentPercentagePos/`
        )
        .set(percPosition);
      this.handleModal("sidebar-point", "hide");
    },
    editPoint() {
      this.item.currentSound = this.currentSound;
      this.item.currentImage = this.currentImage;
      console.log(this.item);
      //Si le han cambiado el nombre
      if (this.item.nombre != this.oldPointName) {
        if (this.validateName(this.item.nombre)) {
          alert("Ese nombre ya esta en uso, favor cambialo por otro");
          return;
        }
        let points = this.points;
        //Borro el punto con nombre viejo
        delete points[this.oldPointName];
        console.log("cambio");
        firebase
          .database()
          .ref(
            `/Aventuras/${this.$store.getters.getAventura}/mapas/${this.currentMap}/puntos/`
          )
          .set(points);
        //Borro antigua posicion con nombre viejo y se la adjudico al nuevo
        let position = this.aventura.currentPosition;
        let pointPosition = this.aventura.currentPosition[this.oldPointName];
        delete position[this.oldPointName];
        position[this.item.nombre] = pointPosition;
        firebase
          .database()
          .ref(`/Aventuras/${this.$store.getters.getAventura}/currentPosition/`)
          .set(position);
        //Borro antigua posicion porcentual con nombre viejo y se la adjudico al nuevo
        let percPosition = this.aventura.currentPercentagePos;
        let pointPercPosition = this.aventura.currentPercentagePos[
          this.oldPointName
        ];
        delete percPosition[this.oldPointName];
        percPosition[this.item.nombre] = pointPercPosition;
        firebase
          .database()
          .ref(
            `/Aventuras/${this.$store.getters.getAventura}/currentPercentagePos/`
          )
          .set(percPosition);
      }
      //Subo el punto con el nombre cambiado
      firebase
        .database()
        .ref(
          `/Aventuras/${this.$store.getters.getAventura}/mapas/${this.currentMap}/puntos/${this.item.nombre}`
        )
        .set(this.item);
      this.handleModal("sidebar-point", "hide");
    }
  },
  created() {
    this.user = this.$store.getters.getPj;
    let ref = firebase
      .database()
      .ref(`/Aventuras/${this.$store.getters.getAventura}`);
    ref.on("value", snapshot => {
      const aventura = snapshot.val();
      this.aventura = aventura;
      if (aventura.mapas[aventura.currentMap].puntos) {
        this.points = aventura.mapas[aventura.currentMap].puntos;
      }
      this.totalPnjs = Object.keys(aventura.Pnjs);
      this.currentMap = aventura.currentMap;
    });
    let ref2 = firebase.database().ref(`/Ambient/`);
    ref2.on("value", snapshot => {
      const amb = snapshot.val();
      // this.currentSound = amb.currentSound;
      this.soundList = amb.soundList;
      // this.currentImage = amb.currentImage;
      this.imageList = amb.imageList;
    });
    if (this.modePoint === "edit") {
      console.log(this.modePoint);
      this.item = this.point;
      this.oldPointName = this.point.nombre;
      this.item.currentSound
        ? (this.currentSound = this.item.currentSound)
        : (this.currentSound = "Default");
      this.item.currentImage
        ? (this.currentImage = this.item.currentImage)
        : (this.currentImage = "Default");
      //console.log(this.mapas);
    }
  }
};
</script>

<style lang="css" scoped></style>
