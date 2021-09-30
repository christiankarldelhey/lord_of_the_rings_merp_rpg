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
    <div class="row">
      <div
        @click="pjActionsEnabled = false"
        style="pointer: cursor"
        name="Informacion"
        class="col-6 mt-2 celda-categoria mb-2 text-center"
      >
        <span
          id="Informacion"
          style="font-size: 12px;"
          :class="!pjActionsEnabled ? 'active' : 'inactive'"
          >INFORMACION</span
        >
      </div>
      <div
        @click="pjActionsEnabled = true"
        style="pointer: cursor"
        name="Acciones"
        class="col-6 mt-2 celda-categoria mb-2 text-center"
      >
        <span id="Acciones" :class="pjActionsEnabled ? 'active' : 'inactive'"
          >ACCIONES</span
        >
      </div>
    </div>
    <div v-if="!pjActionsEnabled" class="pj-stats mt-0">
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
            <!-- <span class="pull-right" style="padding-right: 12px;">{{
              this.estado.Actividad.hambre
            }}</span> -->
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
            <!-- <span class="pull-right" style="padding-right: 12px;">{{
              this.estado.Actividad.sed
            }}</span> -->
          </p>
        </div>
      </div>
      <div
        v-if="this.estado.Actividad.cansancio != 0 && this.pj.despierto"
        class="row"
      >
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
            <span v-if="this.estado.Actividad.cansancio > 0 && this.date"
              >Bien dormido</span
            >
            <!-- <span
              class="pull-right"
              style="padding-right: 12px; padding-top:3px"
              >{{ (this.date - this.estado.cansancio.final) / 3600000 }} hs
              s/dormir</span
            > -->
          </p>
        </div>
      </div>

      <div v-if="!this.pj.despierto" class="row">
        <div class="col-12 celda-rows-tabla py-2">
          <p style="font-size:12px,">
            <span>
              <i
                class="glow-green fa fa-moon-o pr-2"
                style="font-size:20px;"
              ></i>
            </span>
            <span>Estás dormido</span>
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
      <div v-if="!pj.estado.montado" class="row">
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
      <div v-if="pj.estado.montado" class="row">
        <div class="col-9 celda-rows-tabla py-2">
          <p style="font-size:12px,">
            <i class="ra-logo ra ra-horseshoe pr-2"></i>Metros x asalto
          </p>
        </div>
        <div class="col-3 celda-rows-tabla py-0">
          <p style="padding-top:10px">
            {{ this.lookPnj.mtsxasa }}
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

    <div v-if="pjActionsEnabled">
      <template v-if="partidaIniciada">
        <h5 class="pt-3" style="opacity: 0.7;">
          No podés dormir, comer, beber o interactuar con tu montura en el medio
          de un Asalto
        </h5>
      </template>
      <template v-if="!partidaIniciada">
        <div v-if="pj.despierto" class="row mb-3 mt-2">
          <div class="col-12">
            <p class="aventura-text mb-1">
              <span v-if="this.estado.Actividad.hambre < 0"
                >Tenés hambre.
              </span>
              <span v-if="this.estado.Actividad.hambre > 0"
                >Bien alimentado.
              </span>
              <span v-if="this.estado.Actividad.sed < 0">Tenés Sed. </span>
              <span v-if="this.estado.Actividad.sed > 0">Bien hidratado. </span>
              <span
                v-if="
                  (this.date - this.estado.consumos.ultimaComida) / 3600000 != 0
                "
                >Comiste hace
                {{ (this.date - this.estado.consumos.ultimaComida) / 3600000 }}
                hs.
              </span>
              <span
                v-if="
                  (this.date - this.estado.consumos.ultimaBebida) / 3600000 != 0
                "
              >
                Bebiste hace
                {{ (this.date - this.estado.consumos.ultimaBebida) / 3600000 }}
                hs</span
              >
            </p>
          </div>
          <button
            @click="openModal('Comer / Beber')"
            class="col-10 btn-merp pl-4 text-left"
          >
            <i class="ra ra-apple" style="pr-2 font-size:20px;"></i>
            <span class="ml-1">Comer / Beber </span>
          </button>
        </div>

        <div class="row mb-3" v-if="pj.despierto">
          <div class="col-12">
            <p class="aventura-text mb-1">
              <span v-if="this.estado.Actividad.cansancio < 0"
                >Estás cansado.
              </span>
              <span v-if="this.estado.Actividad.cansancio > 0"
                >Estás bien descansado.
              </span>
              <span
                v-if="(this.date - this.estado.cansancio.final) / 3600000 != 0"
              >
                Dormiste hace
                {{ (this.date - this.estado.cansancio.final) / 3600000 }} hs
              </span>
            </p>
          </div>
          <button
            @click="openModal('Dormir / Meditar')"
            class="col-10 btn-merp pl-4 text-left"
          >
            <i class="fa fa-moon-o" style="pr-2 font-size:20px;"></i>
            <span class="ml-1">Dormir / Meditar</span>
          </button>
        </div>

        <div class="row mb-3" v-if="pj.despierto && pj.familiares.length > 0">
          <div class="col-12">
            <!-- <img
              class="stats-enmano"
              style="margin-right:5px;"
              :src="this.caballo.min"
              width="24"
              alt=""
            /> -->
            <p class="aventura-text mb-1">
              <span v-if="this.caballo.mapa !== this.currentMap"
                >Tu caballo {{ this.caballo.nombre }} no se encuentra en este
                mapa, podes reencontrarte con el cuando vayas a
                {{ this.caballo.mapa }}
              </span>
            </p>
          </div>
          <!-- ACCIONES MONTADO -->
          <template v-if="this.caballo.mapa === this.currentMap">
            <button
              v-if="!this.pj.estado.montado && this.caballo.estado.inactivo"
              @click="separar('unir')"
              class="col-10 btn-merp pl-3 text-left"
            >
              <img
                class="stats-enmano"
                style="margin-right:5px;"
                :src="this.caballo.min"
                width="24"
                alt=""
              />
              <span class="ml-1">Llamar a {{ this.caballo.nombre }}</span>
            </button>
            <button
              v-if="this.pj.estado.montado"
              @click="montura('desmontar')"
              class="col-10 btn-merp pl-3 text-left"
            >
              <img
                class="stats-enmano"
                style="margin-right:5px;"
                :src="this.caballo.min"
                width="24"
                alt=""
              />
              <span class="ml-1">Desmontar {{ this.caballo.nombre }}</span>
            </button>

            <button
              v-if="!this.pj.estado.montado && !this.caballo.estado.inactivo"
              @click="montura('montar')"
              class="col-10 btn-merp pl-3 text-left"
            >
              <img
                class="stats-enmano"
                style="margin-right:5px;"
                :src="this.caballo.min"
                width="24"
                alt=""
              />
              <span class="ml-1">Montar {{ this.caballo.nombre }}</span>
            </button>
            <button
              v-if="!this.pj.estado.montado && !this.caballo.estado.inactivo"
              @click="separar('separar')"
              class="col-10 btn-merp pl-3 mt-3 text-left"
            >
              <img
                class="stats-enmano"
                style="margin-right:5px;"
                :src="this.caballo.min"
                width="24"
                alt=""
              />
              <span class="ml-1">Separarse de {{ this.caballo.nombre }}</span>
            </button>
          </template>
        </div>

        <div class="row mb-3" v-else>
          <div class="col-12">
            <p class="aventura-text mb-1">
              Llevás durmiendo
              {{ (this.date - this.estado.cansancio.inicio) / 3600000 }} hs
            </p>
          </div>
          <button
            @click="openModal('Despertar')"
            class="col-10 btn-merp pl-4 text-left"
          >
            <i class="fa fa-moon-o" style="pr-2 font-size:20px;"></i>
            <span class="ml-1">Despertar</span>
          </button>
        </div>
        <div v-if="this.caballo" class="row">
          <div class="col-12 text-center">
            <img
              style="opacity:0.5; filter:grayscale(0.8); width:120px"
              :src="this.caballo.url"
              alt=""
            />
          </div>
        </div>
      </template>
    </div>
    <b-modal hide-footer id="modal-1" size="lg" :title="accion">
      <div class="modal-body">
        <div class="container">
          <div v-if="accion === 'Comer / Beber'">
            <p class="my-4 pa-2" style="font-size: 20px">
              Vas a comer y/o beber: <br />
              Acordate que sacarte una racion de bebida y/o comida de tu
              inventario si estas comiendo en zonas de aventuras. Si no comes o
              bebes rellena con "No consume" y sino consulta con el Dj por la
              calidad de lo consumido.
            </p>
            <div class="form-group">
              <label for="type" class="">Comida</label>
              <select
                name="type"
                id="type"
                class="form-control"
                v-model="comida"
              >
                <option>
                  No consume
                </option>
                <option>
                  Pobre
                </option>
                <option>
                  Normal
                </option>
                <option>
                  Excelente
                </option>
              </select>
            </div>
            <div class="form-group">
              <label for="type" class="">Bebida</label>
              <select
                name="type"
                id="type"
                class="form-control"
                v-model="bebida"
              >
                <option>
                  No consume
                </option>
                <option>
                  Pobre
                </option>
                <option>
                  Normal
                </option>
                <option>
                  Excelente
                </option>
              </select>
            </div>
          </div>
          <div v-if="accion === 'Dormir / Meditar'">
            <p class="my-4 pa-2" style="font-size: 20px">
              Vas a dormir o meditar. <br />
              No podrás realizar ninguna acción hasta que despiertes. <br />
            </p>
          </div>
          <div v-if="accion === 'Despertar'">
            <p class="my-4 pa-2" style="font-size: 20px">
              Te despertaste de un sueño de horas <br />
              ¿Cómo dormiste?
            </p>
            <div class="form-group">
              <label for="type" class="">Calidad del sueño</label>
              <select
                name="type"
                id="type"
                class="form-control"
                v-model="dormir"
              >
                <option>
                  No dormi
                </option>
                <option>
                  Pobre
                </option>
                <option>
                  Normal
                </option>
                <option>
                  Excelente
                </option>
              </select>
            </div>
          </div>
        </div>
      </div>
      <footer id="my-modal___BV_modal_footer_" class="modal-footer">
        <button type="button" class="btn btn-merp-alert">
          Cancelar
        </button>
        <button @click="guardarCambiosPj" type="button" class="btn btn-merp">
          Guardar cambios
        </button>
      </footer>
    </b-modal>
  </div>
</template>
<script>
import * as firebase from "firebase/app";
import "firebase/storage";
import "firebase/database";

export default {
  data() {
    return {
      accion: "",
      date: "",
      bebida: "Normal",
      comida: "Normal",
      dormir: "Normal",
      pjActionsEnabled: false,
      pj: "",
      estado: "",
      user: "",
      caballo: false,
      currentMap: "",
      habilidades: "",
      currentPlayer: "",
      currentPv: null,
      totalPv: null,
      vitalidad: 0,
      enMano: { name: "mano vacia " }
    };
  },
  props: ["lookPnj", "partidaIniciada"],
  methods: {
    getTotalEstado() {
      let total =
        parseInt(this.pj.estado.Actividad.cansancio) +
        parseInt(this.pj.estado.Actividad.value) +
        parseInt(this.pj.estado.Actividad.sed) +
        parseInt(this.pj.estado.Actividad.hambre);
      firebase
        .database()
        .ref(`pjs/${this.pj.nombre}/estado/Actividad/total`)
        .set(total);
    },
    getHoursOfDifference(inicio, final) {
      let duracion = (final - inicio) / 3600000;
      return duracion;
    },
    guardarCambiosPj() {
      //Si se duerme o despierta
      if (this.accion === "Dormir / Meditar") {
        //console.log("endTurn", "se duerme");
        //Lo duermo
        this.pj.despierto = false;
        firebase
          .database()
          .ref(`pjs/${this.pj.nombre}/despierto`)
          .set(this.pj.despierto);
        //Creo objeto de cansancio con el inicio
        let newObj = {};
        newObj.inicio = this.date;
        this.pj.estado.cansancio = newObj;
        firebase
          .database()
          .ref(`pjs/${this.pj.nombre}/estado/cansancio`)
          .set(newObj);
      }
      //Si despertó
      if (this.accion === "Despertar") {
        this.pj.despierto = true;
        firebase
          .database()
          .ref(`pjs/${this.pj.nombre}/despierto`)
          .set(this.pj.despierto);
        //Completo objeto de cansancio y averiguo cuanto durmio
        let newObj = this.pj.estado.cansancio;
        newObj.final = this.date;
        newObj.duracion = this.getHoursOfDifference(
          newObj.inicio,
          newObj.final
        );
        newObj.calidad = this.dormir;
        //Me fijo si durmio bien o mal y calculo el cansancio para luego subirlo a la bbdd
        //console.log("0", this.pj.estado.Actividad.cansancio);
        switch (this.dormir) {
          case "No dormi":
            break;
          case "Pobre":
            this.pj.estado.Actividad.cansancio = (
              this.pj.estado.Actividad.cansancio / 2
            ).toFixed();
            break;
          case "Normal":
            this.pj.estado.Actividad.cansancio = 0;
            break;
          case "Excelente":
            this.pj.estado.Actividad.cansancio = 3;
            break;
          default:
            this.pj.estado.Actividad.cansancio = 0;
            break;
        }
        if (this.dormir !== "No dormi") {
          newObj.oldValue = this.pj.estado.Actividad.cansancio;
          this.pj.estado.cansancio = newObj;
          //Subo el nuevo valor del cansancio en el general
          firebase
            .database()
            .ref(`pjs/${this.pj.nombre}/estado/Actividad/cansancio`)
            .set(this.pj.estado.Actividad.cansancio);
          //Subo el objeto de cansancio
          firebase
            .database()
            .ref(`pjs/${this.pj.nombre}/estado/cansancio`)
            .set(newObj);
        }
      }
      //Si come o bebe
      if (this.accion === "Comer / Beber") {
        // console.log("endTurn", "come o bebe");
        let newObj = {};
        //Si come creo la fecha de comida y subo el calculo nuevo de hambre
        if (this.comida != "No consume") {
          newObj.ultimaComida = this.date;
          newObj.calidadComida = this.comida;
          switch (this.comida) {
            case "Pobre":
              this.pj.estado.Actividad.hambre = (
                this.pj.estado.Actividad.hambre / 2
              ).toFixed();
              break;
            case "Normal":
              this.pj.estado.Actividad.hambre = 0;
              break;
            case "Excelente":
              this.pj.estado.Actividad.hambre = 3;
              break;
            default:
              this.pj.estado.Actividad.hambre = 0;
              break;
          }
          newObj.comidaOldValue = this.pj.estado.Actividad.hambre;
          firebase
            .database()
            .ref(`pjs/${this.pj.nombre}/estado/Actividad/hambre`)
            .set(this.pj.estado.Actividad.hambre);
        }
        //Si toma creo la fecha de bebida y subo el calculo nuevo de hambre
        if (this.bebida != "No consume") {
          newObj.oldValue = this.pj.estado.Actividad.sed;
          newObj.ultimaBebida = this.date;
          newObj.calidadBebida = this.bebida;
          switch (this.bebida) {
            case "Pobre":
              this.pj.estado.Actividad.sed = (
                this.pj.estado.Actividad.sed / 2
              ).toFixed();
              break;
            case "Normal":
              this.pj.estado.Actividad.sed = 0;
              break;
            case "Excelente":
              this.pj.estado.Actividad.sed = 3;
              break;
            default:
              this.pj.estado.Actividad.sed = 0;
              break;
          }
          newObj.bebidaOldValue = this.pj.estado.Actividad.sed;
          firebase
            .database()
            .ref(`pjs/${this.pj.nombre}/estado/Actividad/sed`)
            .set(this.pj.estado.Actividad.sed);
        }
        //Creo el objeto de seguimiento
        firebase
          .database()
          .ref(`pjs/${this.pj.nombre}/estado/consumos`)
          .set(newObj);
      }
      this.getTotalEstado();
      this.$bvModal.hide("modal-1");
    },
    openModal(param) {
      this.accion = param;
      this.$bvModal.show("modal-1");
    },
    up() {
      firebase
        .database()
        .ref(`pjs/${this.$store.getters.getPj}/vitalidad`)
        .set(0);
    },
    bringMyHorse() {
      let ref = firebase
        .database()
        .ref(
          `Aventuras/${this.$store.getters.getAventura}/currentPercentagePos`
        );
      let pjPos = [100, 100];
      ref.on("value", snapshot => {
        const positions = snapshot.val();
        pjPos = positions[this.user];
      });
      let horsePos = [pjPos[0] + 3, pjPos[1]];
      firebase
        .database()
        .ref(
          `Aventuras/${this.$store.getters.getAventura}/currentPercentagePos/${this.caballo.nombre}`
        )
        .set(horsePos);
    },
    montura(param) {
      let resultado;
      param === "desmontar"
        ? (resultado = false)
        : (resultado = this.caballo.nombre);
      //Me traigo la pos del montado y se la paso al caballo pero lo corro un poco
      if (param === "desmontar") {
        this.bringMyHorse();
      }
      //Le digo que este montado
      firebase
        .database()
        .ref(`pjs/${this.user}/estado/montado`)
        .set(resultado);
      let isInactive;
      param === "desmontar" ? (isInactive = false) : (isInactive = true);
      firebase
        .database()
        .ref(
          `Aventuras/${this.$store.getters.getAventura}/Pnjs/${this.caballo.nombre}/estado/inactivo`
        )
        .set(isInactive);
    },
    separar(param) {
      let result;
      param === "separar" ? (result = true) : (result = false);
      firebase
        .database()
        .ref(
          `Aventuras/${this.$store.getters.getAventura}/Pnjs/${this.caballo.nombre}/estado/inactivo`
        )
        .set(result);
      if (param != "separar") {
        this.bringMyHorse();
      }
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
      // console.log("enMano", pj.enMano);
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
    let ref3 = firebase.database().ref(`/`);
    ref3.on("value", snapshot => {
      const game = snapshot.val();
      this.date = game.Clima.startDate;
      //Busco los caballos en los familiares
      let caballoName =
        this.pj.familiares.filter(item => item.type.includes("Caballo"))[0]
          .nombre || false;
      if (caballoName) {
        this.caballo =
          game.Aventuras[this.$store.getters.getAventura].Pnjs[caballoName];
      }
      this.currentMap =
        game.Aventuras[this.$store.getters.getAventura].currentMap;
    });
  }
};
</script>

<style scoped>
span.active {
  font-size: 12px;
  cursor: pointer;
  opacity: 100%;
}
span.inactive {
  font-size: 12px;
  cursor: pointer;
  opacity: 30%;
}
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
