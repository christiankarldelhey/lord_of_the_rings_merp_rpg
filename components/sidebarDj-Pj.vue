<template>
  <div>
    <div v-if="!ready">
      <p>Cargando...</p>
    </div>
    <div v-if="ready" class="sidebar-dj-body">
      <b-card no-body class="mb-0 pnj-card">
        <b-card-header header-tag="header" class="p-1" role="tab">
          <b-button block v-b-toggle.accordion-2>Jugadores</b-button>
        </b-card-header>
        <b-collapse
          visible
          id="accordion-2"
          accordion="my-accordion"
          role="tabpanel"
        >
          <b-list-group class="pnj-cards" flush>
            <div v-for="(pj, i) in pjs" :key="i" @click="selectPj(pj, i)">
              <b-list-group-item
                class="img-pnj"
                v-b-toggle.accordion-2
                v-b-toggle.accordion-3
              >
                <img
                  :src="`${pjs[i].min}`"
                  alt=""
                  style="height:45px; width:45px;"
                />
                <span class="pl-2">
                  {{ i }}
                  <span v-if="pj[i]" class="detail-pnj">
                    ({{ getData(i, "Raza")[0].descripcion }})</span
                  >
                  <span> </span>
                </span>
              </b-list-group-item>
            </div>
          </b-list-group>
        </b-collapse>
      </b-card>
      <b-card no-body class="mb-0 pnj-card">
        <b-collapse id="accordion-3" accordion="my-accordion" role="tabpanel">
          <b-card-body style="height: calc(100vh - 180px); overflow: scroll;">
            <div class="row">
              <div class="col-5 pr-0">
                <img
                  :src="`${pjs[currentPj].min}`"
                  width="100%"
                  style="cursor:pointer"
                  alt=""
                />
              </div>

              <div class="col-7 pl-4" style="font-size: 14px;">
                <!-- <span>{{this.currentPnj.nombre}} ({{this.currentPnj.oficio}} {{this.currentPnj.raza}})</span> <br>
        <span>{{this.currentPnj.profesion}} nivel {{this.currentPnj.nivel}}</span> <br> -->

                <div class="form-group mt-2">
                  <select
                    size="sm"
                    name="estado"
                    id="estado"
                    class="form-control"
                  >
                    <option>Visible</option>
                    <option>Invisible</option>
                    <option>Ausente</option>
                    <option>Aturdido</option>
                    <option>Muerto</option>
                  </select>
                </div>
              </div>
            </div>
            <!-- <div class="row">
          <div class="col-12 py-2 pl-4">
            <span>{{this.currentPnj.nombre}} </span><i>({{this.currentPnj.oficio}} {{this.currentPnj.raza}})</i>
          </div>
        </div> -->
            <div class="row row-categorias" style="border: 0px;">
              <div
                name="estadoPj"
                class="text-center col-3 mt-2 celda-categoria mb-2"
              >
                <i
                  style="font-size: 20px;"
                  id="estadoPj"
                  @click="selectCategory($event, 'categoria')"
                  :class="categoria === 'estadoPj' ? 'active' : ''"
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
                  @click="selectCategory($event, 'categoria')"
                  :class="categoria === 'descripcion' ? 'active' : ''"
                  class="ra ra-scroll-unfurled "
                ></i>
              </div>
              <div
                name="habilidades"
                class="text-center col-3 mt-2 celda-categoria mb-2"
              >
                <i
                  style="font-size: 20px;"
                  id="habilidades"
                  @click="selectCategory($event, 'categoria')"
                  :class="categoria === 'habilidades' ? 'active' : ''"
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
                  @click="selectCategory($event, 'categoria')"
                  :class="categoria === 'inventario' ? 'active' : ''"
                  class="fa fa-briefcase"
                ></i>
              </div>
            </div>
            <div v-if="categoria == 'estadoPj'" class=" pt-2">
              <div
                v-if="this.pjs[this.currentPj].habilidades"
                class="row rows-tabla"
              >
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
                  <p style="padding-top:10px">
                    {{ this.pjs[this.currentPj].currentPv }}/{{
                      this.pjs[this.currentPj].totalPv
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
                  <p style="padding-top:10px">
                    {{
                      getData(this.currentPj, "Bonificación Defensiva")[0].total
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
                    {{ getData(this.currentPj, "Percepción")[0].total }}
                  </p>
                </div>
              </div>

              <div class="row rows-tabla">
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
                      this.pjs[this.currentPj].armadura[
                        Object.keys(this.pjs[this.currentPj].armadura)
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
            </div>
            <div v-if="categoria === 'descripcion'">
              <div
                v-for="(hab, i) in pjs[this.currentPj].habilidades.filter(
                  r => r.cat === 'Informacion'
                )"
                :key="i"
                class="row rows-tabla"
              >
                <div v-if="hab" class="col-5 celda-rows-tabla py-2">
                  <p>&nbsp;&nbsp;{{ hab.name }}</p>
                </div>

                <div v-if="hab" class="col-7 celda-rows-tabla py-0">
                  <p>{{ hab.descripcion }}</p>
                </div>
              </div>
            </div>

            <div v-if="categoria === 'habilidades'">
              <div
                v-if="pjs[this.currentPj].habilidades"
                class="row rows-tabla"
              >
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
                v-for="(hab, i) in pjs[this.currentPj].habilidades.filter(
                  r => r.cat != 'Informacion' && r.cat != 'Caracteristica'
                )"
                :key="i"
                class="row rows-tabla"
              >
                <div v-if="hab" class="col-9 celda-rows-tabla py-2">
                  <p>&nbsp;&nbsp;{{ hab.name }}</p>
                </div>

                <div v-if="hab" class="col-3 celda-rows-tabla py-0">
                  <p>{{ hab.total }}</p>
                </div>
              </div>
            </div>
            <!-- <div
        v-if="hojaPnjCat === 'inventario'"
        >
        <sidebar-inventario
        type = 'pnj'
        :pnj = "currentPnj"
        :key = "currentPnj"
        :point = "currentPoint"
        >
        </sidebar-inventario>
        </div> -->
          </b-card-body>
        </b-collapse>
      </b-card>
    </div>
  </div>
</template>

<script>
import * as firebase from "firebase/app";
import "firebase/storage";
import "firebase/database";
import UploadPnj from "~/components/sidebar-upload-pnj.vue";
import SidebarInventario from "~/components/sidebar-inventario.vue";

export default {
  data() {
    return {
      ready: false,
      categoria: "estadoPj",
      inventario: false,
      currentPj: "Baader",
      pjs: {
        Baader: {},
        Biriuk: {},
        Icaro: {},
        Lolindir: {},
        Soma: {}
      }
    };
  },
  components: {
    UploadPnj,
    SidebarInventario
  },
  props: [
    "currentMap",
    "currentPoint",
    "mapas",
    "selectElement",
    "pnjs",
    "pnjsMapa",
    "editPnj",
    "selectedPnj",
    "deletePnj",
    "hojaPnjCat"
  ],
  methods: {
    selectCategory(e, data) {
      console.log(e.currentTarget.id, data);
      this[data] = e.currentTarget.id;
    },
    selectPj(pj, i) {
      console.log("llegue");
      this.currentPj = i;
    },
    getData(pj, param) {
      console.log(pj, param, this.pjs[pj].habilidades);
      let result = this.pjs[pj].habilidades.filter(r => r.name == param);
      return result;
    },
    editPV(param) {
      let currentPv = this.pjs[this.currentPj].currentPv;
      let totalPv = this.pjs[this.currentPj].totalPv;
      console.log(currentPv, totalPv);
      if (param === "up") {
        if (currentPv + 1 <= totalPv) {
          firebase
            .database()
            .ref(`/${this.currentPj}/currentPv`)
            .set(currentPv + 1);
        }
      } else {
        if (currentPv - 1 >= 0) {
          firebase
            .database()
            .ref(`/${this.currentPj}/currentPv`)
            .set(currentPv - 1);
        } else {
          console.log("estas tomuer", currentPv);
          firebase
            .database()
            .ref(`/${this.currentPj}/currentPv`)
            .set(currentPv);
        }
      }
    },
    enManoPnj() {
      if (this.pjs[this.currentPj].enMano) {
        return this.pjs[this.currentPj].enMano;
      } else {
        return "vacio";
      }
    },
    handHabilities(mano, type) {
      let habilidades;
      let hab = this.pjs[this.currentPj].enMano[mano].habilidad;
      // console.log(hab)
      if (hab && this.getData(this.currentPj, hab)) {
        if (type === "value") {
          console.log("hab", hab);
          return this.getData(this.currentPj, hab)[0].total;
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
      let armors = [
        "Cuero (cu)",
        "Cota de malla (cm)",
        "Cuero Endurecido (ce)",
        "Coraza (co)",
        "Cuero Tachonado (ct)",
        "Placas",
        "Cota de Placas (pl)"
      ];
      let armor = this.pjs[this.currentPj].inventario.filter(
        item =>
          item.categoria == "Armadura" &&
          item.habilidad &&
          item.slotid <= 24 &&
          armors.some(j => j === item.habilidad)
      )[0];
      console.log("ARMADURA", armor);
      if (armor) {
        let key = this.getData(this.currentPj, armor.habilidad)[0].name;
        let value = this.getData(this.currentPj, armor.habilidad)[0].total;
        firebase
          .database()
          .ref(`${this.currentPj}/armadura`)
          .set({ [key]: value });
        if (type === "hab") {
          return key;
        }
        if (type === "value") {
          return value;
        }
      }
      if (!armor) {
        let key = "Sin Armadura (sa)";
        let value = this.getData(this.currentPj, "Sin Armadura (sa)")[0].total;
        firebase
          .database()
          .ref(`${this.currentPj}/armadura`)
          .set({ [key]: value });
        if (type === "hab") {
          return key;
        }
        if (type === "value") {
          return value;
        }
      }
    }
  },
  created() {
    let ref = firebase
      .database()
      .ref(`/Aventuras/${this.$store.getters.getAventura}`);
    ref.on("value", snapshot => {
      const aventura = snapshot.val();
      // if(this.currentPnj != '') {
      //   this.inventario = aventura.Pnjs[this.currentPnj.nombre].inventario;
      // }
    });
    let ref2 = firebase.database().ref(`/`);
    ref2.on("value", snapshot => {
      const pjs = snapshot.val();
      console.log("todo", pjs);
      this.pjs.Baader = pjs.Baader;
      this.pjs.Biriuk = pjs.Biriuk;
      this.pjs.Icaro = pjs.Icaro;
      this.pjs.Lolindir = pjs.Lolindir;
      this.pjs.Soma = pjs.Soma;
      this.ready = true;
    });
  }
};
</script>

<style></style>
