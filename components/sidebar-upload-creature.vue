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
          @change="handleUpload($event, 'url')"
        />
        <progress class="col-4" :value="this.uploadValue" max="100"> </progress>
        <div class="col-12">
          <img width="150" :src="this.item.url" alt="" />
        </div>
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
        <div class="col-12">
          <img width="60" :src="this.item.min" alt="" />
        </div>
      </div>
      <div class="form-group">
        <label for="type" class="">Tipo de criatura</label>
        <select
          name="type"
          id="type"
          class="form-control"
          @change="handleInput($event)"
          :value="this.item.type"
        >
          <option>Nueva criatura</option>
          <option v-for="tipo in mapData('Tipo')" :key="tipo">
            {{ tipo }}
          </option>
        </select>
      </div>
      <div class="form-group">
        <label for="nombre" class="">Nombre de la criatura</label>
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
        <label for="tabla" class="">Tabla de ataque</label>
        <select name="tabla" id="tabla" class="form-control">
          <option v-for="tipo in mapData('Tabla de ataque')" :key="tipo">
            {{ tipo }}
          </option>
        </select>
      </div>
      <div class="form-row">
        <div class="col-md-2">
          <div class="form-group">
            <label for="nivel">Nivel</label>
            <input
              name="nivel"
              id="nivel"
              placeholder="nivel"
              type="number"
              @change="handleInput($event)"
              :value="this.item.nivel"
              class="form-control"
            />
          </div>
        </div>
        <div class="col-md-3">
          <div class="form-group">
            <label for="pv">PV</label>
            <input
              name="totalPv"
              id="totalPv"
              placeholder="PV"
              type="number"
              @change="handleInput($event)"
              :value="this.item.totalPv"
              class="form-control"
            />
          </div>
        </div>
        <div class="col-md-2">
          <div class="form-group">
            <label for="bo">BO</label>
            <input
              name="bo"
              id="bo"
              placeholder="BO"
              type="number"
              @change="handleInput($event)"
              :value="this.item.bo"
              class="form-control"
            />
          </div>
        </div>
        <div class="col-md-2">
          <div class="form-group">
            <label for="bd">BD</label>
            <input
              name="bd"
              id="bd"
              placeholder="PV"
              type="number"
              @change="handleInput($event)"
              :value="this.item.bd"
              class="form-control"
            />
          </div>
        </div>
        <div class="col-md-3">
          <div class="form-group">
            <label for="mtsxasa">Mts X asa</label>
            <input
              name="mtsxasa"
              id="mtsxasa"
              placeholder="mts x asa"
              type="number"
              @change="handleInput($event)"
              :value="this.item.mtsxasa"
              class="form-control"
            />
          </div>
        </div>
      </div>
      <div class="form-group">
        <label for="attackType" class="">Tipo de ataque</label>
        <select
          name="attackType"
          id="attackType"
          class="form-control"
          @change="handleInput($event)"
          :value="this.item.attackType"
        >
          <option v-for="tipo in mapData('Tipo de ataque')" :key="tipo">
            {{ tipo }}
          </option>
        </select>
      </div>
      <div class="form-group">
        <label>Tipo de armadura</label>
        <select class="form-control" v-model="armor">
          <option v-for="tipo in mapData('Armadura')" :key="tipo">
            {{ tipo }}
          </option>
        </select>
      </div>
      <div class="form-group">
        <label for="size" class="">Tamaño</label>
        <select
          name="size"
          id="size"
          class="form-control"
          @change="handleInput($event)"
          :value="this.item.size"
        >
          <option v-for="tipo in mapData('Tamaño')" :key="tipo">
            {{ tipo }}
          </option>
        </select>
      </div>
      <div class="form-group">
        <label for="critDef" class="">Critico de defensa</label>
        <select
          name="critDef"
          id="critDef"
          class="form-control"
          @change="handleInput($event)"
          :value="this.item.critDef"
        >
          <option v-for="tipo in mapData('CriticoDef')" :key="tipo">
            {{ tipo }}
          </option>
        </select>
      </div>
      <div class="form-group">
        <label for="critico" class="">Critico</label>
        <select
          name="critico"
          id="critico"
          class="form-control"
          @change="handleInput($event)"
          :value="this.item.critico"
        >
          <option v-for="tipo in mapData('Critico')" :key="tipo">
            {{ tipo }}
          </option>
        </select>
      </div>
      <div class="form-group">
        <label for="mapa" class="">Mapa en el que se encuentra</label>
        <select
          name="mapa"
          id="mapa"
          class="form-control"
          @change="handleInput($event)"
          :value="this.item.mapa"
        >
          <option v-for="(map, i) in Object.keys(mapas)" :key="i">{{
            map
          }}</option>
        </select>
      </div>
      <div class="form-group">
        <label for="mapa" class="">Asignar criatura a jugador?</label>
        <select
          name="owner"
          id="owner"
          class="form-control"
          @change="handleInput($event)"
          :value="this.item.owner"
        >
          <option>No tiene dueño</option>
          <option>Soma</option>
          <option>Biriuk</option>
          <option>Icaro</option>
          <option>Lolindir</option>
          <option>Baader</option>
        </select>
      </div>

      <footer id="my-modal___BV_modal_footer_" class="modal-footer">
        <button
          type="button"
          class="btn btn-secondary"
          @click="handleCreatureModal('sidebar-criatura', 'hide')"
        >
          Cancel
        </button>
        <button
          v-if="this.modeCriatura != 'newCreature'"
          type="button"
          class="btn btn-danger"
          @click="deleteCreature(item.nombre)"
        >
          Borrar criatura
        </button>
        <button type="button" class="btn btn-primary" @click="uploadCreature">
          Subir criatura
        </button>
      </footer>
    </form>
  </div>
</template>

<script>
import Criaturas from "~/store/criaturas.json";
import * as firebase from "firebase/app";
import "firebase/storage";
import "firebase/database";

export default {
  data() {
    return {
      mode: "new",
      arrayFamiliares: false,
      criaturas: false,
      uploadValue: 0,
      uploadValue2: 0,
      armor: false,
      item: {
        mapa: this.currentMap,
        owner: "No tiene dueño"
      },
      pnjs: false,
      aventura: false,
      totalPnjs: [],
      previousMap: null
    };
  },
  props: [
    "mapas",
    "currentMap",
    "modeCriatura",
    "currentPnj",
    "handleCreatureModal",
    "selectElement"
  ],
  methods: {
    mapData(param) {
      let array = this.criaturas.map(a => a[param]);
      array = [...new Set(array)];
      return array;
    },
    handleInput(event) {
      let value;
      isNaN(event.target.value)
        ? (value = event.target.value)
        : (value = parseInt(event.target.value));
      this.$set(this.item, [event.target.name], value);
      console.log(this.item);
      if (
        event.target.name === "type" &&
        event.target.value != "Nueva criatura"
      ) {
        console.log("critaura");
        let result = this.criaturas.filter(
          r => r.Tipo == event.target.value
        )[0];
        let newArmor = {
          [result["Armadura"]]: 0
        };
        this.armor = result["Armadura"];
        console.log(result);
        this.$set(this.item, "tabla", result["Tabla de ataque"]);
        this.$set(this.item, "nivel", result["Nivel"]);
        this.$set(this.item, "bo", result["BO"]);
        this.$set(this.item, "bd", result["BD"]);
        this.$set(this.item, "mtsxasa", result["mtsXasa"]);
        this.$set(this.item, "totalPv", result["PV"]);
        this.$set(this.item, "currentPv", result["PV"]);
        this.$set(this.item, "attackType", result["Tipo de ataque"]);
        this.$set(this.item, "armadura", newArmor);
        this.$set(this.item, "size", result["Tamaño"]);
        this.$set(this.item, "critDef", result["CriticoDef"]);
        this.$set(this.item, "critico", result["Critico"]);
      }
    },
    //Subo img de criatura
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
            this.item[type] = url;
          });
        }
      );
    },
    uploadCreature() {
      let newState = this.item;
      //Agregamos estado de la criatura si es nueva
      if (this.mode === "new") {
        let estado = {
          "Puntos por asalto": {
            pv: 0,
            duracion: 0
          },
          Visible: {
            status: false
          },
          salud: "saludable",
          Aturdido: {
            status: false,
            duracion: 0
          },
          Actividad: {
            value: 0,
            duracion: 0,
            hambre: 0,
            sed: 0,
            cansancio: 0,
            total: 0
          }
        };
        newState.estado = estado;
      }
      newState.armadura = {
        [this.armor]: 0
      };
      this.item = Object.assign({}, this.item, newState);
      //Si no tiene dueño
      if (this.item.owner === "No tiene dueño") {
        this.item.owner = false;
      }
      //Si tiene dueño
      if (this.item.owner && this.item.owner != "No tiene dueño") {
        //Me fijo si tenia otros familiares
        let ref2 = firebase.database().ref(`/pjs/${this.item.owner}`);
        ref2.on("value", snapshot => {
          const pj = snapshot.val();
          if (pj.familiares) {
            this.arrayFamiliares = pj.familiares;
          } else {
            this.arrayFamiliares = false;
          }
        });
        let familiares = this.arrayFamiliares;
        //Si no tenia familiares agregame array vacio
        if (!familiares) {
          familiares = [];
        }
        //En todos los casos suma el nuevo integrante a un array de objetos
        if (this.mode === "new") {
          familiares.push(this.item);
          familiares = [...new Set(familiares)];
        }
        //Si ya existia lo suma al correspondiente elemento
        if (this.mode === "edit") {
          let result = familiares.filter(r => r.nombre === this.item.nombre)[0];
          let index = familiares.indexOf(result);
          familiares[index] = this.item;
        }
        firebase
          .database()
          .ref(`/pjs/${this.item.owner}/familiares/`)
          .set(familiares);
      }

      //Subimos el nombre de la criatura a la info del mapa nuevo
      // debugger;
      console.log(this.mapas, this.item.mapa);
      this.$set(this.item, "criatura", true);
      console.log(
        "holas",
        this.item,
        this.mapas,
        this.item.mapa,
        this.mapas[this.item.mapa].pnjs
      );
      let arrayPnjs = this.mapas[this.item.mapa].pnjs;
      if (arrayPnjs === undefined) {
        arrayPnjs = [];
      }
      arrayPnjs.push(this.item.nombre);
      arrayPnjs = [...new Set(arrayPnjs)];
      firebase
        .database()
        .ref(
          `/Aventuras/${this.$store.getters.getAventura}/mapas/${this.item.mapa}/pnjs`
        )
        .set(arrayPnjs);
      //y la borramos del mapa anterior
      if (this.previousMap != null) {
        console.log("cambiosss");
        let pnjList = this.aventura.mapas[this.previousMap].pnjs;
        console.log("prev", this.previousMap);
        console.log(pnjList);
        let index = pnjList.indexOf(this.item.nombre);
        if (index != -1) {
          pnjList.splice(index, 1);
        }
        console.log(pnjList);
        firebase
          .database()
          .ref(
            `/Aventuras/${this.$store.getters.getAventura}/mapas/${this.previousMap}/pnjs`
          )
          .set(pnjList);
      }
      //Subo criatura
      firebase
        .database()
        .ref(
          `/Aventuras/${this.$store.getters.getAventura}/Pnjs/${this.item.nombre}`
        )
        .set(this.item);
      //La pongo en el mapa
      if (!this.aventura.currentPercentagePos[this.item.nombre]) {
        firebase
          .database()
          .ref(
            `/Aventuras/${this.$store.getters.getAventura}/currentPercentagePos/${this.item.nombre}`
          )
          .set([50, 50]);
      }
      console.log(this.item);
      this.handleCreatureModal("sidebar-criatura", "hide");
    },
    deleteCreature(pnj) {
      this.handleCreatureModal("sidebar-criatura", "hide");
      console.log("delete", pnj);
      delete this.pnjs[pnj];
      firebase
        .database()
        .ref(`/Aventuras/${this.$store.getters.getAventura}/Pnjs`)
        .set(this.pnjs);
      //Quito las posiciones de los pnjs
      let pnjPosition1 = this.aventura.currentPercentagePos;
      let pnjPosition2 = this.aventura.currentPosition;
      let pnjInMap = this.aventura.mapas[this.currentMap].pnjs;
      delete pnjPosition1[pnj];
      delete pnjPosition2[pnj];
      //y las apariciones en el objeto mapa
      const index = pnjInMap.indexOf(pnj);
      if (index > -1) {
        pnjInMap.splice(index, 1);
      }
      //Saco el currentPnj de esa criatura
      this.selectElement("", "currentPnj");
      firebase
        .database()
        .ref(
          `/Aventuras/${this.$store.getters.getAventura}/currentPercentagePos`
        )
        .set(pnjPosition1);
      firebase
        .database()
        .ref(`/Aventuras/${this.$store.getters.getAventura}/currentPosition`)
        .set(pnjPosition2);
      firebase
        .database()
        .ref(
          `/Aventuras/${this.$store.getters.getAventura}/mapas/${this.currentMap}/pnjs`
        )
        .set(pnjInMap);
      console.log(pnjPosition1, pnjPosition2, pnjInMap);
    }
  },
  watch: {
    //Si cambia de mapa lo elimino del anterior
    "item.mapa": function(newVal, oldVal) {
      console.log("cambios");
      this.previousMap = oldVal;
    },
    armor(newVal, oldVal) {
      // debugger;
      console.log(this.item.armadura, newVal);
      this.item.armadura = {
        [newVal]: 0
      };
    }
  },
  created() {
    this.user = this.$store.getters.getPj;
    this.criaturas = Criaturas;
    if (this.modeCriatura != "newCreature") {
      // debugger;
      this.item = this.currentPnj;
      this.armor = Object.keys(this.item.armadura)[0];
      this.mode = "edit";
    }
    // this.item.mapa = this.currentMap;
    let ref = firebase
      .database()
      .ref(`/Aventuras/${this.$store.getters.getAventura}`);
    ref.on("value", snapshot => {
      const aventura = snapshot.val();
      this.aventura = aventura;
      this.pnjs = aventura.Pnjs;
      this.totalPnjs = Object.keys(aventura.Pnjs);
    });
  }
};
</script>

<style lang="css" scoped></style>
