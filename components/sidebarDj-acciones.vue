<template>
  <div>
    <div class="sidebar-dj-body">
      <!-- PLAYERSCARROUSEL -->
      <div
        v-if="partida.status && !showLogs && !partida.resolveAssault"
        class="card mb-0 aventuras-card mb-2"
        style="background-color: rgba(6, 6, 6, 0.4) !important;
    background-size: cover; border: 2.5px solid rgba(6, 6, 6, 0.6) !important;"
      >
        <div class="card-body my-0 py-0 mx-0 px-1" style="">
          <div class="row mb-2">
            <div class="col-12">
              <i
                @click="moveInGallery('-')"
                style="font-size:18px; opacity:0.8; padding-top:12px;"
                class="pl-1 pr-1 fa fa-chevron-left"
                aria-hidden="true"
              ></i>

              <img
                v-for="(pj, i) in Object.keys(pnjs).slice(
                  galleryIndex,
                  galleryEnd
                )"
                class="mx-1"
                :class="{
                  active: pnjs[pj].nombre === playerTurn,
                  inactive: pnjs[pj].nombre !== playerTurn,
                  finished: partida.temp[pnjs[pj].nombre].pjFinishedTurn
                }"
                :key="i"
                height="38"
                @click="changePj(pnjs[pj].nombre)"
                :src="pnjs[pj].min"
                alt="pj"
              />

              <i
                @click="moveInGallery('+')"
                style="font-size:18px; opacity:0.8; padding-top:12px;"
                class="pl-1 pr-1 fa fa-chevron-right pull-right"
                aria-hidden="true"
              ></i>
            </div>
          </div>
        </div>
      </div>

      <div class="card mb-0 aventuras-card">
        <div
          class="card-body"
          style="height: calc(100vh - 140px); overflow: scroll; padding: 0.7rem;"
        >
          <div class="col-12">
            <b-form-checkbox
              class="pull-right mt-2"
              @change="showLogs = !showLogs"
              name="check-button"
              switch
            >
            </b-form-checkbox>
          </div>

          <!-- OLDLOGS -->
          <template v-if="showLogs">
            <h6 class="pt-0 mt-2 mb-4" style="font-style: italic;">
              Acciones pasadas
            </h6>
            <div
              v-for="(partida, i) in this.totalLogs"
              :key="i"
              class="my-2 pb-3 pt-2"
            >
              <h6>{{ partida.map }}, {{ getDate(partida.date) }}</h6>
              <p class="mb-0 aventura-text">Asalto: {{ partida.number }}</p>
              <div
                class="pb-3 mb-2 card"
                style="background-color: rgba(255,255,255, 0.1)!important; padding: 10px;"
                v-for="(log, i) in partida.log"
                :key="i"
              >
                <div class="row mb-3">
                  <div v-if="log.min" class="mb-0 col-2">
                    <img
                      :src="`${log.min}`"
                      class="mr-3"
                      alt=""
                      style="height:47px; width:47px; cursor: pointer; filter: grayscale(100%);"
                      :id="log.min"
                    />
                  </div>
                  <div class="col-10 pr-0">
                    <div class="py-2">
                      <span style="font-weight: 500; margin-bottom: 5px;">
                        {{ log.player }} - {{ log.accion }}
                      </span>
                      <br />
                      <span class="aventura-text">
                        {{ log.habilidad }}
                      </span>
                    </div>
                  </div>
                </div>
                <div class="row mb-3 col-12">
                  <p
                    class="aventura-text"
                    v-if="log.resultado"
                    v-html="log.resultado"
                  ></p>
                  <span
                    class="aventura-text"
                    v-if="log.observaciones"
                    v-html="log.observaciones"
                  ></span>
                </div>
              </div>
            </div>
          </template>

          <!-- ASSAULTMENU -->
          <template v-if="!partida.status && !showLogs">
            <h5 style="font-weight:400;" class="mt-2">Asalto finalizado</h5>
            <p class="mt-4" style="font-size:15px;">
              En esta instancia si querés podés cambiar de mapa y/o adelantar
              horas en la aventura. Cuando este todo listo podes iniciar un
              nuevo asalto.
            </p>
            <div class="row mt-4">
              <div class="col-12">
                <h6>
                  ¿Pasar horas?
                </h6>
                <h6 class="mt-3" style="font-weight:400">
                  <i
                    @click="passHours('-')"
                    style="font-size:18px;"
                    class="pl-2 pr-2 fa fa-chevron-left pull-left"
                    aria-hidden="true"
                  ></i
                  ><span class="text-center">{{ getDate(this.testDate) }}</span>
                  <i
                    @click="passHours('+')"
                    style="font-size:18px;"
                    class="pl-2 pr-2 fa fa-chevron-right pull-right"
                    aria-hidden="true"
                  ></i>
                </h6>
                <button
                  type="button"
                  @click="confirmNewTime"
                  class="btn btn-merp mt-3"
                  :disabled="this.partida.date === this.testDate"
                >
                  <i
                    style="font-size:16px; opacity:0.7;"
                    class="pr-1 fa fa-hourglass-half"
                    aria-hidden="true"
                  ></i>
                  {{
                    this.partida.date > this.testDate ? "Retroceder" : "Avanzar"
                  }}
                  {{
                    this.hoursOfDifference != 0 ? this.hoursOfDifference : ""
                  }}
                  horas
                </button>
                <button
                  @click="iniciarPartida"
                  type="button"
                  class="btn btn-merp mt-3"
                >
                  Nuevo Asalto
                </button>
                <h6 class="mt-5">
                  ¿Reiniciar estado de Jugadores? <br />
                  (cansancio, hambre, sed)
                </h6>
                <button
                  @click="resetPjs"
                  type="button"
                  class="btn btn-merp mt-3"
                >
                  Reiniciar Pjs
                </button>
              </div>
            </div>
          </template>

          <!-- ASSAULTRESULTS -->
          <template
            v-if="partida.resolveAssault && partida.status && !showLogs"
          >
            <h6 class="pt-0 mt-2" style="font-style: italic;">
              {{ this.currentMap }}
            </h6>
            <p>
              Asalto <b>{{ this.partida.number }}</b>
            </p>
            <button @click="handleModal('show')" class="btn btn-merp mb-2 ml-0">
              Vista diario
            </button>
            <button @click="finPartida('new')" class="btn btn-merp mb-2 ml-0">
              Nuevo Asalto
            </button>
            <button
              @click="finPartida('end')"
              class="btn btn-merp-alert mb-2 ml-0"
            >
              Fin Asalto
            </button>
            <div
              class="pb-3 mb-2 card"
              style="background-color: rgba(255,255,255, 0.1)!important; padding: 10px;"
              v-for="(log, i) in getLog()"
              :key="i"
            >
              <estado-bar
                :jugadores="jugadores"
                :pj="pnjs[log.player]"
                :pjName="log.player"
              >
              </estado-bar>

              <p class="mb-0" style="font-weight: 600;">
                {{ log.accion.split(". ")[1] }}
              </p>
              <p class="mb-0">{{ log.habilidad }}</p>
              <p class="mb-0 mt-2 aventura-text" v-html="log.resultado"></p>
              <p class="mb-0 mt-1 aventura-text">{{ log.observaciones }}</p>
            </div>
          </template>

          <!-- ASSULTACTIONS -->
          <template
            v-if="partida.status && !partida.resolveAssault && !showLogs"
          >
            <turno-pj
              :jugadores="jugadores"
              :key="playerTurn"
              :getInfoFromPj="getInfoFromPj"
              :partida="partida"
              :pnjs="pnjs"
              :pj="pnjs[playerTurn]"
              :playerTurn="playerTurn"
            ></turno-pj>
          </template>
        </div>
      </div>
    </div>
    <div>
      <!-- MODAL -->
      <b-modal
        :title="getDate(partida.date) + ' - ' + partida.map"
        id="resolucion-modal"
        hide-footer
        hide-header
        size="lg"
      >
        <resolucion-modal
          :jugadores="jugadores"
          :propsPjName="pjName"
          :finPartida="finPartida"
          :isPj="isPj"
          :pnjs="pnjs"
          :sortedLogs="saveOrderedLogs()"
          :handleModal="handleModal"
          :modalStatus="modalStatus"
          :totalLogs="totalLogs"
          :getDate="getDate"
          :currentPartida="partida"
        >
        </resolucion-modal>
      </b-modal>
    </div>
  </div>
</template>

<script>
import * as firebase from "firebase/app";
import "firebase/storage";
import "firebase/database";

export default {
  components: {
    EstadoBar: () => import("~/components/estadoBar.vue"),
    ResolucionModal: () => import("~/components/resolucion-modal.vue"),
    TurnoPj: () => import("~/components/turnoPj.vue")
  },
  data() {
    return {
      galleryIndex: 0,
      showLogs: false,
      currentGame: false,
      partida: {
        map: false,
        date: 0,
        status: false,
        number: 0,
        id: 0,
        asalto: 0,
        log: [],
        resolveAssault: false,
        temp: false
      },
      getInfoFromPj: false,
      shouldUpdate: "closed",
      tempInfo: "",
      currentMap: "",
      jugadores: [],
      pnjsNames: "",
      pnjs: [],
      pj: "",
      pjFinishedTurn: false,
      mode: "normal",
      totalLogs: [],

      hoursOfDifference: 0,
      testDate: false,

      metrosMovidos: 0,
      game: false
    };
  },
  props: ["pjName", "playerTurn", "passIndexToFather", "indexToSon"],
  created() {
    console.log("created");
    //Llamo al juego entero
    let ref = firebase.database().ref(`/`);
    ref.on("value", snapshot => {
      const game = snapshot.val();
      this.game = game;
      this.jugadores = game.Players;
    });
    //Traigo los jugadores
    let jugadores = this.jugadores;
    let players = {};
    let pjs = this.game.pjs;
    jugadores.forEach(function(player, index) {
      players[player] = pjs[player];
    });
    // console.log("del created", this.partida.number);
    //Traeme la partida solo si esta en curso y si el jugador tiene algo guardado populame el data
    if (this.game.Aventuras[this.game.currentGame].partida.status === true) {
      this.partida = this.game.Aventuras[this.game.currentGame].partida;
    } else {
      //Solo traeme el numero de partida el resto agarralo del data
      this.partida.number = this.game.Aventuras[
        this.game.currentGame
      ].partida.number;
    }
    //Traigo los PNJS y los mezclo con los jugadores
    let pnjsNames = this.game.Aventuras[this.game.currentGame].mapas[
      this.game.Aventuras[this.game.currentGame].currentMap
    ].pnjs;
    if (!pnjsNames) {
      pnjsNames = [];
    }

    this.galleryIndex = this.indexToSon;

    //Traigo solo los pnjs de este mapa
    if (pnjsNames.length !== 0) {
      this.pnjs = Object.fromEntries(
        Object.entries(
          this.game.Aventuras[this.game.currentGame].Pnjs
        ).filter(([key, value]) => pnjsNames.some(j => j === key))
      );
      let filteredPnjs = this.pnjs;
      let result = {};
      Object.keys(filteredPnjs).forEach(name => {
        if (!filteredPnjs[name].estado.inactivo) {
          result[name] = filteredPnjs[name];
        }
      });
      this.pnjs = result;
    }

    this.pnjs = { ...this.pnjs, ...players };
    this.pnjsNames = Object.keys(this.pnjs);

    //Defino el jugador que esta en turno pero solo si sigue existiendo
    if (this.pnjsNames.some(j => j === this.playerTurn)) {
      this.pj = this.pnjs[this.playerTurn];
    } else {
      this.pj = this.pnjs[this.pnjsNames[0]];
    }

    //Traigo la fecha y hora de la partida
    this.totalLogs = Array.isArray(
      this.game.Aventuras[this.game.currentGame].totalLogs
    )
      ? this.game.Aventuras[this.game.currentGame].totalLogs
      : [];
    this.partida.date = this.game.Clima.startDate;
    this.testDate = this.game.Clima.startDate;
    if (!this.game.Aventuras[this.game.currentGame].partida.status) {
      firebase
        .database()
        .ref(`/Aventuras/playerTurn`)
        .set(this.pnjsNames[0]);
    }
    this.currentMap = this.game.Aventuras[this.game.currentGame].currentMap;
  },
  computed: {
    galleryEnd() {
      return this.galleryIndex + 6 >= Object.keys(this.pnjs).length
        ? Object.keys(this.pnjs).length
        : this.galleryIndex + 6;
    }
  },
  methods: {
    moveInGallery(param) {
      if (param === "-") {
        this.galleryIndex - 1 < 0
          ? (this.galleryIndex = 0)
          : (this.galleryIndex = this.galleryIndex - 1);
      } else {
        this.galleryIndex + 1 < 0
          ? (this.galleryIndex = 0)
          : (this.galleryIndex = this.galleryIndex + 1);
      }
    },
    aceptPopover(val1, val2, newValue) {
      //console.log("aceptpopover");
      this.valores.extra = newValue;
      this.$root.$emit("bv::hide::popover", "popover-button-sync");
    },
    //Le dice al modal que se abra o cierra
    handleModal(mode) {
      if (mode === "show") {
        this.$bvModal.show("resolucion-modal");
      } else {
        this.$bvModal.hide("resolucion-modal");
      }
    },
    modalStatus(status) {
      this.shouldUpdate = status;
    },
    getDate(date) {
      date = date + 10800000;
      let timestamp = { seconds: date, nanoseconds: 0 };
      let myDate = new Date(timestamp.seconds);
      myDate =
        myDate.getDate() +
        " de " +
        myDate.toLocaleString("default", { month: "long" }) +
        " " +
        myDate.getHours() +
        ":00 hs ";
      return myDate;
    },
    getHoursOfDifference(inicio, final) {
      let duracion = (final - inicio) / 3600000;
      return duracion;
    },
    resetPjs() {
      // debugger;
      let date = this.testDate;
      let pnjs = this.pnjs;
      this.jugadores.forEach(function(pj, index) {
        //console.log(pj);
        let newState = {
          Actividad: {
            cansancio: 0,
            duracion: 0,
            hambre: 0,
            sed: 0,
            total: 0,
            value: 0
          },
          montado: pnjs[pj].estado.montado ? pnjs[pj].estado.montado : false,
          Aturdido: {
            duracion: 0,
            status: false
          },
          "Puntos por asalto": {
            duracion: 0,
            pv: 0
          },
          Visible: {
            status: true
          },
          cansancio: {
            calidad: "Normal",
            desc: "",
            duracion: 0,
            final: date,
            inicio: date,
            oldValue: 0
          },
          consumos: {
            bebidaOldValue: 0,
            comidaOldValue: 0,
            calidadBebida: "Normal",
            calidadComida: "Normal",
            ultimaComida: date,
            ultimaBebida: date
          },
          salud: "saludable"
        };
        firebase
          .database()
          .ref(`pjs/${pj}/estado`)
          .set(newState);
      });
    },
    iniciarPartida() {
      //Subo la partida a los logs locales y al historial de logs (la archivo)
      let logs = this.totalLogs;
      let partida = this.partida;
      delete partida.temp;
      logs.unshift(partida);
      firebase
        .database()
        .ref(`/Aventuras/${this.$store.getters.getAventura}/totalLogs`)
        .set(logs);
      //Pongo el primer jugador
      firebase
        .database()
        .ref(`/Aventuras/${this.$store.getters.getAventura}/playerTurn`)
        .set(this.pnjsNames[0]);
      this.partida.map = this.currentMap;
      //Defino el comienzo
      this.partida.status = true;
      // console.log("del iniciar partida", this.partida.number);
      //Seteo los temp para que todos esten inicializados
      let temp = {};
      Object.keys(this.pnjs).forEach(name => {
        //console.log(name);
        temp[name] = {
          pjFinishedTurn: false
        };
      });
      this.partida.temp = temp;
      this.partida.asalto = 1;
      this.partida.log = [];
      this.partida.resolveAssault = false;
      this.partida.id = Math.floor(new Date().getTime() + Math.random());

      //Por cada jugador calculo hambre, sed, cansancio y heridas
      Object.keys(this.pnjs).forEach(name => {
        this.pjTurnChanges(name);
      });
      this.partida.number = this.partida.number + 1;
      firebase
        .database()
        .ref(`/Aventuras/${this.$store.getters.getAventura}/partida`)
        .set(this.partida);
      // debugger;
    },
    updateLogs() {
      console.log("update logs");
      let logs = this.totalLogs;
      logs[0].log = this.partida.log;
      firebase
        .database()
        .ref(`/Aventuras/${this.$store.getters.getAventura}/totalLogs`)
        .set(logs);
    },
    finPartida(param) {
      // debugger;
      this.partida.status = false;
      // console.log(this.partida, "es la partida que subo");
      firebase
        .database()
        .ref(`/Aventuras/${this.$store.getters.getAventura}/partida`)
        .set(this.partida);
      this.updateLogs();
      if (param === "new") {
        this.iniciarPartida();
      }
    },
    passHours(param) {
      if (param === "+") {
        this.testDate = this.testDate + 3600000;
      }
      if (param === "-") {
        this.testDate = this.testDate - 3600000;
      }
      if (this.testDate > this.partida.date) {
        this.hoursOfDifference = (this.testDate - this.partida.date) / 3600000;
        // console.log(this.hoursOfDifference);
        return;
      }
      if (this.testDate < this.partida.date) {
        this.hoursOfDifference = (this.partida.date - this.testDate) / 3600000;
        // console.log(this.hoursOfDifference);
        return;
      } else {
        this.hoursOfDifference = 0;
        // console.log(this.hoursOfDifference);
        return;
      }
    },
    confirmNewTime() {
      firebase
        .database()
        .ref(`Clima/startDate`)
        .set(this.testDate);
    },
    newAsalto() {
      // console.log("nuevo asalto");
      firebase
        .database()
        .ref(`/Aventuras/${this.$store.getters.getAventura}/playerTurn`)
        .set(this.pnjsNames[0]);
      this.partida.resolveAssault = false;
      this.partida.status = true;
      this.partida.asalto = this.partida.asalto + 1;
      firebase
        .database()
        .ref(`/Aventuras/${this.$store.getters.getAventura}/partida`)
        .set(this.partida);
      this.updateLogs();
    },
    getLog() {
      //debugger;
      let logs = this.partida.log || [];
      let log = logs.filter(
        r => r.asalto == this.partida.asalto && r.partida == this.partida.number
      );
      //Ordeno los logs
      log = log.sort((a, b) => a.accion.localeCompare(b.accion));
      // console.log("ordenado", log);
      return log;
    },
    saveOrderedLogs() {
      if (this.partida.log) {
        let log = this.partida.log.filter(
          r =>
            r.asalto == this.partida.asalto && r.partida == this.partida.number
        );
        // console.log("log", log);
        log = log.sort((a, b) => a.accion.localeCompare(b.accion));
        return log;
      } else {
        return;
      }
    },
    isPj(pj) {
      return this.jugadores.some(j => j === pj);
    },
    getTotalEstado(pj) {
      let total =
        parseInt(this.pnjs[pj].estado.Actividad.cansancio) +
        parseInt(this.pnjs[pj].estado.Actividad.value) +
        parseInt(this.pnjs[pj].estado.Actividad.sed) +
        parseInt(this.pnjs[pj].estado.Actividad.hambre);
      if (this.isPj(pj)) {
        firebase
          .database()
          .ref(`pjs/${pj}/estado/Actividad/total`)
          .set(total);
      } else {
        firebase
          .database()
          .ref(
            `/Aventuras/${this.$store.getters.getAventura}/Pnjs/${pj}/estado/Actividad/total`
          )
          .set(total);
      }
    },
    getData(pj, param, value) {
      if (this.habilidad && this.isPj(pj)) {
        let result = this.pnjs[pj].habilidades.filter(r => r.name == param)[0];
        // this.valores.bon = result[value];
        return result[value];
      }
      if (this.habilidad && !this.isPj(pj)) {
        // this.valores.bon = this.pnjs[pj].habilidades[param];
        return this.pnjs[pj].habilidades[param];
      }
      return "";
    },
    fillPjTurn(pj, mode) {
      // debugger;
      console.log("HOLA");
      this.partida.temp[pj].pjFinishedTurn = true;
      //Escribo los datos del temp con lo que hizo en el turno
      firebase
        .database()
        .ref(`/Aventuras/${this.$store.getters.getAventura}/partida/temp/${pj}`)
        .set(this.partida.temp[pj]);
      //Subo el turno al log de la partida
      let partidaLog;
      !this.partida.log ? (partidaLog = []) : (partidaLog = this.partida.log);
      let turno = {};
      turno.player = pj;
      turno.min = this.pnjs[pj].min;
      turno.map = this.currentMap;
      turno.partida = this.partida.number;
      turno.idPartida = this.partida.id;
      turno.asalto = this.partida.asalto;
      turno.resultado = mode === "autoFill" ? "" : this.resultado;
      if (this.blanco && this.blanco != "Sin blanco") {
        turno.target = mode === "autoFill" ? "" : this.blanco;
      }
      turno.accion = mode === "autoFill" ? "F. Ninguna" : this.accion;
      turno.habilidad = mode === "autoFill" ? "" : this.habilidad;
      turno.observaciones = mode === "autoFill" ? "" : this.observaciones;
      partidaLog.push(turno);
      this.partida.log = partidaLog;
      firebase
        .database()
        .ref(`/Aventuras/${this.$store.getters.getAventura}/partida/log`)
        .set(partidaLog);
      console.log("CHAU");
    },
    endTurn(isTheEnd) {
      //Creo la partida y la subo
      //Jugador termino su turno
      this.pjFinishedTurn = true;
      this.fillPjTurn(this.playerTurn, "playerTurn");
      //Cambios en el pj si se duerme, despierta o come/bebe en este turno que pasó
      if (
        this.accion === "J. Dormir" ||
        this.accion === "J. Despertar" ||
        this.accion === "K. Comer/Beber"
      ) {
        this.endTurnPjChanges;
      }
      console.log("endTurnPjChanges completed");
      //Preparo PROXIMO TURNO
      //Me fijo que jugadores aun no han terminado
      let pnjsUnfinished = Object.keys(this.partida.temp).filter(
        name => this.partida.temp[name].pjFinishedTurn === false
      );
      //Si hay jugadores sin terminar agarra el primer index de ellos y sigue el turno
      if (pnjsUnfinished[0]) {
        firebase
          .database()
          .ref(`/Aventuras/${this.$store.getters.getAventura}/playerTurn`)
          .set(pnjsUnfinished[0]);
      }
      //Si todos terminaron o decidimos cortar aca se acaba el asalto
      if (!pnjsUnfinished[0] || isTheEnd) {
        //console.log("cambia el turno");
        if (pnjsUnfinished[0]) {
          console.log("fillPjTurn 2 init");
          pnjsUnfinished.forEach(pjName => {
            this.fillPjTurn(pjName, "autoFill");
          });
          console.log("fillPjTurn 2 end");
        }
        this.partida.resolveAssault = true;
        firebase
          .database()
          .ref(`/Aventuras/${this.$store.getters.getAventura}/partida`)
          .set(this.partida);
      }
      console.log("endturn end");
    },
    endTurnPjChanges() {
      //Si se duerme o despierta
      if (this.accion === "J. Dormir") {
        //console.log("endTurn", "se duerme");
        //Lo duermo
        this.pj.despierto = false;
        firebase
          .database()
          .ref(`pjs/${this.playerTurn}/despierto`)
          .set(this.pj.despierto);
        //Creo objeto de cansancio con el inicio
        let newObj = {};
        newObj.inicio = this.partida.date;
        firebase
          .database()
          .ref(`pjs/${this.playerTurn}/estado/cansancio`)
          .set(newObj);
      }
      //Si despertó
      if (this.accion === "J. Despertar") {
        this.pj.despierto = true;
        firebase
          .database()
          .ref(`pjs/${this.playerTurn}/despierto`)
          .set(this.pj.despierto);
        //Completo objeto de cansancio y averiguo cuanto durmio
        let newObj = this.pj.estado.cansancio;
        newObj.final = this.partida.date;
        newObj.duracion = this.getHoursOfDifference(
          newObj.inicio,
          newObj.final
        );
        newObj.calidad = this.calidad1;
        newObj.desc = this.observaciones;
        //Me fijo si durmio bien o mal y calculo el cansancio para luego subirlo a la bbdd
        //console.log("0", this.pj.estado.Actividad.cansancio);
        switch (this.calidad1) {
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
        newObj.oldValue = this.pj.estado.Actividad.cansancio;
        //console.log("2", this.pj.estado.Actividad.cansancio);
        //Subo el nuevo valor del cansancio en el general
        firebase
          .database()
          .ref(`pjs/${this.playerTurn}/estado/Actividad/cansancio`)
          .set(this.pj.estado.Actividad.cansancio);
        //Subo el objeto de cansancio
        firebase
          .database()
          .ref(`pjs/${this.playerTurn}/estado/cansancio`)
          .set(newObj);
        //console.log("3", this.pj.estado.Actividad.cansancio);
        this.getTotalEstado(this.playerTurn);
      }
      //Si come o bebe
      if (this.accion === "K. Comer/Beber") {
        // console.log("endTurn", "come o bebe");
        let newObj = {};
        //Si come creo la fecha de comida y subo el calculo nuevo de hambre
        if (this.calidad1 != "No consume") {
          newObj.ultimaComida = this.partida.date;
          newObj.calidadComida = this.calidad1;
          switch (this.calidad1) {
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
            .ref(`pjs/${this.playerTurn}/estado/Actividad/hambre`)
            .set(this.pj.estado.Actividad.hambre);
        }
        //Si toma creo la fecha de bebida y subo el calculo nuevo de hambre
        if (this.calidad2 != "No consume") {
          newObj.oldValue = this.pj.estado.Actividad.sed;
          newObj.ultimaBebida = this.partida.date;
          newObj.calidadBebida = this.calidad2;
          switch (this.calidad2) {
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
            .ref(`pjs/${this.playerTurn}/estado/Actividad/sed`)
            .set(this.pj.estado.Actividad.sed);
        }
        //Creo el objeto de seguimiento
        firebase
          .database()
          .ref(`pjs/${this.playerTurn}/estado/consumos`)
          .set(newObj);
      }
    },
    changePj(currentPj) {
      //Salvo el estado del jugador anterior
      // let tempData = {};
      // tempData.pjFinishedTurn = this.pjFinishedTurn;
      // tempData.accion = this.accion;
      // tempData.isMontado = this.isMontado;
      // tempData.filteredHabs = this.filteredHabs;
      // tempData.habilidad = this.habilidad;
      // tempData.dificultad = this.dificultad;
      // tempData.dificultadValue = this.dificultadValue;
      // tempData.blanco = this.blanco;
      // tempData.critico = this.critico;
      // tempData.bd = this.bd;
      // tempData.porcentajeBO = this.porcentajeBO;
      // tempData.valores = this.valores;
      // tempData.isAbierta = this.isAbierta;
      // tempData.dado2 = this.dado2;
      // tempData.criticosYpifias = this.criticosYpifias;
      // tempData.resultado = this.resultado;
      // tempData.observaciones = this.observaciones;
      // tempData.calidad2 = this.calidad2;
      // tempData.calidad1 = this.calidad1;
      // tempData.metrosMovidos = this.metrosMovidos;
      // this.passIndexToFather(this.galleryIndex);
      // firebase
      //   .database()
      //   .ref(
      //     `/Aventuras/${this.$store.getters.getAventura}/partida/temp/${this.playerTurn}`
      //   )
      //   .set(tempData);
      this.getInfoFromPj = !this.getInfoFromPj;
      firebase
        .database()
        .ref(`/Aventuras/${this.$store.getters.getAventura}/playerTurn`)
        .set(currentPj);
    },
    pjTurnChanges(pj) {
      // debugger;
      //ATURDIDO
      let newEstado = this.pnjs[pj].estado;
      if (newEstado.Aturdido.status && newEstado.Aturdido.duracion != 0) {
        newEstado.Aturdido.duracion = newEstado.Aturdido.duracion - 1;
        if (newEstado.Aturdido.duracion <= 0) {
          newEstado.Aturdido.status = false;
        }
      }
      //HEMORRAGIA - PERDIDA DE PV
      if (newEstado["Puntos por asalto"].pv != 0) {
        // debugger;
        let pvLost = newEstado["Puntos por asalto"].pv;
        //Si ya se acabo el tiempo de hemorragia y sigue teniendo value de perdida
        if (newEstado["Puntos por asalto"].duracion <= 1) {
          newEstado["Puntos por asalto"].pv = 0;
          newEstado["Puntos por asalto"].duracion = 0;
        } else {
          newEstado["Puntos por asalto"].duracion =
            newEstado["Puntos por asalto"].duracion - 1;
          //Gestion de pv
          //Si es PJ
          if (this.isPj(pj)) {
            this.pnjs[pj].currentPv = this.pnjs[pj].currentPv - pvLost;
            firebase
              .database()
              .ref(`pjs/${pj}/currentPv`)
              .set(this.pnjs[pj].currentPv);
          }
          //Si es criatura
          if (this.pnjs[pj].criatura) {
            this.pnjs[pj].currentPv = this.pnjs[pj].currentPv - pvLost;
            firebase
              .database()
              .ref(
                `/Aventuras/${this.$store.getters.getAventura}/Pnjs/${pj}/currentPv`
              )
              .set(this.pnjs[pj].currentPv);
            //Si es PNJ
          }
          if (this.pnjs[pj].habilidades.currentPv) {
            this.pnjs[pj].habilidades.currentPv =
              this.pnjs[pj].habilidades.currentPv - pvLost;
            firebase
              .database()
              .ref(
                `/Aventuras/${this.$store.getters.getAventura}/Pnjs/${pj}/habilidades/currentPv`
              )
              .set(this.pnjs[pj].habilidades.currentPv);
          }
        }
      }
      //Si esta con actividad negativa
      if (newEstado.Actividad.value != 0 && newEstado.Actividad.duracion > 0) {
        newEstado.Actividad.duracion = newEstado.Actividad.duracion - 1;
        if (newEstado.Actividad.duracion <= 0) {
          newEstado.Actividad.value = 0;
        }
      }
      //Recalculo de hambre, sed y cansancio si es un PJ, esta despierto y pasaron horas
      if (this.isPj(pj) && this.partida.date != this.testDate) {
        //CANSANCIO
        if (newEstado.cansancio && this.pnjs[pj].despierto) {
          //Me fijo hace cuanto se desperto
          let horasSinDormir = this.getHoursOfDifference(
            newEstado.cansancio.final,
            this.partida.date
          );
          //Si se desperto hace mas de 16 hs comienza a haber penalizacion
          if (horasSinDormir > 16) {
            //Definimos un valor de bonificacion heredado positivo o negativo
            let oldValue;
            newEstado.cansancio.oldValue
              ? (oldValue = newEstado.cansancio.oldValue)
              : (oldValue = 0);
            //Sumo el modificador heredado por el nuevo q se actualiza
            let newValue =
              parseInt(oldValue) + parseInt(-Math.abs(horasSinDormir - 16));
            //La penalizacion no puede ser menor que -50
            newValue < -50 ? (newValue = -50) : (newValue = newValue);
            //Subo el nuevo cansancio y sumo todos los valores para cambiar el total de penalizaciones
            newEstado.Actividad.cansancio = newValue;
          }
        }
        //COMIDA Y BEBIDA
        let horasSinComer = this.getHoursOfDifference(
          newEstado.consumos.ultimaComida,
          this.partida.date
        );
        if (horasSinComer > 6) {
          let comidaOldValue;
          newEstado.consumos.comidaOldValue
            ? (comidaOldValue = newEstado.consumos.comidaOldValue)
            : (comidaOldValue = 0);
          let newValue =
            parseInt(comidaOldValue) + parseInt(-Math.abs(horasSinComer - 6));
          newValue < -50 ? (newValue = -50) : (newValue = newValue);
          newEstado.Actividad.hambre = newValue;
        }
        let horasSinBeber = this.getHoursOfDifference(
          newEstado.consumos.ultimaBebida,
          this.partida.date
        );
        if (horasSinBeber > 6) {
          let bebidaOldValue;
          newEstado.consumos.bebidaOldValue
            ? (bebidaOldValue = newEstado.consumos.bebidaOldValue)
            : (bebidaOldValue = 0);
          let newValue =
            parseInt(bebidaOldValue) + parseInt(-Math.abs(horasSinBeber - 6));
          newValue < -50 ? (newValue = -50) : (newValue = newValue);
          newEstado.Actividad.sed = newValue;
        }
        //console.log("llegaste");
      }
      if (this.isPj(pj)) {
        firebase
          .database()
          .ref(`pjs/${pj}/estado/`)
          .set(newEstado);
      } else {
        firebase
          .database()
          .ref(
            `/Aventuras/${this.$store.getters.getAventura}/Pnjs/${pj}/estado`
          )
          .set(newEstado);
      }
      this.getTotalEstado(pj);
    }
  }
};
</script>

<style scoped>
img.finished {
  opacity: 0.3 !important;
  pointer-events: none;
  cursor: none;
}
.popover {
  position: fixed !important;
  top: 0px !important;
  left: 340px !important;
}
.popover .arrow {
  display: none !important;
}

.btn-merp {
  background-color: rgba(255, 255, 255, 0.1) !important;
  /* border: 1px solid rgba(0,0,0, 0.5)!important; */
  border: 1.5px solid rgba(255, 255, 255, 0.1) !important;
  color: #d0d0d0 !important;
  margin-right: 7px;
}

.energia {
  margin-top: 10px;
  width: 48px;
  height: 5px;
}
</style>
