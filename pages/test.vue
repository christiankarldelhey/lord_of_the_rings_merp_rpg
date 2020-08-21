<template>
 <div>
    <button @click="play">Play</button>
        <video-background 
            ref="videobackground"
            src="~/static/img/test.mp4"
            style="height: 800px; height: 100vh;"
        >
            <h1 style="color: white;">Hello welcome!</h1>
    </video-background>
 </div>
 
</template>

<script>
import VideoBackground from 'vue-responsive-video-background-player';

export default {
  layout:'login',
  components: {
        
    },
  data() {
      return {
          
      }
  },
  methods: {
    play(){
        this.$refs.videobackground.player.play()
      },
  },

  }


</script>

<style>

</style>

