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
          <p style="font-size: 17px;">{{ this.currentLocation.desc }}</p>
          <p v-if="this.currentLocation['pop']" style="font-size: 17px;">
            Población: {{ this.currentLocation["pop"] }}
          </p>
          <p v-if="this.currentLocation.raza" style="font-size: 17px;">
            Reino: {{ this.currentLocation.raza }}
          </p>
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

export default {
  data() {
    return {
      currentLocation: "",
      modePoint: "none"
    };
  },
  methods: {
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
    });
  }
};
</script>

<style lang="css" scoped>
.pencil:hover .fa-pencil {
  display: block !important;
  cursor: pointer;
}
</style>
