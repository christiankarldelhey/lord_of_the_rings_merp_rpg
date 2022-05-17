<template>
  <div class="offset-1 col-10">
    <b-carousel
      class="offset-1 col-10"
      id="carousel-1"
      v-model="slide"
      :interval="0"
      controls
      fade
      background="#ababab"
      img-width="1024"
      img-height="400"
      style="text-shadow: 1px 1px 2px #333; position: relative"
      @sliding-start="onSlideStart"
      @sliding-end="onSlideEnd"
    >
      <!-- Slides with image only -->
      <b-carousel-slide v-for="(raza, i) in data" :key="i" :img-src="raza.img">
        <div class="carousel-extra-content">
          <button @click="selectData(slide, cat)" class="btn btn-merp-raza">
            ELEGIR {{ cat.toUpperCase() }}
          </button>
        </div>
      </b-carousel-slide>
    </b-carousel>
    <div style="position:relative;">
      <h2 class="pt-3 pb-4">
        {{ data[slide].name }}
      </h2>
      <p v-if="data[slide].desc" class="text" v-html="data[slide].desc"></p>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      slide: 0,
      sliding: null
    };
  },
  props: ["data", "selectData", "cat"],
  methods: {
    onSlideStart(slide) {
      this.sliding = true;
    },
    onSlideEnd(slide) {
      this.sliding = false;
      console.log(this.slide);
      this.$emit("changeSlide", this.slide);
    }
  }
};
</script>
<style lang="css">
.text {
  font-size: 20px;
}
.carousel {
  background-color: transparent !important;
  background-image: none !important;
}
.carousel-control-prev-icon {
  margin-left: -230px !important;
}
.carousel-control-next-icon {
  margin-right: -230px !important;
}
.carousel-extra-content {
  position: absolute;
  left: 36%;
  bottom: -30px;
  z-index: 20;
}
.slide img {
  filter: brightness(0.9) saturate(60%);
}
</style>
