<template>
  <div class="row">
    <div class="container">
      <div class="col-12">
        <div class="card merp-card mt-4 py-5">
          <div class="row">
            <div class="col-10 offset-1">
              <pj-race-prof
                v-if="step === 0"
                :nextStep="nextStep"
                :selectedProf="selectedProf"
                :selectedRace="selectedRace"
                :selectCategory="selectCategory"
              >
              </pj-race-prof>
              <pj-characs
                v-if="step === 1"
                :getCharsInfo="getCharsInfo"
                :selectedProf="selectedProf"
                :selectedRace="selectedRace"
              >
              </pj-characs>
              <pj-personal-data
                v-if="step === 2"
                :nextStep="nextStep"
                :selectedProf="selectedProf"
                :selectedRace="selectedRace"
                :propsPj="pj"
              >
              </pj-personal-data>
            </div>
          </div>
        </div>
      </div>
    </div>
    <b-modal :title="Modal" size="xl" id="selectModal" hide-footer hide-header>
      <carousel
        :cat="category"
        :data="category === 'raza' ? razas : profesiones"
        :selectData="selectData"
      ></carousel>
    </b-modal>
  </div>
</template>

<script>
import * as firebase from "firebase/app";
import "firebase/storage";
import "firebase/database";
import Carousel from "~/components/carousel.vue";
import PjRaceProf from "~/components/pjRaceProf.vue";
import PjCharacs from "~/components/pjCharacs.vue";
import PjPersonalData from "~/components/pjPersonalData.vue";
import Razas from "~/store/razas.json";
import Profesiones from "~/store/profesiones.json";
import ProfBons from "~/store/prof-bons.json";
import GuiaHabilidades from "~/store/guia-habilidades.json";
import HabilidadesSecundarias from "~/store/habilidadesSecundarias.json";

export default {
  layout: "editPj",
  data() {
    return {
      caracTotals: {},
      caracteristicas: {},
      step: 0,
      pj: {
        caracs: false,
        habilidades: false,
        raza: false,
        profesion: false,
        url: false,
        min: false,
        nombre: false,
        nivel: 1
      },
      category: false,
      razas: Razas,
      profesiones: Profesiones,
      guiaHab: GuiaHabilidades,
      profBons: ProfBons,
      habSecs: HabilidadesSecundarias,
      selectedRace: false,
      selectedProf: false
    };
  },
  components: {
    PjRaceProf,
    PjCharacs,
    PjPersonalData,
    Carousel
  },
  methods: {
    nextStep(pj) {
      this.step = this.step + 1;
    },
    getCharsInfo(chars) {
      this.caracteristicas = chars;
      let charsTotals = {};
      chars.forEach(el => {
        charsTotals[el.name] = el.total;
      });
      console.log(charsTotals);
      this.getPjInfo(charsTotals);
    },
    getPjInfo(chars) {
      if (this.selectedRace && this.selectedProf) {
        let result = [];
        let myProfBons = this.profBons.filter(
          item => item.name == this.selectedProf.name
        )[0];
        let guiaHab = this.guiaHab;
        //Obtengo las habilidades desde las caracteristicas de mi raza
        let habilidades = this.selectedRace.habilidades;
        //Por cada una de las habilidades le agrego un template y las bonificaciones de su profesion
        Object.keys(habilidades).forEach(habName => {
          //Template:
          let itemFound =
            guiaHab.filter(item => item.name == habName)[0] || false;
          //Bon de profesion
          let profBon =
            Object.keys(myProfBons).filter(item => item == habName)[0] || false;
          //Saco promedio de las caracteristicas
          let caracTotal = this.getPromedio(
            chars[itemFound.carac1],
            chars[itemFound.carac2]
          );
          let normal;
          if (itemFound.category === "Defensa y resistencia") {
            normal = 0;
          } else {
            habilidades[habName] === 0
              ? (normal = -25)
              : (normal = habilidades[habName] * 5);
          }
          //Defino valor especial
          let esp;
          if (itemFound.category === "Defensa y resistencia") {
            esp = habilidades[habName];
          } else {
            esp = itemFound.esp || 0;
          }
          let newObj = {
            carac1: itemFound.carac1 || "",
            carac2: itemFound.carac2 || "",
            caracTotal: caracTotal,
            cat: itemFound.category || "",
            descripcion: "",
            esp: esp,
            final: itemFound.type || "",
            name: habName,
            normal: normal,
            obj: 0,
            prof: myProfBons[profBon] || 0,
            racial: habilidades[habName],
            total: caracTotal + (myProfBons[profBon] || 0) + esp + normal
          };
          result.push(newObj);
        });
        this.pj.habilidades = result;
        this.pj.caracs = this.caracteristicas;
        this.pj.raza = this.selectedRace.name;
        this.pj.profesion = this.selectedProf.name;
        this.addSecondaryHabs(chars);
        console.log(result);
        this.nextStep();
      }
    },
    addSecondaryHabs(chars) {
      let habSecs = this.habSecs;
      let selectedHabs = habSecs.filter(hab =>
        hab.hasOwnProperty(this.selectedProf.name)
      );
      console.log("selectedHabs", selectedHabs);
      let result = [];
      selectedHabs.forEach(hab => {
        let caracTotal = this.getPromedio(chars[hab.carac1], chars[hab.carac2]);
        let normal =
          hab[this.selectedProf.name] === 0
            ? -25
            : hab[this.selectedProf.name] * 5;
        let newObj = {
          carac1: hab.carac1,
          carac2: hab.carac2,
          caracTotal: caracTotal,
          cat: "Habilidades secundarias",
          descripcion: hab.descripcion,
          esp: 0,
          final: hab.final,
          name: hab.name,
          normal: normal,
          obj: 0,
          prof: 0,
          racial: hab[this.selectedProf.name],
          total: normal + caracTotal
        };
        result.push(newObj);
      });
      this.pj.habilidades = [...result, ...this.pj.habilidades];
      console.log("con hab secundarias", this.pj.habilidades);
    },
    getPromedio(valA, valB) {
      let val1 = valA || 0;
      let val2 = valB || 0;
      let promedio = val1 + val2;
      promedio = Math.floor(promedio / 2);
      console.log(val1, val2, promedio);
      return promedio;
    },
    handleModal(mode) {
      if (mode === "show") {
        this.$bvModal.show("selectModal");
      } else {
        this.$bvModal.hide("selectModal");
      }
    },
    selectCategory(param) {
      this.category = param;
      this.$bvModal.show("selectModal");
    },
    selectData(slide, cat) {
      if (cat === "raza") {
        this.selectedRace = this.razas[slide];
        delete this.selectedRace.desc;
        delete this.selectedRace.img;
      } else {
        this.selectedProf = this.profesiones[slide];
        delete this.selectedProf.desc;
        delete this.selectedProf.img;
      }
      this.$bvModal.hide("selectModal");
    }
  }
};
</script>

<style>
.card.merp-card {
  background-image: url("../static/img/stone-texture2.jpg") !important;
  opacity: 0.7;
  padding: 10px;
  height: 90vh;
  overflow: scroll;
}
.modal-content {
  /* background-color: black !important; */
  background-image: url("../static/img/stone-texture2.jpg") !important;
  background-size: 100%;
  background-repeat: repeat;
}
.modal-body {
  padding-top: 0px;
}
</style>
