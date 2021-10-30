<template>
  <div class="row">
    <div class="container">
      <div class="col-12">
        <div class="card merp-card">
          <div class="row">
            <div class="col-10 offset-1">
              <h2 class="pt-4">Crea tu personaje: Raza y Profesión</h2>
              <section class="pt-5">
                <div>
                  <b-jumbotron class="race-jumbotron">
                    <h2>1. Elige tu raza</h2>
                    <p>
                      En Tierra Media hay 26 razas para elegir. Las razas
                      principales son las de enanos, elfos, hobbits y humanos.
                    </p>
                    <button @click="handleModal('show')" class="btn btn-merp">
                      Explora y elegi tu raza
                    </button>
                  </b-jumbotron>
                </div>
              </section>
              <section class="pt-5">
                <div>
                  <b-jumbotron class="prof-jumbotron">
                    <h2>2. Elige tu profesión</h2>
                    <p>
                      En Tierra Media hay 26 razas para elegir. Las razas
                      principales son las de enanos, elfos, hobbits y humanos.
                    </p>
                    <button @click="handleModal('show')" class="btn btn-merp">
                      Elegi tu Profesión
                    </button>
                  </b-jumbotron>
                </div>
              </section>
            </div>
          </div>
        </div>
      </div>
    </div>
    <b-modal :title="Modal" size="xl" id="selectModal" hide-footer hide-header>
      <carousel></carousel>
    </b-modal>
  </div>
</template>

<script>
import * as firebase from "firebase/app";
import "firebase/storage";
import "firebase/database";
import Carousel from "~/components/carousel.vue";

export default {
  layout: "editPj",
  data() {
    return {
      step: 0,
      pj: {}
    };
  },
  components: {
    Carousel
  },
  methods: {
    handleModal(mode) {
      if (mode === "show") {
        this.$bvModal.show("selectModal");
      } else {
        this.$bvModal.hide("selectModal");
      }
    }
  }
};
</script>

<style>
.card.merp-card {
  padding: 10px;
  height: 100vh;
  overflow: scroll;
}
.modal-content {
  /* background-color: black !important; */
  background-image: url("../static/img/stone-texture2.jpg") !important;
  background-size: 100%;
  background-repeat: repeat;
}
.modal-body {
  padding-top: 0px;
}
.race-jumbotron {
  background-image: url("../static/img/gandalf.jpg");
  background-size: cover;
}
.prof-jumbotron {
  background-image: url("https://64.media.tumblr.com/210f757c562e3d343ed3ab6867d7e7ea/tumblr_oqxtfa77641uonld7o1_500.jpg");
}
</style>
