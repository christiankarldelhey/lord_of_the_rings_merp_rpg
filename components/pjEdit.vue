<template>
  <div>
    <div
      v-if="habilidades"
      class="hoja-pj-2 pt-5 pb-5"
      id="hoja-pj"
      ref="hojaPj"
    >
      <div class="container">
        <h2 v-if="historial" class="pb-2">Puntos de Historial</h2>
        <p style="font-size:20px;">
          Aquí podes ver tu hoja de personaje, para definir tus puntos de
          historial hace click en el boton. Siempre que necesites podes cerrar
          el menu de puntos de historial para revisar tu hoja de personaje y
          volverlo a abrir luego.
        </p>

        <button @click="openHistorial" class="mt-2 mb-4 btn btn-merp">
          Opciones de Historial
        </button>

        <div class="row mx-0 hoja-pj-inside-2">
          <div class="col-12 px-0 columna-todos">
            <div class="row">
              <div class="col-4">
                <img :src="pj.url" class="mt-0" alt="" width="100%" />
              </div>
              <div class="col-4 pt-4">
                <div class="row">
                  <div class="col-3 celda-rows-tabla py-2">
                    <p>Nombre</p>
                  </div>
                  <div class="col-2 celda-rows-tabla py-2">
                    <p>Val.</p>
                  </div>
                  <div class="col-2 celda-rows-tabla py-2">
                    <p>Bon.</p>
                  </div>
                  <div class="col-2 celda-rows-tabla py-2">
                    <p>Raza</p>
                  </div>
                  <div class="col-3 celda-rows-tabla py-2">
                    <p>Total</p>
                  </div>
                </div>
                <div
                  class="row rows-tabla"
                  v-for="(hab, i) in pj.caracs"
                  :key="i"
                >
                  <div class="col-3 celda-rows-tabla py-2">
                    <p>{{ hab.name.toUpperCase() }}</p>
                  </div>
                  <div class="col-2 celda-rows-tabla py-2">
                    <p>{{ hab.descripcion }}</p>
                  </div>
                  <div class="col-2 celda-rows-tabla py-2">
                    <p>{{ hab.normal }}</p>
                  </div>
                  <div class="col-2 celda-rows-tabla py-2">
                    <p>{{ hab.racial }}</p>
                  </div>
                  <div class="col-3 celda-rows-tabla py-2">
                    <p>+ {{ hab.total }}</p>
                  </div>
                </div>
              </div>
              <div class="col-4 pt-0">
                <div class="row">
                  <div class="col-5 mt-4">
                    <h5>Nombre:</h5>
                    <h5>Raza:</h5>
                    <h5>Profesion:</h5>
                  </div>
                  <div class="col-7 mt-4">
                    <h5>{{ pj.nombre }}</h5>
                    <h5>{{ pj.raza }}</h5>
                    <h5>{{ pj.profesion }}</h5>
                  </div>
                </div>
                <img
                  :src="min"
                  class="mt-5 ml-5"
                  style="filter: brightness(70%) grayscale(90%); opacity:0.3;"
                  height="160"
                  alt=""
                />
              </div>
            </div>
          </div>
          <div class="accordion row">
            <div v-for="(cat, i) in Object.keys(cats)" :key="i" class="col-12">
              <div
                style="border: 1px solid rgba(248, 248, 248, 0.1); font-size:16px;"
                class="celda-categoria py-3 pl-3"
                :class="selectedCat === cat ? 'active' : 'inactive'"
                :name="cat"
                @click="handleCollapse(cat, 'accordion-' + i)"
              >
                <div class="row">
                  <div class="col-4 pr-0">
                    <i
                      @click="handleCategory($event, 'currentHability')"
                      :id="cat"
                      :class="'ra active ra-2x ' + logos[0][cat]"
                    ></i>
                    <span style="font-size:18px" class="text ml-2">{{
                      cat
                    }}</span>

                    <button
                      v-if="pj.profStats[cat] && !historial"
                      @click="changeCatPoints(cat)"
                      style="color:white"
                      class="btn btn-transparent pl-0 pull-right"
                    >
                      {{ pj.profStats[cat] }}
                      <i
                        style="opacity:0.6"
                        class="fa fa-exchange"
                        aria-hidden="true"
                      ></i>
                    </button>
                    <!-- <span style="font-size:20px" class="pull-right">
                      <b-nav-item-dropdown
                        dropdown
                        class="btn btn-transparent pl-0"
                        text=""
                        top
                      >
                        <template v-for="(cat, i) in Object.keys(cats)">
                          <b-dropdown-item
                            :key="i"
                            href="#"
                            v-if="cats[cat] <= pj.profStats[cat]"
                            >{{ cat }}</b-dropdown-item
                          >
                        </template>
                      </b-nav-item-dropdown>
                    </span> -->
                  </div>
                  <div class="col-8"></div>
                </div>
              </div>
              <b-collapse :id="'accordion-' + i">
                <div class="row">
                  <div class="col-4"></div>
                  <div class="col-1">
                    <span>Grado</span>
                  </div>
                  <div class="col-2">
                    <span>Caracteristicas</span>
                  </div>
                  <div class="col-1">
                    <span>Profesión</span>
                  </div>
                  <div class="col-1">
                    <span>Objeto</span>
                  </div>
                  <div class="col-1">
                    <span>Especial</span>
                  </div>
                  <div class="col-2">
                    <span>Final</span>
                  </div>
                </div>
                <template v-for="(hab, i) in filterByCat(cat)">
                  <pj-habilidad
                    :historial="historial"
                    v-if="logos && hab && cat"
                    :habilidades="habilidades"
                    :logos="logos"
                    :key="i"
                    :propHab="hab"
                    :propCat="cat"
                    :propPuntos="pj.profStats[cat]"
                    :updatePoints="updatePoints"
                  >
                  </pj-habilidad>
                </template>
              </b-collapse>
            </div>
          </div>
          <template
            v-if="
              habilidades &&
                this.magia &&
                currentHability === 'Listas de hechizos'
            "
          >
            <div>
              <!-- PPIO -->
              <div v-for="(hab, key, i) in magia" :key="i">
                <div class="row">
                  <div class="col-12 py-2 mt-3">
                    <span style="font-weight:600; font-size:18px">
                      {{ key }} ({{ hab[0].lista }})
                    </span>
                  </div>
                </div>

                <div v-for="(hechizo, i2) in magia[key]" :key="i2" class="row">
                  <template v-if="hechizo.nivel <= getPjLevel()">
                    <div class="col-3 celda-rows-tabla  py-2">
                      <b-form-checkbox
                        :id="hechizo.title"
                        v-model="magia[key][i2].aprendido"
                        @change="learnMagic(key, i2, magia[key][i2].aprendido)"
                        :name="hechizo.title"
                        :value="true"
                        :unchecked-value="false"
                      >
                        <p>
                          <b>{{ hechizo.nivel }}. </b>{{ hechizo.title }} ({{
                            hechizo.tipo
                          }})
                        </p>
                      </b-form-checkbox>
                    </div>

                    <div class="col-9 celda-rows-tabla  py-2">
                      <p>{{ hechizo.desc }}</p>
                    </div>
                  </template>
                </div>
              </div>

              <!-- FIN -->
            </div>
          </template>
        </div>
      </div>
    </div>
    <b-modal @hide="hideSelectModal" size="xl" id="selectModal" hide-footer>
      <historial :habilidades="habilidades" :logos="logos" opcion="capEsp">
      </historial>
    </b-modal>
    <b-modal
      v-if="modalCat && pj.profStats[modalCat]"
      :title="
        'Intercambiar puntos de ' +
          modalCat +
          ' (' +
          pj.profStats[modalCat] +
          ')'
      "
      id="optionModal"
      @hidden="onHidden"
      hide-footer
      size="lg"
    >
      <div class="container">
        <div class="row">
          <div class="col-12 px-0">
            <template v-for="(cat, i) in Object.keys(cats)">
              <button
                v-if="cat !== modalCat && cats[cat] <= pj.profStats[modalCat]"
                :key="i"
                @click="exchangeCatPoints(cat, modalCat, cats[cat])"
                class="btn btn-merp-raza btn-block text-left my-3"
              >
                <i
                  style="opacity:0.5"
                  :class="'ra active ra-2x ' + logos[0][cat]"
                ></i>
                <span class="pl-4"
                  >Ganar 1 punto en {{ cat }} por {{ cats[cat] }} puntos en
                  {{ modalCat }}</span
                >
              </button>
            </template>
          </div>
        </div>
      </div>
    </b-modal>
  </div>
</template>

<script>
import * as firebase from "firebase/app";
import "firebase/storage";
import "firebase/database";
import PjHabilidad from "~/components/pjHabilidad.vue";
import logos from "~/store/logos.json";
import Historial from "~/components/pjHistorial.vue";

export default {
  data() {
    return {
      historial: true,
      opcionHistorial: false,
      cats: {
        "Movimiento y Maniobra": 0,
        "Habilidades en Armas": 0,
        "Habilidades Generales": 0,
        "Habilidades de Subterfugio": 0,
        "Habilidades de Influencia": 0,
        "Habilidades de Conocimiento": 0,
        Percepción: 0,
        "Desarrollo Físico": 0,
        "Habilidades secundarias": 0,
        "Defensa y resistencia": 0,
        "Habilidades Magicas": 0,
        "Listas de hechizos": 0
      },
      selectedCat: false,
      pj: false,
      currentPv: "",
      totalPv: "",
      currentHability: "Informacion",
      informacion: "",
      user: "",
      pauseCollapse: false,
      magia: false,
      modalCat: false,
      habilidades: "",
      especialidades: "",
      combate: "",
      min: "",
      logos: null,
      sections: [{ value: 25 }, { value: 25 }]
    };
  },
  components: {
    PjHabilidad,
    Historial
  },
  methods: {
    hideSelectModal() {
      this.opcionHistorial = false;
    },
    exchangeCatPoints(targetCat, originCat, pointsLoss) {
      this.pj.profStats[originCat] = this.pj.profStats[originCat] - pointsLoss;
      this.pj.profStats[targetCat] = this.pj.profStats[targetCat] + 1;
      this.$bvModal.hide("optionModal");
    },
    onHidden() {
      this.pauseCollapse = false;
    },
    handleCollapse(cat, id) {
      if (!this.pauseCollapse) {
        this.$root.$emit("bv::toggle::collapse", id);
        if (this.selectedCat === cat) {
          this.selectedCat = false;
        } else {
          this.selectedCat = cat;
        }
      }
    },
    openHistorial() {
      this.$bvModal.show("selectModal");
    },
    changeCatPoints(cat) {
      this.pauseCollapse = true;
      this.$bvModal.show("optionModal");
      this.modalCat = cat;
    },
    updatePoints(cat, newValue) {
      this.pj.profStats[cat] = newValue;
      // firebase
      //   .database()
      //   .ref(`pjCreation/pj/profStats/${cat}`)
      //   .set(newValue);
    },
    handleCategory(e, cat) {
      let elementErase = document.getElementById(this[cat]);
      elementErase.classList.remove("active");
      // console.log(e.target.id)
      this[cat] = e.target.id;
      // console.log(this[cat]);
      let elementSelected = document.getElementById(e.target.id);
      elementSelected.classList.add("active");
    },
    filterByCat(category) {
      if (category === "Habilidades de Combate") {
        return this.combate;
      } else {
        let result = this.habilidades.filter(item => item.cat === category);
        result.sort((a, b) => parseFloat(b.total) - parseFloat(a.total));
        return result;
      }
    },
    getPjLevel() {
      let level = this.informacion.filter(
        item => item.name === "Experiencia"
      )[0];
      level = Math.trunc(parseInt(level.descripcion) / 10000);
      return level;
    }
    // learnMagic(key, i, bool) {
    //   console.log("hola", bool);
    //   firebase
    //     .database()
    //     .ref(`pjs/${this.user}/magia/${key}/${i}/aprendido`)
    //     .set(!bool);
    // },
    // handleModal(mode) {
    //   if (mode === "show") {
    //     this.$bvModal.show("modal-editpj");
    //   } else {
    //     this.$bvModal.hide("modal-editpj");
    //   }
    // }
  },
  created() {
    let ref = firebase.database().ref(`/PjCreation/`);
    ref.on("value", snapshot => {
      const creation = snapshot.val();
      this.pj = creation.pj;
      // this.currentPv = pj.currentPv;
      // this.totalPv = pj.totalPv;
      this.min = creation.pj.min;
      this.habilidades = creation.pj.habilidades;
      // this.magia = creation.pj.magia;
      this.especialidades = this.habilidades.filter(
        item =>
          item.total > 35 &&
          item.cat !== "Informacion" &&
          item.cat !== "Caracteristica"
      );
      this.informacion = this.habilidades.filter(
        item => item.cat === "Informacion"
      );
      this.combate = this.habilidades.filter(
        item =>
          item.cat === "Habilidades de Artes Marciales" ||
          item.cat === "Habilidades en Armas"
      );
      // console.log(this.combate);
    });
    this.logos = logos;
  },
  mounted() {
    //Pongo cuantos puntos necesita cada categoria para poder pasar 1 punto a ella
    if (this.pj) {
      debugger;
      let cats = this.cats;
      let profStats = this.pj.profStats;
      Object.keys(cats).forEach(cat => {
        if (profStats[cat] !== 0) {
          cats[cat] = 2;
        } else {
          cats[cat] = 4;
        }
      });
      this.cats = cats;
      this.cats["Percepción"] = 1;
    }
  }
};
</script>

<style lang="css">
.hoja-pj-inside-2 {
  background-image: url("../static/img/stone-texture2.jpg") !important;
  opacity: 0.7;
}
.hoja-pj-2 {
  width: 100%;
  margin-top: 8px;
  max-height: 100vh;
  overflow-y: scroll;
}
.btn-transparent a {
  padding: 0px;
}
.accordion .active i {
  color: rgb(212, 175, 55);
}
</style>
