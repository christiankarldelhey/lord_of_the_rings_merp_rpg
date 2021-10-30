<template>
  <div class="row">
    <div
      class="col-1"
      @click="prevImg"
      style="padding-top: 140px; padding-left:35px;cursor:pointer;"
    >
      <i
        style="font-size: 50px; opacity:0.5;"
        class="fa fa-chevron-left pt-2"
      ></i>
    </div>
    <div class="col-10">
      <div class="selected-race">
        <div
          :style="`background-image: url('${currentImg}')`"
          style="position: relative; border-radius: 10px; height:400px; background-repeat:no-repeat; background-size:cover; opacity:0.9; filter: grayscale(30%);"
        >
          <button
            style="position: absolute; left:41.5%; bottom:-35px;"
            class="btn btn-merp-raza"
          >
            ELEGIR RAZA
          </button>
        </div>
        <h2 class="pt-3 pb-4">
          {{ razas[index].name }}
        </h2>
        <p v-if="razas[index].desc" class="text" v-html="razas[index].desc"></p>
      </div>
    </div>

    <div
      class="col-1"
      @click="nextImg"
      style="padding-top: 140px; padding-right:35px;cursor:pointer;"
    >
      <i
        style="font-size: 50px; opacity:0.5;"
        class="fa fa-chevron-right pt-2"
      ></i>
    </div>
  </div>
</template>

<script>
import Razas from "~/store/razas.json";

export default {
  data() {
    return {
      razas: Razas,
      index: 0
    };
  },
  computed: {
    currentImg() {
      this.preloadNext();
      return this.razas[this.index].img;
    }
  },
  methods: {
    preloadNext() {
      if (this.index === this.razas.length - 1) return (this.index = 0);
      let img = new Image();
      img.onload = () => {
        console.log("img preloaded");
      };
      img.src = this.razas[this.index + 1].img;
    },
    prevImg() {
      if (this.index - 1 >= 0) {
        this.index--;
      } else {
        this.index = this.razas.length - 1;
      }
    },
    nextImg() {
      if (this.index + 1 <= this.razas.length) {
        this.index++;
      } else {
        this.index = 0;
      }
    }
  }
};
</script>

<style lang="css" scoped>
.text {
  font-size: 20px;
}
</style>
