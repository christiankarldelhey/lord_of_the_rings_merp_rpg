<template>
  <div class="sidebar-dj-body">
    <b-card no-body class="mb-0 pnj-card">
      <b-card-header header-tag="header" class="p-1" role="tab">
        <b-button block v-b-toggle.accordion-2>PNJS y Criaturas</b-button>
      </b-card-header>
      <b-collapse id="accordion-2" accordion="my-accordion" role="tabpanel">
        <b-list-group flush>
          <b-list-group-item
            @click="mostrarTodosPnjs = !mostrarTodosPnjs"
            class="bck-stone"
            style=" background-size: cover;  cursor: pointer;"
            ><span v-if="!mostrarTodosPnjs" style="font-size:17px;"
              >Click para mostrar todos los PNJS
            </span>
            <span v-if="mostrarTodosPnjs" style="font-size:17px;"
              >Mostrar solo PNJS de este mapa
            </span>
          </b-list-group-item>
        </b-list-group>
        <b-list-group class="pnj-cards" flush>
          <div
            v-for="(pnj, i) in pnjsFilter()"
            :key="i"
            @click="selectElement(pnj, 'currentPnj')"
          >
            <b-list-group-item
              class="img-pnj"
              v-b-toggle.accordion-2
              v-b-toggle.accordion-3
            >
              <img
                :src="`${pnj.min}`"
                alt=""
                style="height:45px; width:45px;"
              />
              <span class="pl-2">
                {{ pnj.nombre }}
                <span v-if="!pnj.criatura" class="detail-pnj">
                  ({{ pnj.raza }})</span
                >
                <span v-if="pnj.criatura" class="detail-pnj">
                  (Criatura, {{ pnj.type }})
                </span>
                <i
                  v-if="!pnj.criatura"
                  aria-hidden="true"
                  class="fa fa-pencil float-right"
                  role="button"
                  tabindex="0"
                  style="padding-top: 12px; padding-right: 20px;"
                  @click="editPnj(pnj.nombre)"
                ></i>
                <i
                  v-if="pnj.criatura"
                  aria-hidden="true"
                  class="fa fa-pencil float-right"
                  role="button"
                  tabindex="0"
                  style="padding-top: 12px; padding-right: 20px;"
                  @click="editCreature(pnj.nombre)"
                ></i>
              </span>
            </b-list-group-item>
          </div>
        </b-list-group>
        <b-list-group flush>
          <b-list-group-item
            @click="editPnj('newPnj')"
            class="bck-stone"
            style=" background-size: cover;  cursor: pointer;"
          >
            <b style="font-size:17px;">+ </b> Agregar PNJ</b-list-group-item
          >
        </b-list-group>
        <b-list-group flush>
          <b-list-group-item
            @click="editCreature('newCreature')"
            class="bck-stone"
            style=" background-size: cover;  cursor: pointer;"
            ><b style="font-size:17px;">+ </b> Agregar
            Criatura</b-list-group-item
          >
        </b-list-group>

        <!-- MODAL CRIATURA -->
        <b-modal
          size="lg"
          id="sidebar-criatura"
          title="Crear criatura"
          hide-footer
        >
          <upload-criatura
            :selectElement="this.selectElement"
            :currentMap="this.currentMap"
            :mapas="this.mapas"
            :modeCriatura="modeCriatura"
            :currentPnj="currentPnj"
            :handleCreatureModal="handleCreatureModal"
          >
          </upload-criatura>
        </b-modal>
        <!-- MODAL PNJ -->
        <b-modal
          size="lg"
          id="sidebar-pnj"
          title="Crear Personaje no jugador"
          hide-footer
        >
          <upload-pnj
            :selectElement="this.selectElement"
            :selectedPnj="selectedPnj"
            :handleModal="this.handleModal"
            :deletePnj="this.deletePnj"
            :currentMap="this.mapas[currentMap].name"
            :mapas="this.mapas"
          >
          </upload-pnj>
        </b-modal>
      </b-collapse>
    </b-card>
    <b-card no-body class="mb-0 pnj-card">
      <b-collapse
        visible
        v-if="this.currentPnj != ''"
        id="accordion-3"
        accordion="my-accordion"
        role="tabpanel"
      >
        <b-card-body style="height: calc(100vh - 180px); overflow: scroll;">
          <estado-bar-big
            :editPnj="this.pnj.criatura ? this.editCreature : this.editPnj"
            :pj="this.pnj"
            :pjName="this.pnj.nombre"
          >
          </estado-bar-big>

          <div class="row row-categorias" style="border: 0px;">
            <div
              name="estadoPnj"
              class="text-center col-3 mt-2 celda-categoria mb-2"
            >
              <i
                style="font-size: 20px;"
                id="estadoPnj"
                @click="selectCategory($event, 'hojaPnjCat')"
                :class="hojaPnjCat === 'estadoPnj' ? 'active' : ''"
                class="fa fa-user "
              ></i>
            </div>
            <div
              name="descripcion"
              class="text-center col-3 mt-2 celda-categoria mb-2"
            >
              <i
                style="font-size: 20px;"
                id="descripcion"
                @click="selectCategory($event, 'hojaPnjCat')"
                :class="hojaPnjCat === 'descripcion' ? 'active' : ''"
                class="ra ra-scroll-unfurled "
              ></i>
            </div>
            <template v-if="!this.pnjs[this.currentPnj.nombre].criatura">
              <div
                name="habilidades"
                class="text-center col-3 mt-2 celda-categoria mb-2"
              >
                <i
                  style="font-size: 20px;"
                  id="habilidades"
                  @click="selectCategory($event, 'hojaPnjCat')"
                  :class="hojaPnjCat === 'habilidades' ? 'active' : ''"
                  class="ra ra-sword "
                ></i>
              </div>
              <div
                name="inventario"
                class="text-center col-3 mt-2 celda-categoria mb-2"
              >
                <i
                  style="font-size: 20px;"
                  id="inventario"
                  @click="selectCategory($event, 'hojaPnjCat')"
                  :class="hojaPnjCat === 'inventario' ? 'active' : ''"
                  class="fa fa-briefcase"
                ></i>
              </div>
            </template>
          </div>
          <div v-if="hojaPnjCat === 'estadoPnj'" class=" pt-2">
            <div class="row rows-tabla">
              <div class="col-9 celda-rows-tabla py-2">
                <p>
                  <i class="ra-logo ra ra-droplet pr-1"></i>Puntos de vida
                  <span class="pull-right fa fa-stack">
                    <i
                      aria-hidden="true"
                      @click="editPV('down')"
                      class="fa fa-caret-down"
                      style="cursor: pointer;"
                    ></i>
                    <i
                      aria-hidden="true"
                      @click="editPV('up')"
                      class="fa fa-caret-up"
                      style="cursor: pointer;"
                    ></i>
                  </span>
                </p>
              </div>
              <div class="col-3 celda-rows-tabla py-0">
                <p
                  v-if="!this.pnjs[this.currentPnj.nombre].criatura"
                  style="padding-top:10px"
                >
                  {{
                    this.pnjs[this.currentPnj.nombre].habilidades.currentPv
                  }}/{{ this.pnjs[this.currentPnj.nombre].habilidades.totalPv }}
                </p>
                <p
                  v-if="this.pnjs[this.currentPnj.nombre].criatura"
                  style="padding-top:10px"
                >
                  {{ this.pnjs[this.currentPnj.nombre].currentPv }}/{{
                    this.pnjs[this.currentPnj.nombre].totalPv
                  }}
                </p>
              </div>
            </div>
            <div class="row rows-tabla">
              <div class="col-9 celda-rows-tabla py-2">
                <p>
                  <i class="ra-logo ra ra-shield pr-1"></i>Bonificacion
                  defensiva
                </p>
              </div>
              <div class="col-3 celda-rows-tabla py-0">
                <p
                  v-if="!this.pnjs[this.currentPnj.nombre].criatura"
                  style="padding-top:10px"
                >
                  {{
                    this.pnjs[this.currentPnj.nombre].habilidades[
                      "Bonificación Defensiva"
                    ]
                  }}
                </p>
                <p
                  v-if="this.pnjs[this.currentPnj.nombre].criatura"
                  style="padding-top:10px"
                >
                  {{ this.pnjs[this.currentPnj.nombre].bd }}
                </p>
              </div>
            </div>
            <div
              v-if="this.pnjs[this.currentPnj.nombre].criatura"
              class="row rows-tabla"
            >
              <div class="col-9 celda-rows-tabla py-2">
                <p>
                  <i class="ra-logo ra ra-sword pr-1"></i>Bonificacion O. ({{
                    this.pnjs[this.currentPnj.nombre].attackType
                  }})
                </p>
              </div>
              <div class="col-3 celda-rows-tabla py-0">
                <p style="padding-top:10px">
                  {{ this.pnjs[this.currentPnj.nombre].bo }}
                </p>
              </div>
            </div>
            <div
              v-if="this.pnjs[this.currentPnj.nombre].criatura"
              class="row rows-tabla"
            >
              <div class="col-9 celda-rows-tabla py-2">
                <p>
                  <i class="ra-logo ra ra-feather-wing pr-1"></i>Metros x asalto
                </p>
              </div>
              <div class="col-3 celda-rows-tabla py-0">
                <p style="padding-top:10px">
                  {{ this.pnjs[this.currentPnj.nombre].mtsxasa }}
                </p>
              </div>
            </div>
            <template v-if="!this.pnjs[this.currentPnj.nombre].criatura">
              <div class="row rows-tabla">
                <div class="col-9 celda-rows-tabla py-2">
                  <p>
                    <i class="ra-logo ra ra-forging pr-1"></i
                    >{{ this.pnjs[this.currentPnj.nombre].oficio }}
                  </p>
                </div>
                <div class="col-3 celda-rows-tabla py-0">
                  <p style="padding-top:10px">
                    {{
                      this.pnjs[this.currentPnj.nombre].habilidades[
                        this.pnjs[this.currentPnj.nombre].oficio
                      ]
                    }}
                  </p>
                </div>
              </div>
              <div class="row rows-tabla">
                <div class="col-9 celda-rows-tabla py-2">
                  <p><i class="ra-logo ra ra-aware pr-1"></i>Percepción</p>
                </div>
                <div class="col-3 celda-rows-tabla py-0">
                  <p style="padding-top:10px">
                    {{
                      this.pnjs[this.currentPnj.nombre].habilidades.Percepción
                    }}
                  </p>
                </div>
              </div>
              <div v-if="this.inventario" class="row rows-tabla">
                <div class="col-9 celda-rows-tabla py-2">
                  <p>
                    <i class="ra-logo ra ra-vest pr-1"></i
                    >{{ getPnjArmor("hab") }}
                  </p>
                </div>
                <div class="col-3 celda-rows-tabla py-0">
                  <p style="padding-top:10px">
                    {{ getPnjArmor("value") }}
                    <span style="font-size:10px"> MM</span>
                  </p>
                </div>
              </div>

              <div class="row rows-tabla">
                <div class="col-9 celda-rows-tabla py-2">
                  <p>
                    <i class="ra-logo ra ra-feather-wing pr-1"></i>Metros por
                    asalto
                  </p>
                </div>
                <div class="col-3 celda-rows-tabla py-0">
                  <p style="padding-top:10px">
                    {{
                      this.currentPnj.armadura[
                        Object.keys(this.currentPnj.armadura)
                      ] + 15
                    }}
                    mts
                  </p>
                </div>
              </div>
              <div class="row rows-tabla">
                <div class="col-9 celda-rows-tabla py-2">
                  <p>
                    <i class="ra-logo ra ra-hand pr-1"></i>
                    {{ this.enManoPnj().der.name }} <br />
                    <i>{{ this.handHabilities("der", "hab") }}</i>
                  </p>
                </div>
                <div class="col-3 celda-rows-tabla py-0">
                  <p style="padding-top:15px">
                    {{ this.handHabilities("der", "value") }}
                  </p>
                </div>
              </div>
              <div class="row rows-tabla">
                <div class="col-9 celda-rows-tabla py-2">
                  <p>
                    <i class="ra-logo ra ra-hand pr-1"></i>
                    {{ this.enManoPnj().izq.name }} <br />
                    <i>{{ this.handHabilities("izq", "hab") }}</i>
                  </p>
                </div>
                <div class="col-3 celda-rows-tabla py-0">
                  <p style="padding-top:15px">
                    {{ this.handHabilities("izq", "value") }}
                  </p>
                </div>
              </div>
            </template>
          </div>
          <div
            v-if="hojaPnjCat === 'descripcion'"
            class=" pt-2"
            style="font-size:14px"
          >
            <p v-if="this.pnjs[this.currentPnj.nombre]">
              {{ this.pnjs[this.currentPnj.nombre].description }}
            </p>
          </div>

          <div v-if="hojaPnjCat === 'habilidades'">
            <template v-if="this.currentPnj.magia">
              <h6 class="mt-4">Hechizos aprendidos</h6>

              <div v-for="(lista, key, i) in filterMagic()" :key="i">
                <div class="row rows-tabla">
                  <div class="col-12 celda-rows-tabla py-2">
                    <p>
                      {{ key }}
                    </p>
                  </div>
                </div>
                <div
                  v-for="(hechizo, key2, i2) in lista"
                  :key="i2"
                  class="row rows-tabla"
                >
                  <div class="col-2 celda-rows-tabla py-2">
                    <p><small>n.</small>{{ hechizo.nivel }}</p>
                  </div>
                  <div class="col-10 celda-rows-tabla py-2">
                    <p>{{ hechizo.title }} ({{ hechizo.tipo }})</p>
                  </div>
                </div>
              </div>
            </template>

            <h6 class="mt-4">Habilidades</h6>
            <div class="row rows-tabla">
              <div class="col-9 celda-rows-tabla py-2">
                <p>
                  Habilidad
                </p>
              </div>
              <div class="col-3 celda-rows-tabla py-2 total">
                <strong>Total</strong>
                <strong class="float-right"></strong>
              </div>
            </div>
            <div
              v-for="(hab, key, i) in currentPnj.habilidades"
              :key="i"
              class="row rows-tabla"
            >
              <div class="col-9 celda-rows-tabla py-2">
                <p>&nbsp;&nbsp;{{ key }}</p>
              </div>

              <div class="col-3 celda-rows-tabla py-0">
                <p>{{ hab }}</p>
              </div>
            </div>
          </div>

          <div v-if="hojaPnjCat === 'inventario'">
            <sidebar-inventario
              type="pnj"
              :pnj="currentPnj"
              :key="currentPnj"
              :point="currentPoint"
            >
            </sidebar-inventario>
          </div>
        </b-card-body>
      </b-collapse>
    </b-card>
  </div>
</template>

<script>
import * as firebase from "firebase/app";
import "firebase/storage";
import "firebase/database";
import UploadPnj from "~/components/sidebar-upload-pnj.vue";
import UploadCriatura from "~/components/sidebar-upload-creature.vue";
import SidebarInventario from "~/components/sidebar-inventario.vue";
import EstadoBarBig from "~/components/estadoBarBig.vue";
import _ from "lodash";

export default {
  data() {
    return {
      modeCriatura: "newCreature",
      inventario: false,
      pnj: "",
      mostrarTodosPnjs: false
    };
  },
  components: {
    UploadPnj,
    SidebarInventario,
    UploadCriatura,
    EstadoBarBig
  },
  props: [
    "handleModal",
    "currentMap",
    "currentPnj",
    "currentPoint",
    "mapas",
    "selectElement",
    "selectCategory",
    "pnjs",
    "pnjsMapa",
    "editPnj",
    "selectedPnj",
    "deletePnj",
    "hojaPnjCat"
  ],
  methods: {
    pnjsFilter() {
      if (this.mostrarTodosPnjs) {
        return this.pnjs;
      }
      if (!this.mostrarTodosPnjs) {
        return _.pick(this.pnjs, this.pnjsMapa);
      }
    },
    filterMagic() {
      let magic = this.currentPnj.magia;
      let hechizosAprendidos = {};
      Object.keys(magic).forEach(lista => {
        // console.log(magic[lista].filter(hechizo => hechizo.aprendido === true));
        let filtered = magic[lista].filter(
          hechizo => hechizo.aprendido === true
        );
        if (filtered.length != 0) {
          console.log(lista);
          console.log(filtered);
          hechizosAprendidos[lista] = filtered;
          console.log(hechizosAprendidos);
        }
      });
      return hechizosAprendidos;
    },
    editPxAsa(param) {
      console.log(
        this.pnjs[this.currentPnj.nombre].estado["Puntos por asalto"]
      );
    },
    editPV(param) {
      let currentPv = this.pnjs[this.currentPnj.nombre].habilidades.currentPv;
      let totalPv = this.pnjs[this.currentPnj.nombre].habilidades.totalPv;
      if (param === "up") {
        if (currentPv + 1 <= totalPv) {
          firebase
            .database()
            .ref(
              `/Aventuras/${this.$store.getters.getAventura}/Pnjs/${this.currentPnj.nombre}/habilidades/currentPv`
            )
            .set(currentPv + 1);
        }
      } else {
        if (currentPv - 1 >= 0) {
          firebase
            .database()
            .ref(
              `/Aventuras/${this.$store.getters.getAventura}/Pnjs/${this.currentPnj.nombre}/habilidades/currentPv`
            )
            .set(currentPv - 1);
        } else {
          console.log("estas tomuer", currentPv);
          firebase
            .database()
            .ref(
              `/Aventuras/${this.$store.getters.getAventura}/Pnjs/${this.currentPnj.nombre}/habilidades/currentPv`
            )
            .set(currentPv);
        }
      }
    },
    handleCreatureModal(param) {
      console.log("holis modal");
      if (param === "show") {
        this.$bvModal.show("sidebar-criatura");
      } else {
        this.$bvModal.hide("sidebar-criatura");
      }
    },
    editCreature(param) {
      // if(param === 'newCreature'){

      // }
      this.modeCriatura = param;
      this.$bvModal.show("sidebar-criatura");
    },
    handHabilities(mano, type) {
      let habilidades;
      let hab = this.pnjs[this.currentPnj.nombre].enMano[mano].habilidad;
      if (hab && this.pnjs[this.currentPnj.nombre].habilidades[hab]) {
        if (type === "value") {
          return this.pnjs[this.currentPnj.nombre].habilidades[hab];
        } else {
          return hab;
        }
      } else {
        if (type === "value") {
          return "-";
        } else {
          return "Sin habilidad";
        }
      }
    },
    getPnjArmor(type) {
      console.log("pnjarmor");
      let armors = [
        "Cuero (cu)",
        "Cota de malla (cm)",
        "Cuero Endurecido (ce)",
        "Coraza (co)",
        "Cuero Tachonado (ct)",
        "Placas",
        "Cota de Placas (pl)"
      ];
      let armor = this.inventario.filter(
        item =>
          item.categoria == "Armadura" &&
          item.habilidad &&
          armors.some(j => j === item.habilidad)
      )[0];
      console.log("ARMADURA", armor);
      if (armor) {
        let key = armor.habilidad;
        let value = this.pnjs[this.currentPnj.nombre].habilidades[
          armor.habilidad
        ];
        firebase
          .database()
          .ref(
            `/Aventuras/${this.$store.getters.getAventura}/Pnjs/${this.currentPnj.nombre}/armadura`
          )
          .set({ [key]: value });
        if (type === "value") {
          return value;
        }
        if (type === "hab") {
          return key;
        }
      }
      if (!armor) {
        let key = "Sin Armadura (sa)";
        let value = this.pnjs[this.currentPnj.nombre].habilidades[
          "Sin Armadura (sa)"
        ];
        firebase
          .database()
          .ref(
            `/Aventuras/${this.$store.getters.getAventura}/Pnjs/${this.currentPnj.nombre}/armadura`
          )
          .set({ [key]: value });
        if (type === "hab") {
          return key;
        }
        if (type === "value") {
          return value;
        }
      }
    },
    enManoPnj() {
      if (this.pnjs[this.currentPnj.nombre].enMano) {
        return this.pnjs[this.currentPnj.nombre].enMano;
      } else {
        return "vacio";
      }
    }
  },
  beforeMount() {
    let ref = firebase
      .database()
      .ref(`/Aventuras/${this.$store.getters.getAventura}`);
    ref.on("value", snapshot => {
      const aventura = snapshot.val();
      if (this.currentPnj != "" && !this.currentPnj.criatura) {
        this.inventario = aventura.Pnjs[this.currentPnj.nombre].inventario;
      }
    });
  },
  created() {
    let ref = firebase
      .database()
      .ref(`/Aventuras/${this.$store.getters.getAventura}`);
    ref.on("value", snapshot => {
      const aventura = snapshot.val();
      this.pnj = aventura.Pnjs[this.currentPnj.nombre];
    });
  }
};
</script>

<style></style>
