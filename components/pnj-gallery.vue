<template>
  <div>
    <agile 
    class="main" 
    ref="main" 
    :options="options1" 
    :as-nav-for="asNavFor1">
    <div 
    class="slide" 
    v-for="(slide, index) in slides" 
    :key="index" 
    :class="`slide--${index}`">
      <img 
      @click="pickImage(slide)"
      :src="slide"/>
    </div>
  </agile>
  <agile 
  class="thumbnails" 
  ref="thumbnails" 
  :options="options2" 
  :as-nav-for="asNavFor2">
    <div 
    class="slide slide--thumbniail" 
    v-for="(slide, index) in slides" 
    :key="index" 
    :class="`slide--${index}`" 
    @click="$refs.thumbnails.goTo(index)">
      <img 
      :src="slide"/>
    </div>
    <template slot="prevButton"><i class="fas fa-chevron-left"></i></template>
    <template slot="nextButton"><i class="fas fa-chevron-right"></i></template>
  </agile>
  </div>
</template>

<script>
import VueAgile from 'vue-agile';
import ImagesRaza from '~/store/imagesRaza.json';

  export default {
    props: [ 
    'raza',
    'pickImage'
    ],
    data () {
		return {
			asNavFor1: [],
			asNavFor2: [],
			options1: {
				dots: false,
				fade: true,
				navButtons: false
			},
			options2: {
				autoplay: true,
				centerMode: true,
				dots: false,
				navButtons: false,
				slidesToShow: 3,
				responsive: [
                {
                    breakpoint: 600,
                    settings: {
                        slidesToShow: 5
                    }
                },
                
                {
                    breakpoint: 1000,
                    settings: {
                        navButtons: true
                    }
                }
            ]
				
			},
			slides: []
		}
  },
  created () {
    let result = ImagesRaza.filter(r => r.razas.some(j => j === this.raza));
    this.slides = result[0].urls;
  },
  mounted () {
		this.asNavFor1.push(this.$refs.thumbnails)
		this.asNavFor2.push(this.$refs.main)
	}
  }
</script>

<style lang="scss" scoped>

</style>