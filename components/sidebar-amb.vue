<template>
  <div>
    <!-- <vue-plyr
      :key="currentSound"
      :options="{
        hideControls: false
      }"
      ref="player"
    >
      <div
        class="yt-player"
        data-plyr-provider="youtube"
        :data-plyr-embed-id="soundList[currentSound]"
      ></div>
    </vue-plyr> -->

    <div class="row">
      <div class="col-12 px-3">
        <div>
          <div class="card-body">
            <label for="precio">Sonido actual</label>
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
            <label for="precio">Imagen actual</label>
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
            <div @click="confirmImage" class="mt-2 btn btn-merp mb-4 ml-0">
              Mostrar imagen a PJs
            </div>
            <div class="mt-4">
              <div v-b-toggle.collapse-1 class="btn btn-merp mb-4 ml-0">
                <b style="font-size:18px">+</b> Sonido nuevo
              </div>
              <div v-b-toggle.collapse-2 class="btn btn-merp mb-4 ml-0">
                <b style="font-size:18px">+</b> Imagen nueva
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
            <div v-if="this.currentPoints" class="form-group">
              <label for="categoria" class="">Venta</label>
              <select
                v-model="venta"
                name="categoria"
                id="categoria"
                size="sm"
                class="form-control"
              >
                <option>Sin venta</option>
                <option
                  v-for="(point, i) in Object.keys(currentPoints)"
                  :key="i"
                  >{{ point }}</option
                >
              </select>
            </div>
            <template v-if="this.currentPoints">
              <div>
                <button
                  @click="updateKart"
                  v-if="venta != 'Sin venta'"
                  class="btn btn-merp ml-0"
                  :disabled="kartToggle"
                >
                  Actualizar venta a Pjs
                </button>
                <button
                  @click="openModal"
                  v-if="venta != 'Sin venta'"
                  class="btn btn-merp ml-0"
                >
                  Abrir modal de venta
                </button>
              </div>
            </template>
          </div>
        </div>
      </div>
    </div>
    <b-modal
      v-if="this.currentPoints"
      size="xl"
      id="puntoVenta"
      :title="venta"
      hide-footer
    >
      <inventario-modal :venta="this.currentPoints[this.venta]">
      </inventario-modal>
    </b-modal>
  </div>
</template>

<script>
import * as firebase from "firebase/app";
import "firebase/storage";
import "firebase/database";
import VuePlyr from "vue-plyr";
import Multiselect from "vue-multiselect";
import InventarioModal from "~/components/inventario-modal.vue";

export default {
  data() {
    return {
      currentSound: "",
      currentImage: "",
      soundList: {},
      imageList: {},
      newSoundName: "",
      newSoundUrl: "",
      newImgName: "",
      newImgUrl: "",
      venta: "Sin venta",
      currentPoints: [],
      player: {},
      kartToggle: true
    };
  },
  methods: {
    calculateTotal() {},
    updateKart() {
      if (this.venta != "Sin venta") {
        let inventario = this.currentPoints[this.venta].inventario;
        firebase
          .database()
          .ref(`pjs/${this.user}/carrito/`)
          .set(inventario);
      }
      this.kartToggle = true;
    },
    openModal() {
      this.$bvModal.show("puntoVenta");
    },
    // updateVideo() {
    //   this.player.play();
    //   console.log("hola");
    // },
    // setPlayer(player) {
    //   this.player = player;
    //   console.log(this.player);
    // },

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
    confirmImage() {
      firebase
        .database()
        .ref(`/Ambient/currentImage`)
        .set(this.currentImage);
    }
  },
  mounted() {
    // this.player = this.$refs.player.player;
    // Store in data
    // this.player = new VuePlyr(".yt-player");
    // this.updateVideo();
  },
  created() {
    this.user = this.$store.getters.getPj;
    let ref = firebase.database().ref(`/Ambient/`);
    ref.on("value", snapshot => {
      const amb = snapshot.val();
      this.currentSound = amb.currentSound;
      this.soundList = amb.soundList;
      this.currentImage = amb.currentImage;
      this.imageList = amb.imageList;
      this.venta = amb.currentSale;
    });
    let ref2 = firebase.database().ref(`/`);
    ref2.on("value", snapshot => {
      const val = snapshot.val();
      this.currentPoints =
        val.Aventuras[val.currentGame].mapas[
          val.Aventuras[val.currentGame].currentMap
        ].puntos;
      console.log("created", this.currentPoints);
    });
  },
  watch: {
    currentSound(newValue, oldValue) {
      firebase
        .database()
        .ref(`/Ambient/currentSound`)
        .set(newValue);
      // this.updateVideo();
    },
    venta(newValue, oldValue) {
      this.kartToggle = false;
    }
    // currentImage(newValue, oldValue) {
    //   firebase
    //     .database()
    //     .ref(`/Ambient/currentImage`)
    //     .set(newValue);
    // }
  }
};
</script>

<style lang="css" scoped>
.inventory {
  height: auto !important;
}
</style>
