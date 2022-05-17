<template>
  <div class="row px-3 pj-habilidad rows-tabla">
    <div class="col-4 celda-rows-tabla py-4 pl-4">
      <div class="row">
        <div class="col-10">
          <p>
            <i
              style="font-size:28px"
              :class="'ra-logo ra ' + logos[0][hab.name]"
            ></i>
            &nbsp;&nbsp;{{ hab.name }}
          </p>
        </div>
        <div class="col-2">
          <vc-donut
            v-if="hab.total + (newNormal - hab.normal) > 0"
            :start-angle="0"
            :size="35"
            :total="hab.total > 100 ? hab.total : 100"
            :thickness="40"
            background="#0a0a0a"
            foreground="#18171c"
            :sections="[
              {
                value: hab.total < 0 ? 0 : hab.total,
                color: '#d4af37'
              },
              { value: newNormal - hab.normal, color: 'green' }
            ]"
          ></vc-donut>
        </div>
      </div>
    </div>
    <div class="col-1 celda-rows-tabla py-2">
      <div class="row">
        <div class="col-6 pr-0 py-3">
          <span>
            {{ newNormal }}
          </span>
        </div>
        <div class="col-6 px-0 pt-1">
          <button
            v-if="!historial"
            class="btn btn-transparent py-0"
            style="color: #d0d0d0; font-size:12px"
          >
            <i
              @click="changeValue('+')"
              class="fa fa-plus"
              aria-hidden="true"
            ></i>
          </button>
          <br />
          <button
            v-if="!historial"
            class="btn btn-transparent py-0"
            style="color: #d0d0d0; font-size:12px"
          >
            <i
              @click="changeValue('-')"
              class="fa fa-minus"
              aria-hidden="true"
            ></i>
          </button>
        </div>
      </div>
    </div>
    <div class="col-1 celda-rows-tabla py-4">
      <span
        v-if="hab.carac1 != hab.carac2"
        style="font-size:16px;"
        class="text-right"
        >{{ hab.carac1.toUpperCase() }}/{{ hab.carac2.toUpperCase() }}</span
      >
      <span v-else style="font-size:16px;" class="text-right">{{
        hab.carac1.toUpperCase()
      }}</span>
    </div>
    <div class="col-1 celda-rows-tabla py-4">
      <span>{{ hab.caracTotal }} </span>
    </div>

    <div class="col-1 celda-rows-tabla py-4">
      <p v-if="hab.prof != 0">{{ hab.prof }}</p>
    </div>
    <div class="col-1 celda-rows-tabla py-4">
      <p v-if="hab.obj != 0">{{ hab.obj }}</p>
    </div>
    <div class="col-1 celda-rows-tabla py-4">
      <p v-if="hab.esp != 0">{{ hab.esp }}</p>
    </div>
    <div class="col-2 celda-rows-tabla py-4 total pr-5">
      <strong>{{ hab.total + (newNormal - hab.normal) }}</strong>
      <strong class=" float-right">{{ hab.final }}</strong>
    </div>
  </div>
</template>

<script>
import * as firebase from "firebase/app";
import "firebase/storage";
import "firebase/database";
import "vue-css-donut-chart/dist/vcdonut.css";
import Donut from "vue-css-donut-chart";

export default {
  data() {
    return {
      habIndex: 0,
      hab: false,
      cat: false,
      newNormal: 0,
      puntosUsados: 0
    };
  },
  methods: {
    updateHab(newHabs) {
      firebase
        .database()
        .ref(`pjCreation/pj/habilidades`)
        .set(newHabs);
    },
    changeValue(param) {
      //Si sumo a la habilidad y tengo puntos para usar
      if (param === "+" && this.propPuntos > 0) {
        let puntosNuevos = 1;
        //Si usaste un punto en tu habilidad ya y te quedan 2 o mas puntos y no es mym
        if (this.cat != "Movimiento y Maniobra") {
          if (this.puntosUsados >= 1 && this.propPuntos >= 2) {
            puntosNuevos = 2;
          }
          //Si no tenes con que no hagas nada
          if (this.puntosUsados >= 1 && this.propPuntos < 2) {
            return;
          }
        }
        //Hago update de los puntos
        this.updatePoints(this.cat, this.propPuntos - puntosNuevos);
        this.puntosUsados = this.puntosUsados + puntosNuevos;

        let valor = 0;
        if (this.hab.normal + (this.newNormal - this.hab.normal) === -25) {
          valor = 30;
        } else valor = 5;
        this.newNormal = this.newNormal + valor;
      }
      //Si vuelvo atras en la decision para usar los puntos para otra cosa
      if (param === "-" && this.puntosUsados > 0) {
        let puntosNuevos = 1;
        //Si queres volver atras haber usado 2 puntos para mejorar esta habilidad
        if (this.puntosUsados >= 3 && this.cat != "Movimiento y Maniobra") {
          puntosNuevos = 2;
        }
        this.updatePoints(this.cat, this.propPuntos + puntosNuevos);
        this.puntosUsados = this.puntosUsados - puntosNuevos;
        let valor = 0;
        if (this.hab.normal + (this.newNormal - this.hab.normal) === 5) {
          valor = 30;
        } else valor = 5;
        this.newNormal = this.newNormal - valor;
      }
      // this.hab.total =
      //   this.hab.esp +
      //   this.hab.obj +
      //   this.hab.normal +
      //   this.hab.caracTotal +
      //   this.hab.prof;

      //Write to database
      // let newHabs = this.habilidades;
      // let habFound = this.habilidades.filter(
      //   item => item.name == this.hab.name
      // );
      // let indexHab = this.habilidades.indexOf(habFound[0]);
      // newHabs[indexHab] = this.hab;
      // this.updateHab(newHabs);
    }
  },
  created() {
    this.hab = this.propHab;
    this.cat = this.propCat;
    this.newNormal = this.hab.normal;
  },

  props: [
    "propHab",
    "propCat",
    "logos",
    "habilidades",
    "propPuntos",
    "updatePoints",
    "historial"
  ]
};
</script>

<style lang="css">
.pj-habilidad {
  font-size: 18px;
}
.row-categorias i {
  opacity: 0.8;
}
</style>
