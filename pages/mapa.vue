<template>
  <div class="mapa">
    <div class="background-stone">
      <div
        id="map"
        class="mapboxgl-map"
        style="width: 100vw; height: 100vh;"
      ></div>
    </div>
    <p v-if="Object.keys(this.map).length !== 0">
      {{ this.map.getZoom() }}, {{ this.map.getCenter() }}
    </p>
  </div>
</template>

<script>
import mapboxgl from "mapbox-gl";
import * as firebase from "firebase/app";
import "firebase/storage";
import "firebase/database";
import Locations from "~/store/locations.json";

export default {
  layout: "dashboard",
  data() {
    return {
      access_token:
        "pk.eyJ1Ijoia2FybC1sb29wIiwiYSI6ImNrMWR0YnZvaDBidGMzaW50cGE3Zm5kOGMifQ.EXW_wxeY7Dv7yR577TVQqA",
      map: {},
      zoom: [4.5],
      center: [6.432063, 47.021704],
      currentZoom: "",
      locations: "",
      actualLocation: "",
      reino: "",
      geojson: false,
      locationData: "",
      currentCoordinates: ""
    };
  },
  methods: {
    createMap() {
      const mapboxgl = require("mapbox-gl/dist/mapbox-gl");
      // const MapboxGeocoder = require("@mapbox/mapbox-gl-geocoder");
      mapboxgl.accessToken = this.access_token;
      this.map = new mapboxgl.Map({
        container: "map",
        style: "mapbox://styles/karl-loop/ck5h2nl3b01dc1inbo90rydt6",
        zoom: this.zoom,
        center: this.center
      });
      let map = this.map;
      //Agrego Pin
      const marker = new mapboxgl.Marker({
        draggable: true
      })
        .setLngLat([14.577889934927754, 51.512825348149136])
        .addTo(map);

      function onDragEnd() {
        var lngLat = marker.getLngLat();
        coordinates.style.display = "block";
        coordinates.innerHTML =
          "Longitude: " + lngLat.lng + "<br />Latitude: " + lngLat.lat;
      }

      marker.on("dragend", onDragEnd);
      map.on("style.load", function() {
        // addLayers(map); //add custom layer and source to the new map style
        console.log("hola");
        addLayers(map);
      });
      map.on("click", function(event) {
        console.log(event);
        let locationData = map.queryRenderedFeatures(event.point);
        this.currentCoordinates = [event.lngLat.lng, event.lngLat.lat];
        console.log("coors", this.currentCoordinates);
        locationData[0].properties
          ? (this.locationData = locationData[0].properties)
          : (this.locationData = "");
        firebase
          .database()
          .ref(`/MapLocations/currentMapLocation`)
          .set(this.locationData);
        //Agrego Pin
        const marker2 = new mapboxgl.Marker({
          draggable: true
        })
          .setLngLat([14.577889934927754, 51.512825348149136])
          .addTo(map);

        function onDragEnd() {
          var lngLat = marker2.getLngLat();
          coordinates.style.display = "block";
          coordinates.innerHTML =
            "Longitude: " + lngLat.lng + "<br />Latitude: " + lngLat.lat;
        }

        marker2.on("dragend", onDragEnd);
      });
      let data = this.geojson.data;
      const addLayers = map => {
        console.log("estas");
        // map.setLayoutProperty('country-label-lg', 'text-field', '{name_nl}')
        map.addSource("point", {
          type: "geojson",
          data
        });
        map.addLayer({
          id: "hola",
          type: "circle",
          source: "point",
          paint: {
            "circle-radius": 4,
            "circle-color": "red",
            "circle-stroke-color": "white",
            "circle-stroke-width": 1,
            "circle-opacity": 0.3
          }
        });
      };
    }
  },
  created() {
    this.locations = Locations;
    let ref = firebase.database().ref("/Clima");
    ref.on("value", snapshot => {
      const state = snapshot.val();
      this.actualLocation = state.actualLocation;
      this.reino = state.reino;
      this.zoom = [this.locations[0][state.reino][0][state.actualLocation][3]];
      this.center = [
        this.locations[0][state.reino][0][state.actualLocation][4],
        this.locations[0][state.reino][0][state.actualLocation][5]
      ];
    });
    let ref2 = firebase.database().ref("/MapLocations");
    ref2.on("value", snapshot => {
      const locations = snapshot.val();
      this.geojson = locations;
    });
  },
  mounted() {
    this.createMap();
  }

  //   watch: {
  //       actualLocation(newValue, oldValue) {
  //         console.log('watcher', newValue)
  //         this.zoom = [this.locations[0][this.reino][0][newValue][3]]
  //         this.center = [(this.locations[0][this.reino][0][newValue][4]), (this.locations[0][this.reino][0][newValue][5])]
  //       }
  //   },
};
</script>

<style>
#map {
  width: "100vw";
  height: "65vh";
}
</style>
