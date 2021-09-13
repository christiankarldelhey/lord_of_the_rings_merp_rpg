<template>
  <div>
    <header class="mb-3 text-center mx-4">
      <span style="font-size: 22px;"
        ><i
          v-if="this.totalLogs.length - 1 !== this.asaIndex"
          class="pr-2 pt-2 fa fa-chevron-left pull-left"
          aria-hidden="true"
          style="font-size: 22px; opacity:0.9; cursor:pointer;"
          @click="goToAsa('back')"
        ></i
        ><span v-if="accionesPasadas"
          >Asalto {{ this.totalLogs[this.asaIndex].number }} -
          {{ this.getDate(this.totalLogs[this.asaIndex].date) }} -
          {{ this.totalLogs[this.asaIndex].map }}</span
        >
        <span v-if="!accionesPasadas"
          >Asalto {{ this.currentPartida.number }} -
          {{ this.getDate(this.currentPartida.date) }} -
          {{ this.currentPartida.map }}</span
        ><i
          v-if="accionesPasadas"
          class="pl-2 pt-2 fa fa-chevron-right  pull-right"
          aria-hidden="true"
          style="font-size: 22px; opacity:0.9;  cursor:pointer;"
          @click="goToAsa('future')"
        ></i
      ></span>
    </header>
    <div v-if="pj.estado && logos" class="resolucion-modal modal-body">
      <div>
        <div class="row">
          <div class="col-10 pr-0">
            <h5>
              <i
                class="ra pr-2"
                :class="logos[this.pjTurnInfo.accion]"
                aria-hidden="true"
                style="font-size: 25px; opacity:0.9;"
              ></i
              >{{ this.pjName }}: {{ this.pjTurnInfo.accion }}
              <span v-if="this.pjTurnInfo.habilidad != ''">
                ({{ this.pjTurnInfo.habilidad }})</span
              >
            </h5>
            <div v-if="this.pjTurnInfo.resultado != ''">
              <div class="card merp-card">
                <p v-html="this.pjTurnInfo.resultado"></p>
                <p v-html="this.pjTurnInfo.observaciones"></p>
              </div>
            </div>
            <div v-else>
              <div class="card merp-card">
                <p>{{ this.pjName }} no hace nada este turno.</p>
              </div>
            </div>
            <div class="mt-3">
              <h5>
                <i
                  class="ra ra-droplet pr-2"
                  :class="receivedAttacks.length !== 0 ? 'glow-red' : 'none'"
                  aria-hidden="true"
                  style="font-size: 25px; opacity:0.9;"
                ></i
                >Ataques recibidos
              </h5>
              <template v-if="receivedAttacks.length !== 0">
                <div class="card merp-card" style="margin-left: 28px">
                  <ul
                    style="padding-left:15px"
                    v-for="(attack, i) in receivedAttacks"
                    :key="i"
                  >
                    <li>{{ attack.resultado }}</li>
                  </ul>
                </div>
              </template>
              <template v-else>
                <div class="card merp-card">Ninguno.</div>
              </template>
            </div>

            <template v-if="!accionesPasadas">
              <div class="row mt-2 pl-4  mt-5">
                <div class="col-3  py-0">
                  <div class="form-group">
                    <label for="precio">Pv actuales</label>
                    <div class="input-group mb-3">
                      <input
                        name="habilidades"
                        id="currentPv"
                        placeholder="description"
                        type="number"
                        aria-label="Recipient's username"
                        aria-describedby="basic-addon2"
                        @change="handleEstado($event, pjName)"
                        :value="
                          pj.currentPv !== undefined
                            ? pj.currentPv
                            : pj.habilidades.currentPv
                        "
                        class="form-control"
                      />
                      <div class="input-group-append">
                        <button class="btn-input" id="popover-button-sync">
                          <i class="fa fa-calculator active"></i>
                        </button>
                      </div>
                    </div>
                  </div>
                  <b-popover
                    :show.sync="show"
                    target="popover-button-sync"
                    title="Calculadora"
                  >
                    <calculator
                      :inputData="['habilidades', 'currentPv']"
                      :aceptPopover="aceptPopover"
                      :inputVal="
                        pj.currentPv !== undefined
                          ? pj.currentPv
                          : pj.habilidades.currentPv
                      "
                    >
                    </calculator>
                  </b-popover>
                </div>
                <div class="col-3 py-0">
                  <div class="form-group py-0 mb-0">
                    <label for="">PV totales</label>
                    <input
                      name="habilidades"
                      disabled
                      id="totalPv"
                      placeholder="description"
                      type="number"
                      @change="handleEstado($event, pjName)"
                      :value="
                        pj.currentPv !== undefined
                          ? pj.totalPv
                          : pj.habilidades.totalPv
                      "
                      class="form-control"
                    />
                  </div>
                </div>
                <div v-if="pj" class="col-3  py-0">
                  <label for="">Aturdido</label>
                  <b-form-checkbox
                    v-model="pj.estado.Aturdido.status"
                    name="check-button"
                    switch
                  >
                  </b-form-checkbox>
                </div>

                <div class="col-3 py-0">
                  <div class="form-group py-0 mb-0">
                    <label for="">N Asaltos</label>
                    <input
                      name="Aturdido"
                      id="duracion"
                      placeholder="description"
                      min="0"
                      type="number"
                      @change="handleEstado($event, pjName)"
                      :value="pj.estado.Aturdido.duracion"
                      class="form-control"
                    />
                  </div>
                </div>
              </div>
              <div class="row pl-4">
                <!-- <div class="col-3  py-2"><p>&nbsp;&nbsp;Puntos de vida por asalto</p></div> -->
                <div class="col-3  py-0">
                  <div class="form-group py-0 mb-0">
                    <label for="">PV x Asa.</label>
                    <input
                      name="Puntos por asalto"
                      id="pv"
                      placeholder="description"
                      type="number"
                      min="0"
                      @change="handleEstado($event, pjName)"
                      :value="pj.estado['Puntos por asalto'].pv"
                      class="form-control"
                    />
                  </div>
                </div>
                <div class="col-3  py-0">
                  <div class="form-group py-0 mb-0">
                    <label for="">N de asaltos</label>
                    <input
                      name="Puntos por asalto"
                      id="duracion"
                      placeholder="description"
                      type="number"
                      @change="handleEstado($event, pjName)"
                      :value="pj.estado['Puntos por asalto'].duracion"
                      class="form-control"
                    />
                  </div>
                </div>
                <div class="col-3  py-0">
                  <div class="form-group py-0 mb-0">
                    <label for="">Actividad</label>
                    <input
                      name="Actividad"
                      id="value"
                      placeholder="description"
                      type="number"
                      @change="handleEstado($event, pjName)"
                      :value="pj.estado.Actividad.value"
                      class="form-control"
                    />
                  </div>
                </div>
                <div class="col-3  py-0">
                  <div class="form-group py-0 mb-0">
                    <label for="">N asaltos</label>
                    <input
                      name="Actividad"
                      id="duracion"
                      placeholder="description"
                      type="number"
                      @change="handleEstado($event, pjName)"
                      :value="pj.estado.Actividad.duracion"
                      class="form-control"
                    />
                  </div>
                </div>
              </div>
              <template v-if="isPj(pjName)">
                <div class="row pl-4 mt-2">
                  <!-- <div class="col-3  py-2"><p>&nbsp;&nbsp;Bon/Pen a la actividad</p></div> -->
                  <div class="col-3  py-0">
                    <div class="form-group py-0 mb-0">
                      <label for="">Hambre</label>
                      <input
                        name="Actividad"
                        id="hambre"
                        placeholder="description"
                        type="number"
                        @change="handleEstado($event, pjName)"
                        :value="pj.estado.Actividad.hambre"
                        class="form-control"
                      />
                    </div>
                  </div>
                  <div class="col-3  py-0">
                    <div class="form-group py-0 mb-0">
                      <label for="">Sed</label>
                      <input
                        name="Actividad"
                        id="sed"
                        placeholder="description"
                        type="number"
                        @change="handleEstado($event, pjName)"
                        :value="pj.estado.Actividad.sed"
                        class="form-control"
                      />
                    </div>
                  </div>
                  <!-- <div class="col-3  py-2"><p>&nbsp;&nbsp;Bon/Pen a la actividad</p></div> -->
                  <div class="col-3  py-0">
                    <div class="form-group py-0 mb-0">
                      <label for="">Cansancio</label>
                      <input
                        name="Actividad"
                        id="cansancio"
                        placeholder="description"
                        type="number"
                        @change="handleEstado($event, pjName)"
                        :value="pj.estado.Actividad.cansancio"
                        class="form-control"
                      />
                    </div>
                  </div>
                  <div class="col-3  py-0">
                    <div class="form-group py-0 mb-0">
                      <label for="">TOTAL</label>
                      <input
                        name="Actividad"
                        id="total"
                        disabled
                        placeholder="description"
                        type="number"
                        @change="handleEstado($event, pjName)"
                        :value="pj.estado.Actividad.total"
                        class="form-control"
                      />
                    </div>
                  </div>
                </div>
              </template>
            </template>
            <!-- <div v-if="pj && !isPj(this.pjName)" class="col-12 mb-4 py-0">
            <label v-if="pj.estado.Visible.status"
              >Visible para los jugadores</label
            >
            <label v-else>Invisible para los jugadores</label>
            <b-form-checkbox
              v-model="pj.estado.Visible.status"
              name="check-button"
              switch
            >
            </b-form-checkbox>
          </div> -->
          </div>
          <div v-if="logs" class="pr-0 mt-2 pl-5 col-2 text-center">
            <i
              @click="imageIndex = imageIndex - 1"
              :class="imageIndex === 0 ? 'inactive' : 'active'"
              class="fa fa-chevron-up pr-2 mb-2"
              aria-hidden="true"
              style="font-size: 25px; opacity:0.9;"
            ></i>
            <template v-for="(img, i) in logs">
              <div
                :key="i"
                class="row"
                v-if="i < imageIndex + 5 && i >= imageIndex"
              >
                <div @click="selectPlayer(img.player)" class="col-12 py-2">
                  <img
                    :class="img.player === pjName ? 'active' : 'inactive'"
                    :src="img.min"
                    height="70"
                    alt=""
                  />
                </div>
              </div>
            </template>
            <i
              @click="imageIndex = imageIndex + 1"
              :class="imageIndex === logs.length - 5 ? 'inactive' : 'active'"
              class="fa fa-chevron-down pr-2 text-center mt-2"
              aria-hidden="true"
              style="font-size: 25px; opacity:0.9;"
            ></i>
          </div>
        </div>
        <div class="row">
          <div class="col-10 mt-4 pr-0 text-right">
            <button @click="handleModal('hide')" class="btn btn-merp-alert">
              Cerrar sin guardar
            </button>
            <button @click="finDePartida('end')" class="ml-1 mr-0 btn btn-merp">
              Fin Asalto
            </button>
            <button @click="finDePartida('new')" class="ml-1 mr-0 btn btn-merp">
              Nuevo Asalto
            </button>
          </div>
        </div>

        <!-- <b-button @click="aceptChanges(pjName)" variant="primary"
        >Aceptar cambios</b-button
      >
      <b-button @click="aceptChanges(pjName)" variant="primary"
        >Reiniciar cambios</b-button
      > -->
      </div>
    </div>
  </div>
</template>

<script>
import Calculator from "~/components/calculator.vue";
import Logos from "~/store/accionesLogos.json";
import * as firebase from "firebase/app";
import "firebase/storage";
import "firebase/database";

export default {
  data() {
    return {
      imageIndex: 0,
      logs: "",
      asaIndex: -1,
      accionesPasadas: false,
      logos: Logos,
      jugadores: ["Soma", "Biriuk", "Lolindir", "Baader", "Icaro"],
      pjName: "",
      pj: "",
      pjTurnInfo: "",
      receivedAttacks: "",
      oldState: "",
      show: false,
      lastPj: false
    };
  },
  props: [
    "propsPjName",
    "pnjs",
    "isPj",
    "handleModal",
    "modalStatus",
    "sortedLogs",
    "finPartida",
    "totalLogs",
    "getDate",
    "currentPartida"
  ],
  methods: {
    goToAsa(param) {
      if (param === "back") {
        //Si vamos a un asalto pasado
        this.asaIndex = this.asaIndex + 1;
        this.accionesPasadas = true;
        this.logs = this.sortLogs(this.logs);
        this.updatePj(this.pjName, this.totalLogs[this.asaIndex].log);
      }
      if (param === "future") {
        //Si adelantamos a un asalto mas reciente
        if (this.asaIndex > 0) {
          this.asaIndex = this.asaIndex - 1;
          this.logs = this.sortLogs(this.logs);
          this.updatePj(this.pjName, this.totalLogs[this.asaIndex].log);
        }
        //Si llegamos al asalto actual
        if (this.asaIndex === 0) {
          this.accionesPasadas = false;
          this.asaIndex = -1;
          this.logs = this.sortedLogs;
          this.updatePj(this.pjName, this.logs);
        }
      }
    },
    aceptPopover(val1, val2, newValue) {
      let e = {};
      e.target = {};
      e.target.name = val1;
      e.target.id = val2;
      e.target.value = newValue;
      console.log(e);
      this.handleEstado(e, this.pjName);
      this.$root.$emit("bv::hide::popover", "popover-button-sync");
    },
    sortLogs(logs) {
      let orderedLogs = logs.sort((a, b) => a.accion.localeCompare(b.accion));
      return orderedLogs;
    },
    aceptChanges(pjName, pj) {
      debugger;
      console.log("se repite?");
      pj.estado.Actividad.total =
        pj.estado.Actividad.cansancio +
        pj.estado.Actividad.value +
        pj.estado.Actividad.sed +
        pj.estado.Actividad.hambre;
      if (this.isPj(pjName)) {
        firebase
          .database()
          .ref(`pjs/${pjName}`)
          .set(pj);
      } else {
        firebase
          .database()
          .ref(`/Aventuras/${this.$store.getters.getAventura}/Pnjs/${pjName}`)
          .set(pj);
      }
    },
    finDePartida(param) {
      this.aceptChanges(this.pjName, this.pj);
      this.handleModal("hide");
      param === "new" ? this.finPartida("new") : this.finPartida("end");
    },
    handleEstado(e, pjName) {
      //Si es PJ y tocamos los PV
      if (
        (e.target.name === "habilidades" && this.isPj(pjName)) ||
        this.pj.criatura
      ) {
        console.log("criatura");
        this.pj[e.target.id] = parseInt(e.target.value);
        console.log(e.target.id, this.pj[e.target.id]);
      }
      if (
        e.target.name === "habilidades" &&
        !this.isPj(pjName) &&
        !this.pj.criatura
      ) {
        this.pj.habilidades[e.target.id] = parseInt(e.target.value);
        //Si es PJ o PNJ y no tocamos los pvs
      }
      if (e.target.name != "habilidades") {
        this.pj.estado[e.target.name][e.target.id] = parseInt(e.target.value);
      }
    },
    selectPlayer(name) {
      if (name === this.logs[this.logs.length - 1].player) {
        this.lastPj = true;
      } else {
        this.lastPj = false;
      }
      //Primero hacemos los cambios del PJ anterior
      this.aceptChanges(this.pjName, this.pj);
      //Ahora cambiamos la data
      this.logs = this.sortLogs(this.logs);
      this.updatePj(name, this.logs);
    },
    updatePj(pj, logs) {
      let ref = firebase.database().ref(`/`);
      ref.on("value", snapshot => {
        const game = snapshot.val();
        if (this.isPj(pj)) {
          this.pj = game.pjs[pj];
        } else {
          this.pj = game.Aventuras[this.$store.getters.getAventura].Pnjs[pj];
        }
      });
      this.logs = logs;
      this.pjName = pj;
      this.pjTurnInfo = logs.filter(r => r.player === pj)[0];
      this.receivedAttacks = logs.filter(r => r.target === pj);
    }
  },
  created() {
    console.log("sortedLogs", this.sortedLogs);
    this.logs = this.sortedLogs;
    //si es pj
    this.updatePj(this.sortedLogs[0].player, this.sortedLogs);
    this.modalStatus("open");
  },
  beforeDestroy() {
    this.modalStatus("closed");
  }
};
</script>

<style>
img.inactive {
  cursor: pointer;
  filter: grayscale(90%) !important;
  opacity: 0.6;
}
i.inactive {
  cursor: pointer;
  color: rgba(244, 244, 244, 0.2);
  pointer-events: none;
}
i.active {
  cursor: pointer;
}
.card.merp-card {
  background-color: rgba(255, 255, 255, 0.1) !important;
  padding: 10px;
  margin-left: 28px;
}
</style>
