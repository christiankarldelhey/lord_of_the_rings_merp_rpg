<template>
  <div
    v-if="this.$route.path === '/mapa' && this.$store.getters.getPj === 'Dj'"
  >
    <div class="row">
      <div v-if="this.currentLocation !== ''" class="col-12">
        <img :src="setSource(this.currentLocation)" alt="" width="100%" />
        <div class="px-3">
          <h6 style="font-size: 20px;" class="pt-4 pencil">
            {{ this.currentLocation.name }} ({{ this.currentLocation.tipo }})
            <button
              class="btn btn-merp"
              style="padding: 5px!important;"
              v-b-toggle.collapse-3
            >
              +
            </button>
            <span>
              <i
                aria-hidden="true"
                class="fa fa-pencil float-right"
                role="button"
                tabindex="0"
                style="padding-top: 5px; font-size:14px; display:none;"
                @click="editPoint('edit')"
              ></i>
            </span>
          </h6>
          <b-collapse id="collapse-3">
            <p style="font-size: 17px;">{{ this.currentLocation.desc }}</p>
          </b-collapse>
          <p v-if="this.currentLocation['pop']" style="font-size: 17px;">
            Población: {{ this.currentLocation["pop"] }}
          </p>
          <p v-if="this.currentLocation.raza" style="font-size: 17px;">
            Reino: {{ this.currentLocation.raza }}
          </p>
        </div>
      </div>
      <div
        v-if="this.currentLocation == '' && this.clickedKingdom !== ''"
        class="col-12"
      >
        <img
          :src="setSource(this.clickedKingdom.properties)"
          alt=""
          width="100%"
        />
        <div class="px-3">
          <h6 style="font-size: 20px;" class="pt-4 pencil">
            {{ this.clickedKingdom.properties.name }} (Reino)
            <button
              class="btn btn-merp"
              style="padding: 5px!important;"
              v-b-toggle.collapse-4
            >
              +
            </button>
          </h6>
          <b-collapse id="collapse-4">
            <p style="font-size: 17px;">
              {{ this.clickedKingdom.properties.desc }}
            </p>
          </b-collapse>
          <p
            v-if="this.clickedKingdom.properties.prod"
            style="font-size: 17px;"
          >
            Productos: {{ this.clickedKingdom.properties.prod }}
          </p>
          <p
            v-if="this.clickedKingdom.properties.raza"
            style="font-size: 17px;"
          >
            Razas: {{ this.clickedKingdom.properties.raza }}
          </p>
        </div>
      </div>
    </div>
    <button type="button" @click="editPoint('new')" class="btn btn-merp mt-3">
      Crear punto aquí
    </button>
    <button
      type="button"
      @click="calculateDistance()"
      class="btn btn-merp mt-3"
    >
      Kms entre puntos
    </button>
    <div v-if="this.distancia" class="row">
      <div class="col-12 px-3">
        <div class="px-3 pt-3">
          <p>{{ this.distancia }} kms</p>
          <div class="form-group">
            <label for="type" class="">Terreno</label>
            <select
              name="type"
              id="type"
              class="form-control"
              v-model="terreno"
            >
              <option>
                Camino
              </option>
              <option>
                Despejado
              </option>
              <option>
                Bosque
              </option>
              <option>
                Abrupto
              </option>
              <option>
                Abrupto y bosque
              </option>
              <option>
                Montañoso
              </option>
            </select>
          </div>
          <div class="form-group">
            <label for="type" class="">Transporte</label>
            <select
              name="type"
              id="type"
              class="form-control"
              v-model="transporte"
            >
              <option>
                Sigiloso
              </option>
              <option>
                Andar cauteloso
              </option>
              <option>
                Andar
              </option>
              <option>
                Correr/andar
              </option>
              <option>
                Trote
              </option>
              <option>
                Galope
              </option>
            </select>
          </div>
          <p>Tiempo necesario: {{ this.getHoursOfTravel() }}</p>
        </div>
      </div>
    </div>

    <b-modal
      size="lg"
      id="sidebar-location-point"
      title="Crear Locacion en el mapa"
      hide-footer
    >
      <update-location-point
        :handleModal="this.handleModal"
        :currentLocation="currentLocation"
        :modePoint="this.modePoint"
        :setSource="this.setSource"
      >
      </update-location-point>
    </b-modal>
  </div>
</template>

<script>
import * as firebase from "firebase/app";
import UpdateLocationPoint from "~/components/updateLocationPoint.vue";
import * as turf from "@turf/turf";
import Movimientos from "~/store/movimientos.json";
import provincia from "~/store/provincias.json";

export default {
  data() {
    return {
      currentLocation: "",
      modePoint: "none",
      currentCoordinates: "",
      PjCoordinates: "",
      distancia: false,
      terreno: "Despejado",
      transporte: "Andar",
      clickedKingdom: ""
    };
  },
  methods: {
    getHoursOfTravel() {
      let mov = Movimientos.filter(i => i.Transporte === this.transporte)[0];
      mov = (this.distancia * 4) / mov[this.terreno];
      mov = Math.round(mov * 10) / 10;
      let dias;
      mov <= 10 ? (dias = 1) : (dias = Math.trunc(mov / 10));
      return mov + " horas. " + " (" + dias + " dias de viaje)";
    },
    calculateDistance() {
      //Fijarse la distancia
      let from = turf.point(this.currentCoordinates);
      let to = turf.point(this.PjCoordinates);
      let options = { units: "kilometers" };
      let distance = turf.distance(from, to, options);
      distance = distance - distance / 15;
      this.distancia = Math.round(distance * 10) / 10;
    },
    checkKingdom(coors) {
      let pt = turf.point(this.currentCoordinates);
      let location = false;
      provincia.forEach(function(prov, index) {
        let poly = turf.polygon(prov.features[0].geometry.coordinates);
        let check = turf.booleanPointInPolygon(pt, poly);
        if (check === true) {
          location = prov;
        }
      });
      if (location) {
        this.clickedKingdom = location;
        firebase
          .database()
          .ref(`/MapLocations/clickedKingdom`)
          .set(location);
      }
    },
    editPoint(mode) {
      this.modePoint = mode;
      this.$bvModal.show("sidebar-location-point");
    },
    handleModal(modalId, mode) {
      console.log("modal");
      if (mode === "show") {
        this.$bvModal.show(modalId);
      } else {
        this.$bvModal.hide(modalId);
      }
    },
    setSource(location) {
      if (!location.url) {
        try {
          const src = require(`../static/img/locations/${location.name.replace(
            / /g,
            "_"
          )}.jpg`);
          return src;
        } catch (err) {
          try {
            const src = require(`../static/img/locations/${location.tipo.replace(
              / /g,
              "_"
            )}.jpg`);
            return src;
          } catch (err) {
            const src = require(`../static/img/locations/valle.jpg`);
            return src;
          }
        }
      } else {
        return location.url;
      }
    }
  },
  created() {
    let ref = firebase.database().ref("/MapLocations");
    ref.on("value", snapshot => {
      const locations = snapshot.val();
      this.currentLocation = locations.currentMapLocation;
      this.currentCoordinates = locations.currentCoordinates;
      this.PjCoordinates = locations.PjCoordinates;
    });
  },
  watch: {
    currentCoordinates(newValue, oldValue) {
      this.distancia = false;
      this.checkKingdom(newValue);
    },
    PjCoordinates(newValue, oldValue) {
      this.distancia = false;
    }
  }
};
</script>

<style>
.pencil:hover .fa-pencil {
  display: block !important;
  cursor: pointer;
}
</style>
