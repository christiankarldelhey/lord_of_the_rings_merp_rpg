<template>
  <div class="container">
    <form>
      <div class="col-4 offset-md-4 pt-5 input-group">
        <input
          placeholder="Di amigo y entra"
          type="password"
          class="form-control"
          v-model="user"
        />
      </div>
    </form>
    <div v-if="isUser || this.user === 'Dj'" class="text-center">
      <button @click="enterGame" class="btn btn-merp mt-3">
        <nuxt-link v-if="this.user === 'Dj'" to="/aventuras"
          >Dirigir {{ this.currentGame }}
        </nuxt-link>
        <nuxt-link v-else to="/hojapj">Jugar {{ this.currentGame }} </nuxt-link>
      </button>
    </div>

    <div>
      <b-navbar v-if="this.user === 'Dj'" fixed="bottom" class="nav-bottom">
        <b-navbar-nav class="mx-auto">
          <b-nav-item-dropdown
            dropup
            class="btn btn-merp-raza mt-3"
            text="AVENTURA"
            top
          >
            <b-dropdown-item
              v-for="(aventura, i) in this.filterValues()"
              :key="i"
              href="#"
              :id="aventura"
              @click="selectAdventure($event)"
              >{{ aventura }}</b-dropdown-item
            >
            <b-dropdown-item v-b-modal.modal-1 id="newAdventure"
              >Crear nueva aventura..</b-dropdown-item
            >
          </b-nav-item-dropdown>

          <b-nav-item href="#">
            <router-link to="/crearpj">
              <button class="btn btn-merp-raza mt-3">
                CREAR PJ
              </button>
            </router-link>
          </b-nav-item>
        </b-navbar-nav>
      </b-navbar>
    </div>

    <b-modal id="modal-1" hide-footer title="Crea tu aventura">
      <div class="modal-body">
        <form class="">
          <div class="form-group">
            <label for="name" class="">Nombre de la aventura</label>
            <input
              name="title"
              id="title"
              placeholder="description"
              v-model="nuevaAventura.title"
              type="text"
              class="form-control"
            />
          </div>
          <div class="form-group">
            <label for="description" class=""
              >Descripción general de la aventura</label
            >
            <textarea
              name="description"
              v-model="nuevaAventura.description"
              id="description"
              placeholder="descripción"
              type="text"
              class="form-control"
              rows="4"
            >
            </textarea>
          </div>

          <footer id="my-modal___BV_modal_footer_" class="modal-footer">
            <button type="button" class="btn btn-secondary">
              Cancel
            </button>
            <button
              type="button"
              class="btn btn-primary"
              @click="uploadAdventure"
            >
              Subir aventura
            </button>
          </footer>
        </form>
      </div>
    </b-modal>
  </div>
</template>

<script>
import * as firebase from "firebase/app";
import "firebase/storage";
import "firebase/database";
import newAdventure from "~/store/newAdventureTemplate.json";

export default {
  layout: "login",
  data: () => ({
    currentGame: false,
    aventuras: false,
    user: "",
    jugadores: false,
    aventurasObject: false,
    nuevaAventura: newAdventure
  }),
  computed: {
    isUser() {
      if (this.jugadores) {
        return this.jugadores.some(j => j === this.user);
      }
    }
  },
  methods: {
    filterValues() {
      if (this.aventuras) {
        let result = this.aventuras;
        // console.log("holiss", result);
        result = result.filter(e => e !== "playerTurn");
        // console.log("holiss", result);
        return result;
      }
    },
    uploadAdventure() {
      let aventuras = this.aventurasObject;
      firebase
        .database()
        .ref(`/Aventuras/${this.nuevaAventura.title}`)
        .set(this.nuevaAventura);
      this.currentGame = this.nuevaAventura.title;
      firebase
        .database()
        .ref(`/currentGame`)
        .set(this.nuevaAventura.title);
      this.enterGame();
    },
    enterGame() {
      //Seteo las cookies y el VUEX con el nombre de la aventura y el jugador
      this.$store.commit("loadPj", this.user);
      this.$store.commit("loadAventura", this.currentGame);
      this.$cookies.set("aventura", this.currentGame);
      this.$cookies.set("pj", this.user, {
        path: "/"
      });
    },
    selectAdventure(e) {
      this.currentGame = e.target.id;
      firebase
        .database()
        .ref(`/currentGame`)
        .set(e.target.id);
    }
  },
  created() {
    let ref = firebase.database().ref(`/`);
    ref.on("value", snapshot => {
      const game = snapshot.val();
      this.currentGame = game.currentGame;
      this.jugadores = Object.keys(game.pjs);
      this.aventuras = Object.keys(game.Aventuras);
      this.aventurasObject = game.Aventuras;
    });
    this.$cookies.set("aventura", this.currentGame);
  }
};
</script>

<style></style>
