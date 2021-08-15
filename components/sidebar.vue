<template>
  <div :class="user === 'Dj' ? 'dj-sidebar' : 'pj-sidebar'">
    <!-- Solo si es PJ -->
    <div v-if="user !== 'Dj' && user === lookPj">
      <div style="padding-top:28px; padding-bottom:10px">
        <div
          v-if="this.inWhichPage('ambientacion', this.user)"
          class="btn btn-merp pb-0 pt-0"
          @click="openKart"
        >
          Comprar en negocio
        </div>
      </div>
      <img
        v-if="user === 'Lolindir'"
        class="avatar"
        src="~/static/img/Lolindir-1.jpg"
        alt=""
      />
      <img
        v-if="user === 'Biriuk'"
        class="avatar"
        src="~/static/img/Biriuk.jpg"
        alt=""
      />
      <img
        v-if="user === 'Soma'"
        class="avatar"
        src="~/static/img/soma.jpg"
        alt=""
      />
      <img
        v-if="user === 'Icaro'"
        class="avatar"
        src="~/static/img/Icaro.jpg"
        alt=""
      />
      <img
        v-if="user === 'Baader'"
        class="avatar"
        src="~/static/img/Baader.jpg"
        alt=""
      />
    </div>

    <!-- Si es PJ y esta mirando a un PJ -->
    <div v-if="user !== 'Dj' && user !== lookPj">
      <img class="avatar" :src="getAvatar()" alt="" />
      <form class="mt-4">
        <div
          v-if="
            isPnj() &&
              pnjs[lookPj].owner &&
              pnjs[lookPj].owner === user &&
              !partidaIniciada
          "
        >
          <p>{{ pnjs[lookPj].nombre }} ({{ pnjs[lookPj].type }})</p>
          <div
            v-if="!pnjs[lookPj].estado.inactivo && !pjs[user].estado.montado"
            style="cursor: pointer;"
            @click="montar(pnjs[lookPj].nombre)"
            class="mx-0 mb-2 col-12 btn-merp"
          >
            Montar
          </div>
          <div
            v-if="!pnjs[lookPj].estado.inactivo"
            style="cursor: pointer;"
            @click="separar(pnjs[lookPj].nombre, 'separar')"
            class="mx-0 mb-2 col-12 btn-merp"
          >
            Separarse
          </div>
          <div
            v-else
            style="cursor: pointer;"
            @click="separar(pnjs[lookPj].nombre, 'unirse')"
            class="mx-0 mb-2 col-12 btn-merp"
          >
            Unirse
          </div>
        </div>
        <div v-if="isPnj()" class="form-group">
          <textarea
            name="description"
            id="description"
            placeholder="Escribe sobre este personaje.."
            type="text"
            class="form-control"
            rows="6"
            @change="writeAboutPnj($event)"
            :value="pnjs[lookPj].notes ? pnjs[lookPj].notes : ''"
          >
          </textarea>
        </div>
      </form>
    </div>

    <!-- Si es PJ mirando su PJ -->
    <sidebar-pj
      :partidaIniciada="partidaIniciada"
      :lookPnj="
        pjs[user].estado.montado ? pnjs[pjs[user].estado.montado] : false
      "
      v-if="
        this.$store.getters.getPj !== 'Dj' &&
          this.$store.getters.getPj === lookPj
      "
    >
    </sidebar-pj>

    <!-- Si esta en el Ambiente y es Dj -->
    <sidebar-amb v-if="this.inWhichPage('ambientacion', 'Dj')"> </sidebar-amb>

    <!-- El de aventuras (el sidebar mas comun del dj) -->
    <sidebar-dj-aventura
      v-if="
        this.inWhichPage('aventuras', 'Dj') ||
          this.inWhichPage('inventario-general', 'Dj')
      "
    >
    </sidebar-dj-aventura>

    <!-- Si esta el mapa -->
    <sidebar-location v-if="this.inWhichPage('mapa', 'Dj')"> </sidebar-location>
    <b-modal size="xl" id="puntoVentaPj" hide-footer>
      <inventario-modal> </inventario-modal>
    </b-modal>
  </div>
</template>
<script>
import sidebarPj from "~/components/sidebarPj.vue";
import sidebarDjAventura from "~/components/sidebarDjAventura.vue";
import sidebarLocation from "~/components/sidebar-location.vue";
import sidebarAmb from "~/components/sidebar-amb.vue";
import InventarioModal from "~/components/inventario-modal.vue";
import * as firebase from "firebase/app";
import "firebase/storage";
import "firebase/database";

export default {
  data() {
    return {
      partidaIniciada: "",
      pjs: "",
      user: "",
      pnjs: "",
      lookPj: "",
      carrito: ""
    };
  },
  components: {
    sidebarPj,
    sidebarDjAventura,
    sidebarLocation,
    sidebarAmb
  },
  methods: {
    getPnjNotes() {
      if (this.isPnj()) {
      } else {
        return "";
      }
    },
    writeAboutPnj(e) {
      // console.log(e.target.value);
      let pnjs = this.pnjs;
      pnjs[this.lookPj].notes = e.target.value;
      firebase
        .database()
        .ref(`/Aventuras/${this.$store.getters.getAventura}/Pnjs/`)
        .set(pnjs);
    },
    openKart() {
      firebase
        .database()
        .ref(`pjs/${this.user}/carrito/`)
        .set(this.carrito);
      this.$bvModal.show("puntoVentaPj");
    },
    inWhichPage(page, user) {
      // console.log("currentPath?", $nuxt.$route.name);
      // console.log("que path quiero: ", page, "real path: ", $nuxt.$route.name);
      if ($nuxt.$route.name === page && this.$store.getters.getPj === user) {
        // console.log("entro!!", $nuxt.$route.name);
        return true;
      } else {
        return false;
      }
    },
    isPnj() {
      return Object.keys(this.pnjs).some(j => j === this.lookPj);
    },
    getAvatar() {
      if (this.isPnj()) {
        return this.pnjs[this.lookPj].url;
      } else {
        return this.pjs[this.lookPj].url;
      }
    },
    montar(nombre) {
      firebase
        .database()
        .ref(`pjs/${this.$store.getters.getPj}/estado/montado`)
        .set(nombre);
      this.separar(nombre, "separar");
      firebase
        .database()
        .ref(
          `Aventuras/${this.$store.getters.getAventura}/Pnjs/${nombre}/estado/inactivo`
        )
        .set(this.user);
    },
    separar(nombre, param) {
      let result;
      param === "separar" ? (result = true) : (result = false);
      firebase
        .database()
        .ref(
          `Aventuras/${this.$store.getters.getAventura}/Pnjs/${nombre}/estado/inactivo`
        )
        .set(result);
    }
  },
  created() {
    // console.log("created sidebar");
    this.user = this.$store.getters.getPj;
    this.lookPj = this.$store.getters.getPj;
    let ref = firebase.database().ref(`/`);
    ref.on("value", snapshot => {
      const aventura = snapshot.val();
      this.pjs = aventura.pjs;
      this.pnjs = aventura.Aventuras[this.$store.getters.getAventura].Pnjs;
      this.partidaIniciada =
        aventura.Aventuras[this.$store.getters.getAventura].partida.status;
    });
    let ref2 = firebase.database().ref(`/Dj/carrito`);
    ref2.on("value", snapshot => {
      ref2.on("value", snapshot => {
        const carrito = snapshot.val();
        this.carrito = carrito;
      });
      this.$nuxt.$on("lookPj", pj => {
        this.lookPj = pj;
      });
    });
  }
};
</script>
<style lang="css" scoped>
.inventory {
  height: auto !important;
}
</style>
