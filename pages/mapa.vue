<template>
    <div class="mapa">
        <div class="background-stone">
    <div id="map" class="mapboxgl-map" style="width: 100vw; height: 65vh;">
    
    </div>
    <div class="footer-wrapper"><footer class="footer-map"></footer></div>
</div>

    </div>
</template>

<script>
import mapboxgl from 'mapbox-gl'


export default {
  layout:'dashboard',
  data() {
      return {
          access_token: 'pk.eyJ1Ijoia2FybC1sb29wIiwiYSI6ImNrMWR0YnZvaDBidGMzaW50cGE3Zm5kOGMifQ.EXW_wxeY7Dv7yR577TVQqA',
          map: {},
          zoom: [4.5],
          center: [6.432063, 47.021704],
      }
  },
  methods: {
    createMap() {
          mapboxgl.accessToken = this.access_token
          this.map = new mapboxgl.Map({
          container: 'map',
          style: 'mapbox://styles/karl-loop/ck5h2nl3b01dc1inbo90rydt6',
          zoom: this.zoom,
          center: this.center
          })
    },
  },
  mounted(){
    this.createMap()
  }
  
}
</script>

<style>
    #map {
        width: '100vw';
        height: '65vh';
    }
</style>