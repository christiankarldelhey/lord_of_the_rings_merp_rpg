<template>
  <div class="row mb-3" v-if="this.pj && this.pjName">
    <div class="mb-0 pr-0 col-5">
      <img
        :src="`${this.pj.min}`"
        class="mr-3"
        alt=""
        style="height:110px; width:110px; cursor: pointer;"
        :id="this.pj.min"
        ref="button"
        @click="openPopover(pj.min)"
      />
      <template
        v-if="this.pj.criatura || this.pj.currentPv == 0 || this.pj.currentPv"
      >
        <b-progress
          :value="this.pj.currentPv"
          :max="this.pj.totalPv"
          class="energia"
          :class="{
            success:
              this.pj.currentPv != 0 &&
              this.pj.currentPv >= (this.pj.totalPv * 2) / 3,
            warning:
              this.pj.currentPv != 0 &&
              this.pj.currentPv >= (this.pj.totalPv * 1) / 3 &&
              this.pj.currentPv < (this.pj.totalPv * 2) / 3,
            danger:
              this.pj.currentPv != 0 &&
              this.pj.currentPv <= (this.pj.totalPv * 1) / 3
          }"
        >
        </b-progress>
      </template>
      <template v-else>
        <b-progress
          :value="this.pj.habilidades.currentPv"
          :max="this.pj.habilidades.totalPv"
          class="energia"
          :class="{
            success:
              this.pj.habilidades.currentPv != 0 &&
              this.pj.habilidades.currentPv >=
                (this.pj.habilidades.totalPv * 2) / 3,
            warning:
              this.pj.habilidades.currentPv != 0 &&
              this.pj.habilidades.currentPv >=
                (this.pj.habilidades.totalPv * 1) / 3 &&
              this.pj.habilidades.currentPv <
                (this.pj.habilidades.totalPv * 2) / 3,
            danger:
              this.pj.habilidades.currentPv != 0 &&
              this.pj.habilidades.currentPv <=
                (this.pj.habilidades.totalPv * 1) / 3
          }"
        >
        </b-progress>
      </template>

      <!-- POPOVER -->
      <b-popover :target="this.pj.min">
        <template #title>
          <b-button
            @click="closePopover(pj.min, pjName)"
            class="close"
            aria-label="Close"
          >
            <span class="d-inline-block" aria-hidden="true">&times;</span>
          </b-button>
          {{ pjName }}
        </template>

        <div>
          <div class="row mt-2 mb-4">
            <!-- <div class="col-6  py-2"><p>&nbsp;&nbsp;Puntos de vida por asalto</p></div> -->
            <div v-if="tempInfo && !isPj(this.pjName)" class="col-6 mb-4 py-0">
              <label v-if="tempInfo.estado.Visible.status">Visible</label>
              <label v-else>Invisible</label>
              <b-form-checkbox
                v-model="tempInfo.estado.Visible.status"
                name="check-button"
                switch
              >
              </b-form-checkbox>
            </div>
            <div v-if="tempInfo && !isPj(this.pjName)" class="col-6 mb-4 py-0">
              <label v-if="tempInfo.estado.inactivo">Inactivo</label>
              <label v-else>Activo</label>
              <b-form-checkbox
                v-model="tempInfo.estado.inactivo"
                name="check-button"
                switch
              >
              </b-form-checkbox>
            </div>
            <div class="col-6  py-0">
              <div class="form-group py-0 mb-0">
                <label for="">PV actuales</label>
                <input
                  name="habilidades"
                  id="currentPv"
                  placeholder="description"
                  type="number"
                  @change="handleEstado($event, pjName)"
                  :value="
                    this.pj.currentPv != undefined
                      ? this.pj.currentPv
                      : this.pj.habilidades.currentPv
                  "
                  class="form-control"
                />
              </div>
            </div>
            <div class="col-6  py-0">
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
                    this.pj.currentPv != undefined
                      ? this.pj.totalPv
                      : this.pj.habilidades.totalPv
                  "
                  class="form-control"
                />
              </div>
            </div>
          </div>
          <div class="row mt-2">
            <div v-if="tempInfo" class="col-6  py-0">
              <label for="">Aturdido</label>
              <b-form-checkbox
                v-model="tempInfo.estado.Aturdido.status"
                name="check-button"
                switch
              >
              </b-form-checkbox>
            </div>

            <div class="col-6 py-0">
              <div class="form-group py-0 mb-0">
                <label for="">N Asaltos</label>
                <input
                  name="Aturdido"
                  id="duracion"
                  placeholder="description"
                  min="0"
                  type="number"
                  @change="handleEstado($event, pjName)"
                  :value="this.pj.estado.Aturdido.duracion"
                  class="form-control"
                />
              </div>
            </div>
          </div>
          <div class="row mt-2 mb-4">
            <!-- <div class="col-6  py-2"><p>&nbsp;&nbsp;Puntos de vida por asalto</p></div> -->
            <div class="col-6  py-0">
              <div class="form-group py-0 mb-0">
                <label for="">PV x Asa.</label>
                <input
                  name="Puntos por asalto"
                  id="pv"
                  min="0"
                  placeholder="description"
                  type="number"
                  @change="handleEstado($event, pjName)"
                  :value="this.pj.estado['Puntos por asalto'].pv"
                  class="form-control"
                />
              </div>
            </div>
            <div class="col-6  py-0">
              <div class="form-group py-0 mb-0">
                <label for="">N de asaltos</label>
                <input
                  name="Puntos por asalto"
                  id="duracion"
                  placeholder="description"
                  type="number"
                  @change="handleEstado($event, pjName)"
                  :value="this.pj.estado['Puntos por asalto'].duracion"
                  class="form-control"
                />
              </div>
            </div>
          </div>
          <div class="row  mt-2">
            <!-- <div class="col-6  py-2"><p>&nbsp;&nbsp;Bon/Pen a la actividad</p></div> -->
            <div class="col-6  py-0">
              <div class="form-group py-0 mb-0">
                <label for="">Actividad</label>
                <input
                  name="Actividad"
                  id="value"
                  placeholder="description"
                  type="number"
                  @change="handleEstado($event, pjName)"
                  :value="this.pj.estado.Actividad.value"
                  class="form-control"
                />
              </div>
            </div>
            <div class="col-6  py-0">
              <div class="form-group py-0 mb-0">
                <label for="">N asaltos</label>
                <input
                  name="Actividad"
                  id="duracion"
                  placeholder="description"
                  type="number"
                  @change="handleEstado($event, pjName)"
                  :value="this.pj.estado.Actividad.duracion"
                  class="form-control"
                />
              </div>
            </div>
          </div>
          <template v-if="isPj(pjName)">
            <div class="row  mt-2">
              <!-- <div class="col-6  py-2"><p>&nbsp;&nbsp;Bon/Pen a la actividad</p></div> -->
              <div class="col-6  py-0">
                <div class="form-group py-0 mb-0">
                  <label for="">Hambre</label>
                  <input
                    name="Actividad"
                    id="hambre"
                    placeholder="description"
                    type="number"
                    @change="handleEstado($event, pjName)"
                    :value="this.pj.estado.Actividad.hambre"
                    class="form-control"
                  />
                </div>
              </div>
              <div class="col-6  py-0">
                <div class="form-group py-0 mb-0">
                  <label for="">Sed</label>
                  <input
                    name="Actividad"
                    id="sed"
                    placeholder="description"
                    type="number"
                    @change="handleEstado($event, pjName)"
                    :value="this.pj.estado.Actividad.sed"
                    class="form-control"
                  />
                </div>
              </div>
            </div>
            <div class="row mb-4 mt-2">
              <!-- <div class="col-6  py-2"><p>&nbsp;&nbsp;Bon/Pen a la actividad</p></div> -->
              <div class="col-6  py-0">
                <div class="form-group py-0 mb-0">
                  <label for="">Cansancio</label>
                  <input
                    name="Actividad"
                    id="cansancio"
                    placeholder="description"
                    type="number"
                    @change="handleEstado($event, pjName)"
                    :value="this.pj.estado.Actividad.cansancio"
                    class="form-control"
                  />
                </div>
              </div>
              <div class="col-6  py-0">
                <div class="form-group py-0 mb-0">
                  <label for="">TOTAL</label>
                  <input
                    name="Actividad"
                    id="total"
                    disabled
                    placeholder="description"
                    type="number"
                    @change="handleEstado($event, pjName)"
                    :value="this.pj.estado.Actividad.total"
                    class="form-control"
                  />
                </div>
              </div>
            </div>
          </template>

          <b-button
            @click="closePopover(pj.min, pjName)"
            size="sm"
            variant="danger"
            >Cancel</b-button
          >
          <b-button
            @click="aceptPopover(pj.min, pjName)"
            size="sm"
            variant="primary"
            >Ok</b-button
          >
        </div>
      </b-popover>
      <!--FIN POPOVER -->
    </div>
    <div class="col-7 px-0">
      <div class="pb-1 pl-2 pt-1">
        <span
          class="ml-1"
          style="font-weight: 500; font-size:18px; margin-bottom: 5px;"
        >
          {{ this.pjName }}
          <span class="aventura-text" v-if="!this.isPj(pjName)"
            ><span v-if="!this.pj.criatura"
              >({{ this.pj.oficio }}, {{ this.pj.raza }})</span
            >
            <br />
            <span v-if="!this.pj.criatura" class="ml-1"
              >{{ this.pj.profesion }}, nivel {{ this.pj.nivel }}</span
            >
            <span v-if="this.pj.criatura" class="ml-1"
              >{{ this.pj.type }}, nivel {{ this.pj.nivel }}</span
            >
          </span>
        </span>
      </div>

      <span
        class="aventura-text cuadricula"
        style="line-height: 1.2; font-size: 0.74rem; padding-top:5px;"
      >
        <span
          v-if="this.pj.estado.Aturdido.status"
          style="font-weight: 600; font-style: normal; line-height: 1.2;  padding-right:6px;"
        >
          <i
            class="ra ra-player-teleport glow-red"
            id="aturdido"
            aria-hidden="true"
            style="font-size: 20px; opacity:0.9;"
          ></i>
          <span v-if="this.pj.estado.Aturdido.duracion != 0" class="badge"
            >x{{ this.pj.estado.Aturdido.duracion }}</span
          >
          <!-- <span>
            {{
              this.pj.estado.Aturdido.duracion != 0
                ? " x " + this.pj.estado.Aturdido.duracion
                : ""
            }}
          </span> -->
        </span>

        <span
          style="font-weight: 600; font-style: normal; line-height: 1.2;  padding-right:6px; position:relative"
        >
          <i
            v-if="this.pj.estado['Puntos por asalto'].pv != 0"
            class="ra ra-droplet glow-red"
            id="actividad"
            aria-hidden="true"
            style="font-size: 20px; opacity:0.9;"
          ></i>
          <span v-if="this.pj.estado['Puntos por asalto'].pv != 0" class="badge"
            >{{ this.pj.estado["Puntos por asalto"].pv
            }}<span v-if="this.pj.estado['Puntos por asalto'].duracion != 0"
              >x{{ this.pj.estado["Puntos por asalto"].duracion }}
            </span>
          </span>
        </span>

        <span
          style="font-weight: 600; font-style: normal; line-height: 1.2;  padding-right:6px; position:relative"
        >
          <i
            v-if="this.pj.estado.Actividad.value != 0"
            class="ra ra-player-pain glow-red"
            id="actividad"
            aria-hidden="true"
            style=" font-size: 20px; opacity:0.9;"
          ></i>
          <span v-if="this.pj.estado.Actividad.value != 0" class="badge"
            >{{ this.pj.estado.Actividad.value
            }}<span v-if="this.pj.estado.Actividad.duracion != 0"
              >x{{ this.pj.estado.Actividad.duracion }}
            </span>
          </span>
        </span>

        <span
          style="font-weight: 600; font-style: normal; line-height: 1.2;  padding-right:6px; position:relative"
        >
          <i
            v-if="this.pj.estado.Actividad.cansancio != 0"
            class="fa fa-moon-o glow-red"
            id="actividad"
            aria-hidden="true"
            style=" font-size: 20px; opacity:0.9;"
          ></i>
          <span v-if="this.pj.estado.Actividad.cansancio != 0" class="badge"
            >{{ this.pj.estado.Actividad.cansancio }}
          </span>
        </span>

        <span
          style="font-weight: 600; font-style: normal; line-height: 1.2;  padding-right:6px; position:relative"
        >
          <i
            v-if="this.pj.estado.Actividad.hambre != 0"
            class="ra ra-apple glow-red"
            id="actividad"
            aria-hidden="true"
            style=" font-size: 20px; opacity:0.9;"
          ></i>
          <span v-if="this.pj.estado.Actividad.hambre != 0" class="badge"
            >{{ this.pj.estado.Actividad.hambre }}
          </span>
        </span>
        <span
          style="font-weight: 600; font-style: normal; line-height: 1.2;  padding-right:6px; position:relative"
        >
          <i
            v-if="this.pj.estado.Actividad.sed != 0"
            class="ra ra-heart-bottle glow-red"
            id="actividad"
            aria-hidden="true"
            style=" font-size: 20px; opacity:0.9;"
          ></i>
          <span
            v-if="this.pj.estado.Actividad.sed != 0"
            class="badge"
            style="margin-left: -8px; z-index:10;"
            >{{ this.pj.estado.Actividad.sed }}
          </span>
        </span>
      </span>
      <div class="row">
        <button
          type="button"
          @click="openPopover(pj.min)"
          class="btn btn-merp mt-3"
        >
          Editar estado
        </button>
        <button
          v-if="!isPj(pjName)"
          type="button"
          @click="editPnj(pjName)"
          class="btn btn-merp mt-3"
        >
          Edición Pnj
        </button>
      </div>
    </div>
  </div>
</template>

<script>
import * as firebase from "firebase/app";

export default {
  data() {
    return {
      tempInfo: "",
      jugadores: ["Soma", "Biriuk", "Lolindir", "Baader", "Icaro"]
    };
  },
  props: ["pj", "pjName", "editPnj"],
  methods: {
    isPj(pj) {
      return this.jugadores.some(j => j === pj);
    },
    openPopover(popoverId) {
      // console.log("openPopover");
      let temp = this.pj;
      this.tempInfo = JSON.parse(JSON.stringify(temp));
      this.$root.$emit("bv::show::popover", popoverId);
    },
    closePopover(popoverId, pjName) {
      // console.log("cierro sin guardar");
      this.$root.$emit("bv::hide::popover", popoverId);
    },
    aceptPopover(popoverId, pjName) {
      // console.log("guardo los cambios");
      if (this.isPj(pjName)) {
        firebase
          .database()
          .ref(`pjs/${pjName}`)
          .set(this.tempInfo);
        this.getTotalEstado(pjName);
      } else {
        firebase
          .database()
          .ref(`/Aventuras/${this.$store.getters.getAventura}/Pnjs/${pjName}`)
          .set(this.tempInfo);
        this.getTotalEstado(pjName);
      }
      this.tempInfo = "";
      this.$root.$emit("bv::hide::popover", popoverId);
    },
    getTotalEstado(pj) {
      // console.log("getTotalEstado");
      let newTotal =
        parseInt(this.tempInfo.estado.Actividad.cansancio) +
        parseInt(this.tempInfo.estado.Actividad.value) +
        parseInt(this.tempInfo.estado.Actividad.sed) +
        parseInt(this.tempInfo.estado.Actividad.hambre);
      // console.log(pj, newTotal);
      if (this.isPj(pj)) {
        firebase
          .database()
          .ref(`pjs/${pj}/estado/Actividad/total`)
          .set(newTotal);
      } else {
        firebase
          .database()
          .ref(
            `/Aventuras/${this.$store.getters.getAventura}/Pnjs/${pj}/estado/Actividad/total`
          )
          .set(newTotal);
      }
    },
    handleEstado(e, pjName) {
      // debugger;
      //Si es PJ y tocamos los PV
      if (
        (e.target.name === "habilidades" && this.isPj(pjName)) ||
        this.pj.criatura
      ) {
        // console.log("criatura");
        this.tempInfo[e.target.id] = parseInt(e.target.value);
      }
      if (
        e.target.name === "habilidades" &&
        !this.isPj(pjName) &&
        !this.pj.criatura
      ) {
        this.tempInfo.habilidades[e.target.id] = parseInt(e.target.value);

        //Si es PJ o PNJ y no tocamos los pvs
      }
      if (e.target.name != "habilidades") {
        this.tempInfo.estado[e.target.name][e.target.id] = parseInt(
          e.target.value
        );
      }
    }
  }
};
</script>

<style scoped>
/* input[type=number]::-webkit-inner-spin-button, 
input[type=number]::-webkit-outer-spin-button { 
    -webkit-appearance: none;
    -moz-appearance: none;
    appearance: none;
    margin: 0; 
} */
.btn-merp {
  padding: 5px;
  margin-left: 10px;
}
.popover {
  position: fixed !important;
  top: 0px !important;
  left: 340px !important;
}
.popover .arrow {
  display: none !important;
}
.btn-input {
  background-color: rgba(255, 255, 255, 0.2) !important;
  border: 1px solid rgba(0, 0, 0, 0.5) !important;
  color: #d0d0d0 !important;
}
.btn-input:focus {
  outline: 0px dotted;
  outline: 0px auto -webkit-focus-ring-color;
}
.btn-merp {
  background-color: rgba(255, 255, 255, 0.1) !important;
  /* border: 1px solid rgba(0,0,0, 0.5)!important; */
  border: 1.5px solid rgba(255, 255, 255, 0.1) !important;
  color: #d0d0d0 !important;
  margin-right: 7px;
}
.energia {
  margin-left: 15px;
  margin-top: 15px;
  width: 70px;
  height: 8px;
  opacity: 0.8;
}
.cuadricula {
  padding: 5px;
}
.badge {
  background-color: #d0d0d0;
  color: black;
  margin-left: -10px;
  margin-top: 10px;
  z-index: 10;
  opacity: 1;
}
</style>
