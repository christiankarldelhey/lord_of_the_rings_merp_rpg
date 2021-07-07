<template>
  <div class="sidebar-dj-body">
    <b-card no-body class="mb-0 pnj-card">
      <b-card-header header-tag="header" class="p-1" role="tab">
        <b-button block v-b-toggle.accordion-7>Puntos del Mapa</b-button>
      </b-card-header>
      <b-collapse id="accordion-7" accordion="my-accordion" role="tabpanel">
        <b-list-group class="pnj-cards" flush>
          <div
            v-for="(punto, i) in this.puntos"
            :key="i"
            @click="selectElement(punto, 'currentPoint')"
          >
            <b-list-group-item
              class="img-pnj"
              v-b-toggle.accordion-7
              v-b-toggle.accordion-8
            >
              <img
                :src="`${punto.url}`"
                alt=""
                style="height:45px; width:45px;"
              />
              <span class="pl-2">
                {{ punto.nombre }}
                <span v-if="punto.type != 'Configuracion'"
                  >({{ punto.type }})</span
                >
                <span>
                  <i
                    aria-hidden="true"
                    class="fa fa-pencil float-right"
                    role="button"
                    tabindex="0"
                    @click="editPoint('edit')"
                    style="padding-top: 12px; padding-right: 20px;"
                  ></i>
                </span>
              </span>
            </b-list-group-item>
          </div>
        </b-list-group>
        <b-list-group flush>
          <b-list-group-item
            class="bck-stone"
            style=" background-size: cover;  cursor: pointer;"
            @click="editPoint('new')"
            >+ Agregar Punto</b-list-group-item
          >
          <b-modal
            size="lg"
            id="sidebar-point"
            title="Crear Punto en el mapa"
            hide-footer
          >
            <upload-point
              :handleModal="this.handleModal"
              :currentMap="this.mapas[currentMap].name"
              :point="currentPoint"
              :modePoint="this.modePoint"
            >
            </upload-point>
          </b-modal>
        </b-list-group>
      </b-collapse>
    </b-card>

    <b-card no-body class="mb-0 pnj-card">
      <b-collapse
        id="accordion-8"
        accordion="my-accordion"
        visible
        role="tabpanel"
      >
        <b-card-body style="height: calc(100vh - 180px); overflow: scroll;">
          <div class="row">
            <div class="col-5 pr-0">
              <img :src="this.currentPoint.url" width="100%" alt="" />
              <div class="row row-categorias mt-3" style="border: 0px;">
                <div
                  name="descripcion"
                  class="text-center col-3 mt-2 celda-categoria mb-2"
                >
                  <i
                    style="font-size: 20px;"
                    id="descripcion"
                    @click="selectCategory($event, 'pointCat')"
                    :class="pointCat === 'descripcion' ? 'active' : ''"
                    class="ra ra-scroll-unfurled "
                  ></i>
                </div>
                <div
                  name="inventario"
                  class="text-center col-4 mt-2 celda-categoria mb-2"
                >
                  <i
                    style="font-size: 20px;"
                    id="inventario"
                    @click="selectCategory($event, 'pointCat')"
                    :class="pointCat === 'inventario' ? 'active' : ''"
                    class="fa fa-briefcase"
                  ></i>
                </div>
              </div>
            </div>

            <div class="col-7 px-0" style="font-size: 14px;">
              <ul>
                <li>
                  {{ this.currentPoint.nombre }} ({{ this.currentPoint.type }})
                </li>
                <li>
                  <b-form-checkbox
                    id="checkbox-1"
                    v-model="currentPoint.movilidad"
                    name="checkbox-1"
                    value="Inmovil"
                    unchecked-value="Movil"
                    @change="uploadToDb"
                  >
                    {{ this.currentPoint.movilidad }}
                  </b-form-checkbox>
                </li>
              </ul>
              <button class="btn-merp btn" @click="editPoint('edit')">
                Editar
              </button>
              <button
                :disabled="btnDisabled"
                class="btn-merp btn"
                @click="ambientPoint"
              >
                Activar punto
              </button>
              <!-- <div>
                <button @click="priceCounter('resta')" class="btn-merp btn">
                  -
                </button>
                {{ this.percPrice }}%
                <button @click="priceCounter('suma')" class="btn-merp btn">
                  +
                </button>
              </div> -->
            </div>
          </div>
          <div v-if="pointCat === 'descripcion'">
            <p>
              {{ this.currentPoint.desc }}
            </p>
          </div>
          <div v-if="pointCat === 'inventario'">
            <sidebar-inventario
              type="point"
              :pnj="currentPnj"
              :key="currentPoint"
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
import UploadPoint from "~/components/sidebar-upload-point.vue";
import SidebarInventario from "~/components/sidebar-inventario.vue";
import * as firebase from "firebase/app";
import "firebase/storage";
import "firebase/database";

export default {
  data() {
    return {
      btnDisabled: false,
      carrito: "",
      percPrice: 0
    };
  },
  props: [
    "selectElement",
    "editPoint",
    "puntos",
    "currentPoint",
    "handleModal",
    "selectCategory",
    "mapas",
    "currentMap",
    "modePoint",
    "pointCat",
    "aventuraTitle"
  ],
  methods: {
    priceCounter(param) {
      if (param === "suma" && this.percPrice !== 100) {
        this.percPrice = this.percPrice + 10;
      }
      if (param === "resta" && this.percPrice !== -90) {
        this.percPrice = this.percPrice - 10;
      }
    },
    editPrice(value) {
      if (this.carrito) {
        let carrito = this.carrito;
        let multiplicador = 1;
        if (value > 0) {
          multiplicador = value / 100 + 1;
        }
        if (value < 0) {
          multiplicador = Math.abs(value) / 100;
        }
        carrito.forEach(function(el, index) {
          el.precio * multiplicador;
        });
        this.carrito = carrito;
      }
    },
    uploadToDb() {
      console.log("holas");
      firebase
        .database()
        .ref(
          `/Aventuras/${this.aventuraTitle}/mapas/${this.currentMap}/puntos/${this.currentPoint.nombre}/movilidad`
        )
        .set(this.currentPoint.movilidad);
    },
    ambientPoint() {
      if (this.currentPoint.currentSound) {
        firebase
          .database()
          .ref(`/Ambient/currentSound`)
          .set(this.currentPoint.currentSound);
      }
      if (this.currentPoint.currentImage) {
        firebase
          .database()
          .ref(`/Ambient/currentImage`)
          .set(this.currentPoint.currentImage);
      }
      this.editPrice(this.percPrice);
      console.log(this.carrito);
      firebase
        .database()
        .ref(`/Dj/carrito`)
        .set(this.carrito);
      firebase
        .database()
        .ref(`/Ambient/currentSale`)
        .set(this.currentPoint.nombre);
      // this.btnDisabled = true;
    }
  },
  watch: {
    currentPoint(newValue, oldValue) {
      this.btnDisabled = false;
    }
  },
  components: {
    UploadPoint,
    SidebarInventario
  },
  created() {
    this.btnDisabled = false;
    let ref = firebase
      .database()
      .ref(
        `/Aventuras/${this.$store.getters.getAventura}/mapas/${this.currentMap}/puntos/${this.currentPoint.nombre}/inventario`
      );
    ref.on("value", snapshot => {
      const carrito = snapshot.val();
      this.carrito = carrito;
    });
  }
};
</script>

<style></style>
