<template>
  <div
    v-if="
      this.habilidades !== '' &&
        this.habilidades !== null &&
        this.$store.getters.getPj !== 'Dj'
    "
    class="pj-info"
  >
    <div class="row mt-1">
      <div class="col-12">
        <b-progress
          :max="this.totalPv"
          class="energia"
          :class="{
            success: this.currentPv >= (this.totalPv * 2) / 3,
            warning:
              this.currentPv >= (this.totalPv * 1) / 3 &&
              this.currentPv < (this.totalPv * 2) / 3,
            danger: this.currentPv <= (this.totalPv * 1) / 3
          }"
        >
          <b-progress-bar class="text-right" :value="this.currentPv">
            <span class="pr-1">{{ this.currentPv }} / {{ this.totalPv }}</span>
          </b-progress-bar>
        </b-progress>
      </div>
    </div>
    <div class="row mt-1">
      <div class="col-12">
        <b-progress :max="100" class="energia mb-2">
          <b-progress-bar
            style="background-color:rgba(75, 75, 75, 0.9);"
            :value="
              estado.Actividad.total < 0
                ? 70 - Math.abs(estado.Actividad.total)
                : 70
            "
          ></b-progress-bar>
          <b-progress-bar
            variant="danger"
            :value="
              estado.Actividad.total < 0 ? Math.abs(estado.Actividad.total) : 0
            "
          >
            <span v-if="estado.Actividad.total < 0" class="pr-1">{{
              estado.Actividad.total
            }}</span>
          </b-progress-bar>
          <b-progress-bar
            variant="success"
            :value="estado.Actividad.total > 0 ? estado.Actividad.total : 0"
          >
            <span v-if="estado.Actividad.total > 0" class="pr-1">{{
              estado.Actividad.total
            }}</span>
          </b-progress-bar>
        </b-progress>
      </div>
    </div>
    <!-- <div class="row px-2 mb-2">
      <div class="col-12">
        <span class="mr-2">
          <i
            class="fa fa-moon-o glow-red vitality-symbol"
            aria-hidden="true"
          ></i>
        </span>
        <span class="mr-2">
          <i
            class="ra ra-apple glow-red vitality-symbol"
            aria-hidden="true"
          ></i>
        </span>
        <span class="mr-2">
          <i
            class="ra  ra-heart-bottle glow-red vitality-symbol"
            aria-hidden="true"
          ></i>
        </span>
        <span class="mr-2">
          <i
            class="ra ra-player-pain glow-red vitality-symbol"
            aria-hidden="true"
          ></i>
        </span>

      </div>
    </div> -->
    <!-- <p class="PJ-stats">
                <i class="fa fa-heart" style="color: red;"> </i>
                {{this.currentPv}}/{{this.totalPv}}
                <i class="pl-2 fa fa-shield"></i>
                {{this.getValue('Bonificación Defensiva')}} BD
                <i class="pl-2 fa fa-leaf" style="color: green;"></i>
                {{this.vitalidad}}
            </p> -->
    <!-- <p class="monedas mt-3 mb-2">
                <img class="pr-1" width="23" src="~/static/img/mo-2.png" alt="" />22 <img class="pr-1" width="23" src="~/static/img/mp-2.png" alt="" />56
                <img class="pr-1" width="23" src="~/static/img/mb-2.png" alt="" />28 <img class="pr-1" width="23" src="~/static/img/mc-2.png" alt="" />32
                <img class="pr-1" width="23" src="~/static/img/me-2.png" alt="" />47
            </p> -->
    <!-- <p style="font-size: 15px; padding-top:10px;">{{this.user}}, <i>{{this.getData('Profesion')}}</i></p>
            <p>{{this.getData('Raza')}}</p>
            <p class="mb-2">Experiencia {{this.getData('Experiencia')}}</p> -->
    <!-- <div class="row">
              <div 
              v-if="this.estado.Aturdido.status"
              class="col-12 celda-rows-tabla">
                <i class="ra ra-player-teleport" style="font-size:23px;" aria-hidden="true"></i>
                <span style="font-size:12px;">Aturdido por {{this.estado.Aturdido.duracion}} asa</span>
              </div>
              <div 
              v-if="this.estado['Puntos por asalto'].pv != 0"
              class="col-12 celda-rows-tabla">
                <i class="ra ra-droplet" style="font-size:23px; color:red;" aria-hidden="true"></i>
                <span style="font-size:12px;">{{this.estado['Puntos por asalto'].pv}} pv por {{this.estado['Puntos por asalto'].duracion}} asa</span>
              </div>
            </div> -->
    <div class="pj-stats mt-3">
      <div v-if="this.estado.Aturdido.status" class="row">
        <div class="col-12 celda-rows-tabla py-2">
          <p style="font-size:12px,">
            <span>
              <i class="glow-red ra-logo ra ra-player-teleport pr-2"></i>
            </span>
            Aturdido por {{ this.estado.Aturdido.duracion }} asa
          </p>
        </div>
      </div>
      <div v-if="this.estado['Puntos por asalto'].pv != 0" class="row">
        <div class="col-12 celda-rows-tabla py-2">
          <p style="font-size:12px,">
            <span>
              <i class="glow-red ra-logo ra ra-droplet pr-2"></i>
            </span>
            Hemorragia ({{ this.estado["Puntos por asalto"].pv }} pv por
            {{ this.estado["Puntos por asalto"].duracion }} asa)
          </p>
        </div>
      </div>
      <div v-if="this.estado.Actividad.value != 0" class="row">
        <div class="col-12 celda-rows-tabla py-2">
          <p style="font-size:12px,">
            <span>
              <i class="glow-red ra-logo ra ra-player-pain pr-2"></i>
            </span>
            Golpeado ({{ this.estado.Actividad.value }} por
            {{ this.estado.Actividad.duracion }} asa)
          </p>
        </div>
      </div>
      <div v-if="this.estado.Actividad.hambre != 0" class="row">
        <div class="col-12 celda-rows-tabla py-2">
          <p style="font-size:12px,">
            <span>
              <i
                v-if="this.estado.Actividad.hambre > 0"
                class="glow-green ra-logo ra ra-apple pr-2"
              ></i>
              <i
                v-if="this.estado.Actividad.hambre < 0"
                class="glow-red ra-logo ra ra-apple pr-2"
              ></i>
            </span>
            <span v-if="this.estado.Actividad.hambre < 0">Tenés Hambre</span>
            <span v-if="this.estado.Actividad.hambre > 0">Bien alimentado</span>
            <span class="pull-right" style="padding-right: 12px;">{{
              this.estado.Actividad.hambre
            }}</span>
          </p>
        </div>
      </div>
      <div v-if="this.estado.Actividad.sed != 0" class="row">
        <div class="col-12 celda-rows-tabla py-2">
          <p style="font-size:12px,">
            <span>
              <i
                v-if="this.estado.Actividad.sed < 0"
                class="glow-red ra-logo ra ra-heart-bottle pr-2"
              ></i>
              <i
                v-if="this.estado.Actividad.sed > 0"
                class="glow-green ra-logo ra ra-heart-bottle pr-2"
              ></i>
            </span>
            <span v-if="this.estado.Actividad.sed < 0">Tenés Sed</span>
            <span v-if="this.estado.Actividad.sed > 0">Bien hidratado</span>
            <span class="pull-right" style="padding-right: 12px;">{{
              this.estado.Actividad.sed
            }}</span>
          </p>
        </div>
      </div>
      <div v-if="this.estado.Actividad.cansancio != 0" class="row">
        <div class="col-12 celda-rows-tabla py-2">
          <p style="font-size:12px,">
            <span>
              <i
                v-if="this.estado.Actividad.cansancio < 0"
                class="glow-red fa fa-moon-o pr-2"
                style="font-size:20px;"
              ></i>
              <i
                v-if="this.estado.Actividad.cansancio > 0"
                class="glow-green fa fa-moon-o pr-2"
                style="font-size:20px;"
              ></i>
            </span>
            <span v-if="this.estado.Actividad.cansancio < 0"
              >Estás cansado</span
            >
            <span v-if="this.estado.Actividad.cansancio > 0">Bien dormido</span>
            <span class="pull-right" style="padding-right: 12px;">{{
              this.estado.Actividad.cansancio
            }}</span>
          </p>
        </div>
      </div>

      <div class="row">
        <div class="col-9 celda-rows-tabla py-2">
          <p><i class="ra-logo ra ra-shield pr-2"></i>B. Defensiva</p>
        </div>
        <div class="col-3 celda-rows-tabla py-0">
          <p style="padding-top:10px">
            {{ getValue("Bonificación Defensiva") }}
          </p>
        </div>
      </div>

      <div class="row">
        <div class="col-9 celda-rows-tabla py-2">
          <p>
            <i class="ra-logo ra ra-vest pr-2"></i
            >{{ Object.keys(this.pj.armadura)[0] }}
          </p>
        </div>
        <div class="col-3 celda-rows-tabla py-0">
          <p style="padding-top:10px">
            {{ this.pj.armadura[Object.keys(this.pj.armadura)] }}
            <span style="font-size:10px"> </span>
          </p>
        </div>
      </div>
      <div class="row">
        <div class="col-9 celda-rows-tabla py-2">
          <p style="font-size:12px,">
            <i class="ra-logo ra ra-feather-wing pr-2"></i>Metros x asalto
          </p>
        </div>
        <div class="col-3 celda-rows-tabla py-0">
          <p style="padding-top:10px">
            {{ this.pj.armadura[Object.keys(this.pj.armadura)] + 15 }}
          </p>
        </div>
      </div>
      <p class="my-2" style="font-weight:bold">En Mano:</p>
      <div class="row">
        <div class="col-12 celda-rows-tabla py-2">
          <div class="row">
            <div class="col-2">
              <i
                v-if="this.enMano.der.name === 'Mano vacía'"
                class="ra-logo ra ra-hand pr-2"
              ></i>
              <span v-else>
                <img
                  class="stats-enmano"
                  :src="this.enMano.der.url"
                  width="24"
                  alt=""
                />
              </span>
            </div>
            <div class="col-10">
              <p style="">{{ this.enMano.der.name }}</p>
              <p
                v-if="this.enMano.der.habilidad"
                style=" font-weight:400;  font-style:italic;"
              >
                {{ this.enMano.der.habilidad }} ({{
                  getValue(this.enMano.der.habilidad)
                }})
              </p>
            </div>
          </div>
        </div>
      </div>
      <div class="row">
        <div class="col-12 celda-rows-tabla py-2">
          <div class="row">
            <div class="col-2">
              <i
                v-if="this.enMano.izq.name === 'Mano vacía'"
                class="ra-logo ra ra-hand pr-2"
              ></i>
              <span v-else>
                <img
                  class="stats-enmano"
                  :src="this.enMano.izq.url"
                  width="24"
                  alt=""
                />
              </span>
            </div>
            <div class="col-10">
              <p style="">{{ this.enMano.izq.name }}</p>
              <p
                v-if="this.enMano.izq.habilidad"
                style=" font-weight:400;   font-style:italic;"
              >
                {{ this.enMano.izq.habilidad }} ({{
                  getValue(this.enMano.izq.habilidad)
                }})
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
import * as firebase from "firebase/app";
import "firebase/storage";
import "firebase/database";

export default {
  data() {
    return {
      pj: "",
      estado: "",
      user: "",
      habilidades: "",
      currentPlayer: "",
      currentPv: null,
      totalPv: null,
      vitalidad: 0,
      enMano: { name: "mano vacia " }
    };
  },
  methods: {
    up() {
      firebase
        .database()
        .ref(`pjs/${this.$store.getters.getPj}/vitalidad`)
        .set(0);
    },
    getData(habilidad) {
      if (this.habilidades) {
        if (habilidad !== "Total vida") {
          let filtered = this.habilidades.filter(
            item => item.name === habilidad
          );
          return filtered[0].descripcion;
        }
        if (habilidad === "Total vida") {
          let filtered = this.habilidades.filter(
            item => item.name === "Puntos de vida"
          );
          return filtered[0].normal;
        }
      }
    },
    getValue(habilidad) {
      let filtered = this.habilidades.filter(item => item.name === habilidad);
      return filtered[0].total;

      // + filtered[0].obj
    }
  },
  created() {
    this.user = this.$store.getters.getPj;
    let ref = firebase.database().ref(`pjs/${this.$store.getters.getPj}`);
    ref.on("value", snapshot => {
      const pj = snapshot.val();
      console.log("enMano", pj.enMano);
      this.pj = pj;
      this.habilidades = pj.habilidades;
      this.currentPv = pj.currentPv;
      this.totalPv = pj.totalPv;
      this.vitalidad = pj.vitalidad.total;
      this.enMano = pj.enMano;
      this.estado = pj.estado;
    });
    let ref2 = firebase
      .database()
      .ref(`/Aventuras/${this.$store.getters.getAventura}/currentPlayer`);
    ref2.on("value", snapshot => {
      const currentPlayer = snapshot.val();
      this.currentPlayer = currentPlayer;
    });
  }
};
</script>

<style scoped>
.energia {
  margin-top: 5px;
  height: 15px;
  opacity: 0.9;
  font-size: 11px;
  background: rgba(75, 75, 75, 0.9);
}
.glow-green {
  text-shadow: 1px 0px 7px rgb(0, 109, 53);
  filter: brightness(120%);
}
.glow-red {
  text-shadow: 1px 0px 12px rgb(191, 25, 28);
  filter: brightness(120%);
}
.vitality-symbol {
  font-size: 18px;
  opacity: 0.9;
}
.pj-stats {
  font-size: 12px;
  font-weight: 500;
}
.stats-enmano {
  filter: grayscale(100%) brightness(170%);
  max-height: 25px;
}
</style>
