<template>
  <div>
    <h2 class="pt-2">Datos del personaje</h2>
    <section class="pt-5">
      <p class="text">
        Sos un {{ selectedProf.name }} de la raza de {{ selectedRace.name }}. A
        continuación subi tu avatar, miniatura, creá tu nombre, nivel y describí
        a tu personaje.
      </p>
      <form>
        <div v-if="pj.url" class="row mb-4">
          <div class="col-6">
            <img height="250" :src="this.pj.min" alt="" />
          </div>
          <div class="col-6">
            <img height="250" :src="pj.url" alt="" />
          </div>
        </div>
        <div class="form-group">
          <label for="examplePassword" class=""
            >Subi la imagen de tu personaje</label
          >
          <input
            name="file"
            id="exampleFile"
            type="file"
            class="form-control-file"
            @change="handleUpload($event, 'url')"
          />
          <progress class="col-4" :value="this.uploadValue" max="100">
          </progress>
        </div>
        <div class="form-group">
          <label for="examplePassword" class=""
            >Subi la miniatura.
            <a
              style="color: white;"
              target="_blank"
              href="https://crop-circle.imageonline.co/es/"
              >Acá</a
            >
            podés recortarla de la que acabas de subir.
          </label>
          <input
            name="file"
            id="exampleFile"
            type="file"
            class="form-control-file"
            @change="handleUpload($event, 'min')"
          />
          <progress class="col-4" :value="this.uploadValue2" max="100">
          </progress>
        </div>
        <!-- <div class="form-group">
          <label for="oficio" class="">Oficio</label>
          <input
            name="oficio"
            id="oficio"
            placeholder="description"
            type="text"
            class="form-control"
          />
        </div> -->
        <div>
          <label class="typo__label"
            >Nombres de {{ this.pj.raza }} para inspiración</label
          >
          <multiselect
            v-model="pj.nombre"
            :options="nombresRaza"
            :multiple="false"
            :searchable="true"
            :preserve-search="true"
            placeholder="Elegi los nombres"
          >
          </multiselect>
        </div>
        <div class="form-group mt-3">
          <label for="nombre" class="mb-0">Nombre</label>
          <small class="form-text text-muted "
            >Podes seguir la recomendación de arriba o crear tu propio
            nombre</small
          >
          <input
            v-model="pj.nombre"
            name="nombre"
            id="nombre"
            placeholder="description"
            type="text"
            class="form-control"
          />
        </div>
        <div class="form-group">
          <label for="nivel" class="">Nivel</label>
          <select
            name="nivel"
            id="nivel"
            class="form-control"
            v-model="pj.nivel"
          >
            <option v-for="(number, i) in 10" :key="i">{{ number }}</option>
          </select>
        </div>
        <!-- <div class="form-group">
          <label for="sexo" class="">Sexo</label>
          <select
            name="sexo"
            id="sexo"
            class="form-control"
            @change="handleInput($event)"
            :value="this.item.sexo"
          >
            <option>Masculino</option>
            <option>Femenino</option>
          </select>
        </div> -->
        <div class="form-group">
          <label for="description" class="mb-0"
            >Descripción del personaje</label
          >
          <small class="form-text text-muted "
            >Podes incluir todo lo que quieras decir de tu personaje:
            Caracteristicas físicas, religión, personalidad, etc</small
          >
          <textarea
            name="description"
            id="description"
            placeholder="descripción"
            type="text"
            class="form-control"
            rows="4"
          >
          </textarea>
        </div>
        <!-- <div v-if="pj.raza">
          <pnj-gallery
            :key="this.pj.raza"
            :raza="pj.raza"
            :pickImage="pickImage"
          >
          </pnj-gallery>
        </div> -->
      </form>
      <div class="text-right pt-4" @click="endCreatePj(pj)">
        <button class="ml-0 btn btn-merp-raza">
          SEGUIR >
        </button>
      </div>
    </section>
  </div>
</template>

<script>
import * as firebase from "firebase/app";
import "firebase/storage";
import "firebase/database";
import Multiselect from "vue-multiselect";
import Names from "~/store/pnj-names.json";
import PnjGallery from "~/components/pnj-gallery.vue";

export default {
  data() {
    return {
      uploadValue: 0,
      uploadValue2: 0,
      pj: false,
      nombresRaza: ["Tito"]
    };
  },
  props: ["selectedProf", "selectedRace", "propsPj"],
  methods: {
    endCreatePj() {
      firebase
        .database()
        .ref(`PjCreation/pj/`)
        .set(this.pj);
      firebase
        .database()
        .ref(`PjCreation/pj/profStats/`)
        .set(this.selectedProf);
      firebase
        .database()
        .ref(`PjCreation/pj/raceStats/`)
        .set(this.selectedRace);
      // this.router.push("editarpj");
    },
    pickImage(image) {
      this.dj.url = image;
    },
    handleUpload(event, type) {
      const file = event.target.files[0];
      const storageRef = firebase
        .storage()
        .ref(`/Aventuras/${this.$store.getters.getAventura}/Pnjs/${file.name}`);
      const task = storageRef.put(file);
      task.on(
        "state_changed",
        snapshot => {
          let percentage =
            (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
          type === "url"
            ? (this.uploadValue = percentage)
            : (this.uploadValue2 = percentage);
        },
        error => {
          console.log(error.message);
        },
        () => {
          storageRef.getDownloadURL().then(url => {
            this.pj[type] = url;
          });
        }
      );
    }
  },
  created() {
    //Traigo el pj
    this.pj = this.propsPj;
  },
  watch: {
    //Cargo los nombres por raza
    "pj.raza": function(newVal, oldVal) {
      let result = Names.filter(r => r.razas.some(j => j === this.pj.raza));
      this.nombresRaza = result[0].nombres;
    }
  }
};
</script>

<style lang="css"></style>
