<template>
  <div class="hoja-pj-wrapper">
    <div class="hoja-pj">
      <div class="container">
        <div class="row mx-0 hoja-pj-inside">
          <div class="col-12 columna-todos">
            <div class="row row-categorias">
              <div
                class="col-1 mt-2 celda-categoria mb-2 text-center"
                name="Informacion"
              >
                <i
                  @click="handleCategory($event, 'currentHability')"
                  id="Informacion"
                  class="ra ra-player active ra-2x"
                ></i>
              </div>
              <div
                class="col-1 mt-2 celda-categoria mb-2 text-center"
                name="Movimiento y Maniobra"
              >
                <i
                  @click="handleCategory($event, 'currentHability')"
                  id="Movimiento y Maniobra"
                  class="ra ra-feather-wing ra-2x"
                ></i>
              </div>
              <div
                class="col-1 mt-2 celda-categoria mb-2 text-center"
                name="Habilidades en Armas"
              >
                <i
                  @click="handleCategory($event, 'currentHability')"
                  id="Habilidades en Armas"
                  class="ra ra-sword ra-2x"
                ></i>
              </div>
              <div
                class="col-1 mt-2 celda-categoria mb-2 text-center"
                name="Habilidades Generales"
              >
                <i
                  @click="handleCategory($event, 'currentHability')"
                  id="Habilidades Generales"
                  class="ra ra-hand ra-2x"
                ></i>
              </div>
              <div
                class="col-1 mt-2 celda-categoria mb-2 text-center"
                name="Habilidades de Subterfugio"
              >
                <i
                  @click="handleCategory($event, 'currentHability')"
                  id="Habilidades de Subterfugio"
                  class="ra ra-hood ra-2x"
                ></i>
              </div>

              <div
                class="col-1 mt-2 celda-categoria mb-2 text-center"
                name="Habilidades de Influencia"
              >
                <i
                  @click="handleCategory($event, 'currentHability')"
                  id="Habilidades de Influencia"
                  class="ra ra-horn-call ra-2x"
                ></i>
              </div>
              <div
                class="col-1 mt-2 celda-categoria mb-2 text-center"
                name="Habilidades de Conocimiento"
              >
                <i
                  @click="handleCategory($event, 'currentHability')"
                  id="Habilidades de Conocimiento"
                  class="ra ra-book ra-2x"
                ></i>
              </div>

              <div
                class="col-1 mt-2 celda-categoria mb-2 text-center"
                name="Otras Habilidades"
              >
                <i
                  @click="handleCategory($event, 'currentHability')"
                  id="Otras Habilidades"
                  class="ra ra-overmind ra-2x"
                ></i>
              </div>
              <div
                class="col-1 mt-2 celda-categoria mb-2 text-center"
                name="Habilidades secundarias"
              >
                <i
                  @click="handleCategory($event, 'currentHability')"
                  id="Habilidades secundarias"
                  class="ra ra-anvil ra-2x"
                ></i>
              </div>
              <div
                class="col-1 mt-2 celda-categoria mb-2 text-center"
                name="Defensa y resistencia"
              >
                <i
                  @click="handleCategory($event, 'currentHability')"
                  id="Defensa y resistencia"
                  class="ra ra-health ra-2x"
                ></i>
              </div>
              <div
                class="col-1 mt-2 celda-categoria mb-2 text-center"
                name="Habilidades Magicas"
              >
                <i
                  @click="handleCategory($event, 'currentHability')"
                  id="Habilidades Magicas"
                  class="ra ra-flame-symbol ra-2x"
                ></i>
              </div>
              <div
                class="col-1 mt-2 celda-categoria mb-2 text-center"
                name="Listas de hechizos"
                v-if="magia"
              >
                <i
                  @click="handleCategory($event, 'currentHability')"
                  id="Listas de hechizos"
                  class="ra ra-scroll-unfurled ra-2x"
                ></i>
              </div>
            </div>
            <template v-if="currentHability === 'Informacion'">
              <div class="row">
                <div v-if="this.habilidades" class="col-4">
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
                    v-for="(hab, i) in filterByCat('Caracteristica')"
                    :key="i"
                  >
                    <div class="col-3 celda-rows-tabla py-2">
                      <p>{{ hab.name }}</p>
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
                  <div class="row">
                    <div class="col-3"></div>
                    <div class="col-9">
                      <img
                        :src="min"
                        class="mt-5"
                        style="filter: brightness(70%) grayscale(90%); opacity:0.4;"
                        height="160"
                        alt=""
                      />
                    </div>
                  </div>
                </div>
                <div class="col-8">
                  <div
                    v-for="(info, i) in informacion"
                    :key="i"
                    class="row rows-tabla"
                  >
                    <div class="col-4 celda-rows-tabla py-2">
                      <p>{{ info.name }}</p>
                    </div>
                    <div class="col-8 celda-rows-tabla py-2">
                      <p>
                        {{ info.descripcion }}
                        <i
                          v-b-modal.modal-editpj
                          class="fa fa-pencil float-right"
                          aria-hidden="true"
                        ></i>
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </template>
            <template
              v-if="
                habilidades &&
                  currentHability !== 'Informacion' &&
                  habilidades &&
                  currentHability !== 'Listas de hechizos'
              "
            >
              <div class="row rows-tabla">
                <div class="col-4 celda-rows-tabla py-2">
                  <p>{{ this.currentHability }}</p>
                </div>
                <div class="col-1 celda-rows-tabla py-2">
                  <p>Grad.</p>
                </div>
                <div class="col-2 celda-rows-tabla py-2">
                  <p>Carac.</p>
                </div>
                <div class="col-1 celda-rows-tabla py-2">
                  <p>Prof.</p>
                </div>
                <div class="col-1 celda-rows-tabla py-2">
                  <p>Obj.</p>
                </div>
                <div class="col-1 celda-rows-tabla py-2">
                  <p>Esp.</p>
                </div>
                <div class="col-2 celda-rows-tabla py-2">
                  <p>Final</p>
                </div>
              </div>
              <div
                class="row rows-tabla"
                v-for="(hab, i) in filterByCat(this.currentHability)"
                :key="i"
              >
                <div class="col-4 celda-rows-tabla py-2 ">
                  <p>
                    <i :class="'ra-logo ra ' + logos[0][hab.name]"></i>
                    &nbsp;&nbsp;{{ hab.name }}
                  </p>
                </div>
                <div class="col-1 celda-rows-tabla py-2">
                  <p>{{ hab.normal }}</p>
                </div>
                <div class="col-2 celda-rows-tabla py-2">
                  <span>{{ hab.caracTotal }}</span>
                  <span class="caracs float-right"></span>
                </div>
                <div class="col-1 celda-rows-tabla py-2">
                  <p>{{ hab.prof }}</p>
                </div>
                <div class="col-1 celda-rows-tabla py-2">
                  <p>{{ hab.obj }}</p>
                </div>
                <div class="col-1 celda-rows-tabla py-2">
                  <p>{{ hab.esp }}</p>
                </div>
                <div class="col-2 celda-rows-tabla py-2 total">
                  <strong>{{ hab.total }}</strong>
                  <strong class=" float-right">{{ hab.final }}</strong>
                  <i
                    v-b-modal.modal-editpj
                    class="fa fa-pencil float-right"
                    aria-hidden="true"
                  ></i>
                </div>
              </div>
            </template>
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

                  <div
                    v-for="(hechizo, i2) in magia[key]"
                    :key="i2"
                    class="row"
                  >
                    <template v-if="hechizo.nivel <= getPjLevel()">
                      <div class="col-3 celda-rows-tabla  py-2">
                        <b-form-checkbox
                          :id="hechizo.title"
                          v-model="magia[key][i2].aprendido"
                          @change="
                            learnMagic(key, i2, magia[key][i2].aprendido)
                          "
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
    </div>
    <b-modal id="modal-editpj" hide-footer size="lg">
      <edit-pj
        :currentPv="this.currentPv"
        :totalPv="this.totalPv"
        :handleModal="this.handleModal"
        :user="this.user"
        :categoria="this.currentHability"
        :informacion="this.informacion"
        :habilidades="this.habilidades"
      >
      </edit-pj>
    </b-modal>
  </div>
</template>

<script>
import * as firebase from "firebase/app";
import "firebase/storage";
import "firebase/database";
import EditPj from "~/components/editPj.vue";
import logos from "~/store/logos.json";

export default {
  layout: "dashboard",
  components: {
    EditPj
  },
  data() {
    return {
      currentPv: "",
      totalPv: "",
      currentHability: "Informacion",
      informacion: "",
      user: "",
      magia: false,
      habilidades: "",
      especialidades: "",
      combate: "",
      min: "",
      logos: null
    };
  },
  methods: {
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
        return this.habilidades.filter(item => item.cat === category);
      }
    },
    getPjLevel() {
      let level = this.informacion.filter(
        item => item.name === "Experiencia"
      )[0];
      level = Math.trunc(parseInt(level.descripcion) / 10000);
      return level;
    },
    learnMagic(key, i, bool) {
      // console.log("hola", bool);
      firebase
        .database()
        .ref(`/${this.user}/magia/${key}/${i}/aprendido`)
        .set(!bool);
    },
    handleModal(mode) {
      if (mode === "show") {
        this.$bvModal.show("modal-editpj");
      } else {
        this.$bvModal.hide("modal-editpj");
      }
    }
  },
  async created() {
    this.user = this.$store.getters.getPj;
    let ref = await firebase.database().ref(`pjs/${this.$store.getters.getPj}`);
    ref.on("value", snapshot => {
      const pj = snapshot.val();
      this.currentPv = pj.currentPv;
      this.totalPv = pj.totalPv;
      this.min = pj.min;
      this.habilidades = pj.habilidades;
      this.magia = pj.magia;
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
  }
};
</script>

<style></style>
