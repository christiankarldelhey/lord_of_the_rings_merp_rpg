<template>
  <ul class="ml-auto navbar-nav mt-1">
    <li :class="user === 'Dj' ? 'normal' : 'pjs-dont-touch'">
      <VueCtkDateTimePicker
        class="pl-0 pr-0"
        v-model="startDate"
        format="YYYY-MM-DD HH:mm"
        id="DateTimePicker"
        formatted="DD-MM HH:mm"
        color="#000000"
        :no-header="true"
        :dark="true"
        minute-interval="60"
        :no-label="true"
        input-size="sm"
        :no-button-now="true"
        :no-shortcuts="true"
        :right="true"
      >
      </VueCtkDateTimePicker>
    </li>
    <li v-if="this.hora !== ''" class="pt-1 nav-item">
      <a class="nav-link"> {{ Math.floor(this.hora.temperature) }} C</a>
    </li>
    <li
      class="pt-1 nav-item pr-4"
      id="popover-target-1"
      style="cursor: pointer"
    >
      <img
        href="#"
        style="opacity:0.7;"
        id="UncontrolledTooltipExample"
        :src="`/img/weather/${this.hora.icon}.svg`"
        alt="clima"
        width="35"
        height="35"
      />
    </li>
    <b-popover
      target="popover-target-1"
      variant="dark"
      triggers="hover"
      placement="top"
    >
      <p class="my-0 pb-0 mb-0">
        {{ this.resumen }} <br />
        Viento: {{ this.viento }} km/h <br />
        Humedad: {{ this.humedad }}% <br />
        {{ this.luna }}
      </p>
    </b-popover>
    <template v-if="this.locations && this.reino">
      <b-nav-item-dropdown
        :class="user === 'Dj' ? 'normal' : 'pjs-dont-touch'"
        :text="this.reino"
        right
        class="pb-0 mb-0 reino-text"
      >
        <b-dropdown-item
          v-for="(reino, i) in Object.keys(this.locations[0])"
          :key="i"
          href="#"
          :name="reino"
          @click="handleSelect($event, 'reino')"
          >{{ reino }}
        </b-dropdown-item>
      </b-nav-item-dropdown>
      <b-nav-item-dropdown
        :text="this.actualLocation"
        right
        class="pb-0 mb-0 location-text"
        :class="user === 'Dj' ? 'normal' : 'pjs-dont-touch'"
      >
        <b-dropdown-item
          v-for="(location, i) in Object.keys(this.locations[0][this.reino][0])"
          :key="i"
          href="#"
          :name="location"
          @click="handleSelect($event, 'location')"
          >{{ location }}</b-dropdown-item
        >
      </b-nav-item-dropdown>
    </template>
  </ul>
</template>

<script>
import * as firebase from "firebase/app";
import "firebase/storage";
import "firebase/database";
import Locations from "~/store/locations.json";
import DarkSkyApi from "dark-sky-api";
import VueCtkDateTimePicker from "vue-ctk-date-time-picker";
import "vue-ctk-date-time-picker/dist/vue-ctk-date-time-picker.css";

DarkSkyApi.apiKey = "4afd5e9eed0e0d97832831d5745fdc9f";
DarkSkyApi.proxy = false;
DarkSkyApi.units = "si"; // default 'us'
DarkSkyApi.language = "es"; // default 'en'

export default {
  name: "AppHeader",
  props: ["user"],

  data() {
    return {
      startDate: null,
      actualLocation: "",
      fecha: "",
      info: "",
      hora: "",
      resumen: "",
      viento: "",
      humedad: "",
      currentHour: "",
      luna: "",
      locations: Locations,
      reino: "",
      reinos: [
        "Gondor",
        "Lindon",
        "Eriador",
        "Mordor",
        "Rovanion",
        "Rohan",
        "Forodwaith",
        "Dorwinion",
        "Fangorn",
        "Lorien",
        "Harad"
      ]
    };
  },
  methods: {
    loadWeather(date) {
      // console.log("cambie fecha?");
      //CAMBIO FECHA 1
      let fechaexacta = new Date(date).toISOString().substr(0, 19);
      let location = this.actualLocation;
      //CAMBIO FECHA 2
      let fechaHoras = new Date(date);
      let hour = fechaHoras.getHours();
      this.currentHour = hour;
      // let position = {
      // latitude: this.reino[0][location][0],
      // longitude: this.reino[0][location][1]
      // };

      let position = {
        latitude: this.locations[0][this.reino][0][location][0],
        longitude: this.locations[0][this.reino][0][location][1]
      };

      if (fechaexacta && position) {
        DarkSkyApi.loadTime(fechaexacta, position).then(
          result => (this.fecha = result)
        );
      }
      //FIREBASE
      let timestamp = date;
      if (typeof timestamp !== "number") {
        timestamp = Date.parse(date);
        //Cambio la fecha a la de GMT
        timestamp = timestamp - 10800000;
        firebase
          .database()
          .ref("/Clima/startDate")
          .set(timestamp);
        firebase
          .database()
          .ref("/Clima/hour")
          .set(hour);
      }
    },
    //Cuando se cambia la locacion
    handleSelect(e, param) {
      if (param === "location") {
        this.actualLocation = e.target.name;
        firebase
          .database()
          .ref("/Clima/actualLocation")
          .set(e.target.name);
        this.loadWeather(this.startDate);
      }
      if (param === "reino") {
        this.reino = e.target.name;
        let element = this.locations[0][e.target.name][0];
        // console.log(Object.keys(element)[0]);
        this.actualLocation = Object.keys(element)[0];
        firebase
          .database()
          .ref("/Clima/reino")
          .set(e.target.name);
        firebase
          .database()
          .ref("/Clima/actualLocation")
          .set(Object.keys(element)[0]);
        this.loadWeather(this.startDate);
      }
    }
  },
  watch: {
    startDate(newValue, oldValue) {
      this.loadWeather(newValue);
    },
    fecha(newValue, oldValue) {
      this.hora = newValue.hourly.data[this.currentHour];
      this.resumen = newValue.hourly.data[this.currentHour].summary;
      this.viento = newValue.hourly.data[this.currentHour].windSpeed.toFixed();
      this.humedad = (
        newValue.hourly.data[this.currentHour].humidity * 100
      ).toFixed();
      let luna = newValue.daily.data[0].moonPhase;
      if (luna === 0) {
        this.luna = "luna nueva";
      }
      if (luna > 0 && luna < 0.5) {
        this.luna = "cuarto creciente";
      }
      if (luna === 0.5) {
        this.luna = "luna llena";
      }
      if (luna > 0.5 && luna < 1) {
        this.luna = "cuarto menguante";
      }
    }
  },
  components: {
    VueCtkDateTimePicker
  },
  created() {
    // console.log(this.locations);
    let ref = firebase.database().ref("/Clima");
    ref.on("value", snapshot => {
      const state = snapshot.val();
      this.startDate = new Date(state.startDate).toISOString().substr(0, 19);
      this.actualLocation = state.actualLocation;
      this.reino = state.reino;
    });
  }
};
</script>

<style>
.pjs-dont-touch {
  pointer-events: none !important;
}
</style>
