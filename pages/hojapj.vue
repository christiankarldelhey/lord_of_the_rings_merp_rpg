<template>
  <div class="hoja-pj-wrapper">
    <div class="hoja-pj">
      <div class="row mx-0">
        <div class="col-4 columna-principales px-0">
          <div class="row mx-0 row-categorias row-principales">
            <div
              class="col-12 mt-2 mb-2 habilidades-ppales"
              name="Habilidades principales"
            >
              <i class="ra ra-lightning-bolt ra-2x"></i
              ><span class="txt-hab">Especialidades de {{ this.user }}</span>
            </div>
          </div>
          <div class="pl-3 col-11 mt-0 mb-0 pt-0 pr-0">
            <div
              class="row rows-tabla"
              v-for="(especialidad, i) in especialidades"
              :key="i"
            >
              <div class="col-10 celda-rows-tabla py-2">
                <p>
                  <i :class="'ra-logo ra ' + logos[0][especialidad.name]"></i>
                  &nbsp;&nbsp;{{ especialidad.name }}
                  <span
                    v-if="
                      habilidades.filter(
                        item => item.name === especialidad.name
                      )[0].obj > 0
                    "
                  >
                    (+
                    {{
                      habilidades.filter(
                        item => item.name === especialidad.name
                      )[0].obj
                    }}
                    )
                  </span>
                </p>
              </div>
              <div class="col-2 celda-rows-tabla py-2">
                <strong>{{
                  especialidad.total +
                    habilidades.filter(
                      item => item.name === especialidad.name
                    )[0].obj
                }}</strong>
              </div>
            </div>
          </div>
        </div>

        <div class="col-8 columna-todos">
          <div class="row row-categorias">
            <div class="col-1 mt-2 celda-categoria mb-2" name="Informacion">
              <i
                @click="handleCategory($event)"
                id="Informacion"
                class="ra ra-player active ra-2x"
              ></i>
            </div>
            <div
              class="col-1 mt-2 celda-categoria mb-2"
              name="Movimiento y Maniobra"
            >
              <i
                @click="handleCategory($event)"
                id="Movimiento y Maniobra"
                class="ra ra-feather-wing ra-2x"
              ></i>
            </div>
            <div
              class="col-1 mt-2 celda-categoria mb-2"
              name="Habilidades en Armas"
            >
              <i
                @click="handleCategory($event)"
                id="Habilidades en Armas"
                class="ra ra-sword ra-2x"
              ></i>
            </div>
            <div
              class="col-1 mt-2 celda-categoria mb-2"
              name="Habilidades Generales"
            >
              <i
                @click="handleCategory($event)"
                id="Habilidades Generales"
                class="ra ra-hand ra-2x"
              ></i>
            </div>
            <div
              class="col-1 mt-2 celda-categoria mb-2"
              name="Habilidades de Subterfugio"
            >
              <i
                @click="handleCategory($event)"
                id="Habilidades de Subterfugio"
                class="ra ra-hood ra-2x"
              ></i>
            </div>

            <div
              class="col-1 mt-2 celda-categoria mb-2"
              name="Habilidades Magicas"
            >
              <i
                @click="handleCategory($event)"
                id="Habilidades Magicas"
                class="ra ra-flame-symbol ra-2x"
              ></i>
            </div>

            <div
              class="col-1 mt-2 celda-categoria mb-2"
              name="Habilidades de Influencia"
            >
              <i
                @click="handleCategory($event)"
                id="Habilidades de Influencia"
                class="ra ra-horn-call ra-2x"
              ></i>
            </div>
            <div
              class="col-1 mt-2 celda-categoria mb-2"
              name="Habilidades de Conocimiento"
            >
              <i
                @click="handleCategory($event)"
                id="Habilidades de Conocimiento"
                class="ra ra-book ra-2x"
              ></i>
            </div>
            <div
              class="col-1 mt-2 celda-categoria mb-2"
              name="Habilidades de Artes Marciales"
            >
              <i
                @click="handleCategory($event)"
                id="Habilidades de Artes Marciales"
                class="ra ra-lightning-bolt ra-2x"
              ></i>
            </div>
            <div
              class="col-1 mt-2 celda-categoria mb-2"
              name="Otras Habilidades"
            >
              <i
                @click="handleCategory($event)"
                id="Otras Habilidades"
                class="ra ra-overmind ra-2x"
              ></i>
            </div>
            <div
              class="col-1 mt-2 celda-categoria mb-2"
              name="Habilidades secundarias"
            >
              <i
                @click="handleCategory($event)"
                id="Habilidades secundarias"
                class="ra ra-anvil ra-2x"
              ></i>
            </div>
            <div
              class="col-1 mt-2 celda-categoria mb-2"
              name="Defensa y resistencia"
            >
              <i
                @click="handleCategory($event)"
                id="Defensa y resistencia"
                class="ra ra-health ra-2x"
              ></i>
            </div>
          </div>
          <template v-if="currentHability === 'Informacion'">
            <div class="row rows-tabla">
              <div class="col-3 celda-rows-tabla py-2">
                <p>Puntos de vida</p>
              </div>
              <div class="col-9 celda-rows-tabla py-2">
                <p>
                  {{ this.currentPv }} <span>/{{ this.totalPv }}</span>
                  <i
                    v-b-modal.modal-editpj
                    class="fa fa-pencil float-right"
                    aria-hidden="true"
                  ></i>
                </p>
              </div>
            </div>
            <div
              v-for="(info, i) in informacion"
              :key="i"
              class="row rows-tabla"
            >
              <div class="col-3 celda-rows-tabla py-2">
                <p>{{ info.name }}</p>
              </div>
              <div class="col-9 celda-rows-tabla py-2">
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
          </template>
          <template v-if="currentHability !== 'Informacion'">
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
                <strong>{{ hab.total + hab.obj }}</strong>
                <strong class=" float-right">{{ hab.final }}</strong>
                <i
                  v-b-modal.modal-editpj
                  class="fa fa-pencil float-right"
                  aria-hidden="true"
                ></i>
              </div>
            </div>
            <div v-if="this.magia && currentHability === 'Habilidades Magicas'">
              <!-- PPIO -->
              <p class="mt-3" style="font-weight:600; font-size:16px;">
                Listas de Hechizos aprendidos
              </p>
              <div v-for="(hab, key, i) in magia" :key="i">
                <div class="row">
                  <div class="col-1 celda-rows-tabla py-2"></div>
                  <div class="col-11 celda-rows-tabla py-2">
                    <span style="font-weight:600;">
                      {{ key }} ({{ hab[0].lista }})
                    </span>
                  </div>
                  <!-- <div class="col-7 celda-rows-tabla py-2">
                    <span>Descripción</span>
                  </div> -->
                </div>

                <div v-for="(hechizo, i2) in magia[key]" :key="i2" class="row">
                  <template v-if="hechizo.nivel <= getPjLevel()">
                    <div class="col-1 celda-rows-tabla  py-2">
                      <b-form-checkbox
                        :id="hechizo.title"
                        v-model="magia[key][i2].aprendido"
                        @change="learnMagic(key, i2, magia[key][i2].aprendido)"
                        :name="hechizo.title"
                        :value="true"
                        :unchecked-value="false"
                      >
                      </b-form-checkbox>
                    </div>
                    <div class="col-4 celda-rows-tabla  py-2">
                      <p>
                        <b>{{ hechizo.nivel }}. </b>{{ hechizo.title }} ({{
                          hechizo.tipo
                        }})
                      </p>
                    </div>
                    <div class="col-7 celda-rows-tabla  py-2">
                      <small>{{ hechizo.desc }}</small>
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
      logos: null
    };
  },
  methods: {
    handleCategory(e) {
      let elementErase = document.getElementById(this.currentHability);
      elementErase.classList.remove("active");
      // console.log(e.target.id)
      this.currentHability = e.target.id;
      console.log(this.currentHability);
      let elementSelected = document.getElementById(e.target.id);
      elementSelected.classList.add("active");
    },
    filterByCat(category) {
      return this.habilidades.filter(item => item.cat === category);
    },
    getPjLevel() {
      let level = this.informacion.filter(
        item => item.name === "Experiencia"
      )[0];
      level = Math.trunc(parseInt(level.descripcion) / 10000);
      return level;
    },
    learnMagic(key, i, bool) {
      console.log("hola", bool);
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
    let ref = await firebase.database().ref(`/${this.$store.getters.getPj}`);
    ref.on("value", snapshot => {
      const pj = snapshot.val();
      this.currentPv = pj.currentPv;
      this.totalPv = pj.totalPv;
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
    });
    this.logos = logos;
  }
};
</script>

<style></style>
