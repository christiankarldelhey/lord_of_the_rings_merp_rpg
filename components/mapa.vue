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
import * as turf from "@turf/turf";

export default {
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
      currentCoordinates: "",
      PjCoordinates: []
    };
  },
  methods: {
    getCurrentCoors() {
      return this.PjCoordinates;
    },
    createMap() {
      // console.log("createmap", this.PjCoordinates);
      //TRAIGO Coordenadas de PJS
      let ref3 = firebase.database().ref("/MapLocations");
      ref3.on("value", snapshot => {
        const locations = snapshot.val();
        this.PjCoordinates = locations.PjCoordinates;
        this.currentCoordinates = locations.currentCoordinates;
        // console.log("primero", this.PjCoordinates);
      });

      //CREO MAPA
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

      //AGREGO MARKER DRAGABLE DE PJS Y LO SUBO, tambien las coordenadas
      // console.log("pjcoordinates", this.PjCoordinates);
      //Agrego Pin dragable
      const marker = new mapboxgl.Marker({
        draggable: true
      })
        .setLngLat(this.PjCoordinates)
        .addTo(map);
      //Subo las nuevas coordenadas
      function onDragEnd() {
        var lngLat = marker.getLngLat();
        this.PjCoordinates = [lngLat.lng, lngLat.lat];
        firebase
          .database()
          .ref(`/MapLocations/PjCoordinates`)
          .set([lngLat.lng, lngLat.lat]);
        // console.log("update marker on dragend");
      }
      marker.on("dragend", onDragEnd);
      const currentMarkers = [];
      currentMarkers.push(marker);

      //Agrego PIN
      const marker2 = new mapboxgl.Marker({
        draggable: false,
        color: "#b40219"
      })
        .setLngLat(this.currentCoordinates)
        .addTo(map);
      currentMarkers.push(marker2);

      //AGREGO LAS LAYERS
      map.on("style.load", function() {
        addLayers(map);
      });

      //UPDATE MARKERS
      let timer = window.setInterval(function() {
        let newPjsCoors;
        let newPinCoors;
        let ref4 = firebase.database().ref("/MapLocations");
        ref4.on("value", snapshot => {
          const locations = snapshot.val();
          newPjsCoors = locations.PjCoordinates;
          newPinCoors = locations.currentCoordinates;
        });

        // console.log("intervalo", this.currentCoordinates, this.PjCoordinates);
        currentMarkers[0].setLngLat(newPjsCoors);
        currentMarkers[1].setLngLat(newPinCoors);
      }, 3000);

      //ON CLICK: Agrego Pin y subo las coordenadas del Pin
      map.on("click", function(event) {
        // console.log("click en cualquier parte del mapa");
        let locationData = map.queryRenderedFeatures(event.point);
        //Salvo las coordenadas de donde se hizo click y las subo a la bbdd
        this.currentCoordinates = [event.lngLat.lng, event.lngLat.lat];
        firebase
          .database()
          .ref(`/MapLocations/currentCoordinates`)
          .set([event.lngLat.lng, event.lngLat.lat]);
        // console.log("coors", this.currentCoordinates);

        //Le digo a locationData que solo me tire la locacion cuando se toca un punto y la subo a bbdd
        // console.log("locationData", locationData);
        if (locationData.length !== 0) {
          this.locationData = locationData[0].properties;
          firebase
            .database()
            .ref(`/MapLocations/currentMapLocation`)
            .set(this.locationData);
        } else {
          // console.log("estas en ningun lado");
          this.locationData = "";
          firebase
            .database()
            .ref(`/MapLocations/currentMapLocation`)
            .set("");
        }

        //Agrego Pin y elimino el anterior
        if (currentMarkers.length == 2) {
          currentMarkers[1].remove();
          currentMarkers.length = 1;
          // console.log("borro", currentMarkers);
        }
        const marker2 = new mapboxgl.Marker({
          draggable: false,
          color: "#b40219"
        })
          .setLngLat([event.lngLat.lng, event.lngLat.lat])
          .addTo(map);
        currentMarkers.push(marker2);
        // console.log("update pin on dragend");
      });

      //Determino que geojson ve el jugador y el dj
      let data = this.geojson.data;
      if (this.$store.getters.getPj !== "Dj") {
        // console.log(data);
        let filteredData = data.features.filter(
          i => i.properties.visiblePjs && i.properties.visiblePjs === "Visible"
        );
        data = {
          id: "somecollection",
          type: "FeatureCollection",
          features: filteredData
        };
      }
      //FUNCION Add LAYERS
      const addLayers = map => {
        // console.log("estas");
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
      this.PjCoordinates = locations.PjCoordinates;
    });
  },
  mounted() {
    if (this.PjCoordinates !== []) {
      // console.log("createMap");
      this.createMap();
    }
  },
  watch: {
    PjCoordinates(newValue, oldValue) {
      // console.log("cambio de lugar los pjs", this.map);
      // this.createMap();
    }
    // actualLocation(newValue, oldValue) {
    //   console.log('watcher', newValue)
    //   this.zoom = [this.locations[0][this.reino][0][newValue][3]]
    //   this.center = [(this.locations[0][this.reino][0][newValue][4]), (this.locations[0][this.reino][0][newValue][5])]
    // }
  }
};
</script>

<style>
#map {
  width: "100vw";
  height: "65vh";
}
</style>
