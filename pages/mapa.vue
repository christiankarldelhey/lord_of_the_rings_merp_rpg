<template>
    <div class="mapa">
        <div class="background-stone">
    <div id="map" class="mapboxgl-map" style="width: 100vw; height: 100vh;">
    
    </div>
    <!-- <div class="footer-wrapper">
        
        <footer class="footer-map">
            
        </footer>
    </div> -->
</div>
<p v-if="Object.keys(this.map).length !== 0">{{this.map.getZoom()}}, {{this.map.getCenter()}}</p>
    </div>
</template>

<script>
import mapboxgl from 'mapbox-gl'
import * as firebase from 'firebase/app';
import 'firebase/storage';  
import 'firebase/database';
import Locations from '~/store/locations.json';

export default {
  layout:'dashboard',
  data() {
      return {
          access_token: 'pk.eyJ1Ijoia2FybC1sb29wIiwiYSI6ImNrMWR0YnZvaDBidGMzaW50cGE3Zm5kOGMifQ.EXW_wxeY7Dv7yR577TVQqA',
          map: {},
          zoom: [4.5],
          center: [6.432063, 47.021704],
          currentZoom: '',
          locations: '',
          actualLocation: '',
          reino: ''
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
    }
  },
  created () {
    this.locations = Locations;
    let ref = firebase.database().ref('/Clima');
    ref.on('value', snapshot => {
    const state = snapshot.val();
    this.actualLocation = state.actualLocation;
    this.reino = state.reino;
    this.zoom = [this.locations[0][state.reino][0][state.actualLocation][3]]
    this.center = [this.locations[0][state.reino][0][state.actualLocation][4], this.locations[0][state.reino][0][state.actualLocation][5]]
    })
  },
  mounted(){
    this.createMap()
    
  },
//   watch: {
//       actualLocation(newValue, oldValue) {
//         console.log('watcher', newValue)
//         this.zoom = [this.locations[0][this.reino][0][newValue][3]]
//         this.center = [(this.locations[0][this.reino][0][newValue][4]), (this.locations[0][this.reino][0][newValue][5])]
//       }
//   },
  
}
</script>

<style>
    #map {
        width: '100vw';
        height: '65vh';
    }
</style>