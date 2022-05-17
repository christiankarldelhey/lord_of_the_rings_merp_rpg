<template>
  <div class="row">
    <div class="container wrapper">
      <div class="col-12">
        <!-- <div class="card merp-card mt-4 py-5"> -->
        <pj-edit> </pj-edit>
        <!-- </div> -->
      </div>
    </div>
  </div>
</template>

<script>
import * as firebase from "firebase/app";
import "firebase/storage";
import "firebase/database";
import PjEdit from "~/components/pjEdit.vue";

export default {
  layout: "editPj",
  data() {
    return {};
  },
  components: {
    PjEdit
  },
  methods: {
    nextStep(pj) {
      this.step = this.step + 1;
    }
  }
};
</script>

<style>
.wrapper {
  height: 200vh;
  overflow: scroll !important;
}
.card.merp-card {
  background-image: url("../static/img/stone-texture2.jpg") !important;
  opacity: 0.8;
  padding: 10px;
  height: 200vh;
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
</style>
