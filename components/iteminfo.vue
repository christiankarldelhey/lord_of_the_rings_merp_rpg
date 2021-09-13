<template>
  <div class="row" v-if="item !== '' || item !== undefined">
    <div class="col-2 pl-0 text-center">
      <img :src="`${item.url}`" height="195" alt="" />
    </div>
    <div class="col-10">
      <div class="row">
        <div class="col-10">
          <h5>
            {{ item.name }}&nbsp;({{
              item.categoria != "Arma" && item.categoria != "Armadura"
                ? item.categoria
                : item.habilidad
            }})
            <span
              v-if="
                item.categoria === 'Bebida' ||
                  item.categoria === 'Alimento' ||
                  item.categoria === 'Hierba'
              "
            >
              &nbsp;{{ item.noconsumidas }}/{{ item.raciones }} raciones
            </span>
            <span
              style="font-size:16px; font-style: italic;"
              v-if="this.currentInventario[0] !== 'Inventario general'"
            >
              - {{ this.currentInventario[1] }} ({{
                this.currentInventario[0]
              }})
            </span>
            <template v-if="!this.modal">
              <button
                type="button"
                class="btn btn-link"
                style="color: white;"
                @click="editItem('edit')"
              >
                <i class="fa fa-pencil"></i>
              </button>
              <button
                type="button"
                class="btn btn-link"
                style="color: white;"
                @click="editItem('delete')"
              >
                <i class="fa fa-times"></i>
              </button>
            </template>
          </h5>
        </div>
        <div class="col-2">
          <div
            v-if="showFooter && user === 'Dj'"
            @click="closeFooter"
            class="text-right"
          >
            <i style="font-size: 28px" class="fa fa-chevron-down pt-2"></i>
          </div>
          <div v-if="this.modal">
            <span v-if="Math.trunc(this.precio) != 0"
              >{{ Math.trunc(this.precio) }}mo</span
            >
            <span v-if="getCoinType(2) != 0">{{ getCoinType(2) }}mp</span>
            <span v-if="getCoinType(3) != 0">{{ getCoinType(3) }}mb</span>
            <span v-if="getCoinType(4) != 0">{{ getCoinType(4) }}mc</span>
            <span v-if="getCoinType(5) != 0">{{ getCoinType(5) }}me</span>
          </div>
        </div>
        <template v-if="item.categoria !== 'Dinero'">
          <div
            class="col-4 item-description overflow-ellipsis"
            v-b-popover.click.right="`${item.description}`"
          >
            <p v-if="item.description !== ''">
              {{ item.description }}
            </p>
            <p v-else>
              Ítem sin descripción.
            </p>
          </div>
          <div class="col-3 px-0">
            <ul>
              <li>
                Precio: {{ item.cantMonedas }} {{ item.moneda }}
                <small v-if="this.user === 'Dj'"
                  >({{ (item.precio * 4000).toFixed(0) }} e)</small
                >
              </li>
              <li>Peso: {{ item.kg }} kg</li>
              <!-- <li>Es Muy facil de conseguir</li> -->
              <li v-if="item.region === true || item.region !== 'todas'">
                Origen: {{ item.region }}
              </li>
              <li v-if="item.disponibilidad">
                Disponibilidad: {{ item.disponibilidad }}
              </li>
            </ul>
          </div>
          <div class="col-3">
            <ul>
              <li v-if="item.bon && item.bon !== 0">
                {{ item.bon }} en {{ item.habilidad }}
              </li>
              <li v-if="item.bon2 && item.bon2 !== 0">
                {{ item.bon2 }} en {{ item.habilidad2 }}
              </li>
              <template v-if="item.categoria === 'Arma'">
                <li>Limite de pifia: {{ item["limite pifia"] }}</li>
                <li>Critico primario: {{ item["critico primario"] }}</li>
                <li v-if="item['critico secundario']">
                  Critico secundario: {{ item["critico secundario"] }}
                </li>
                <li v-if="item.alcance">Alcance: {{ item.alcance }}</li>
              </template>
            </ul>
          </div>
          <div class="col-2 pl-0">
            <button
              @click="buyItems"
              v-if="this.modal && this.user != 'Dj'"
              class="btn btn-merp px-4 mt-4"
            >
              Comprar
            </button>
            <button
              @click="resetCarrito"
              v-if="this.modal && this.user != 'Dj'"
              class="btn btn-merp px-4 mt-4"
            >
              Reiniciar
            </button>
          </div>
        </template>

        <template v-if="item.categoria === 'Dinero'">
          <div class="col-2 pl-0 pr-2 mt-3">
            <div class="form-group mb-1">
              <div class="input-group">
                <input
                  type="number"
                  @change="changeMoney($event, 'mo')"
                  :value="item.mo"
                  class="form-control mt-3 mx-2"
                  name="field_id"
                  id="field_id"
                />
                <span class="input-group-addon">
                  <img src="~/static/img/mo-2.png" width="70" />
                </span>
              </div>
            </div>
            <p class="mt-0 float-right">Monedas de oro</p>
          </div>
          <div class="col-2 pl-0 pr-2 mt-3">
            <div class="form-group mb-1">
              <div class="input-group">
                <input
                  type="number"
                  @change="changeMoney($event, 'mp')"
                  :value="item.mp"
                  class="form-control mt-3 mx-2"
                  name="field_id"
                  id="field_id"
                />
                <span class="input-group-addon">
                  <img src="~/static/img/mp-2.png" width="70" />
                </span>
              </div>
            </div>
            <p class="mt-0 float-right">Monedas de plata</p>
          </div>
          <div class="col-2 pl-0 pr-2 mt-3">
            <div class="form-group mb-1">
              <div class="input-group">
                <input
                  type="number"
                  @change="changeMoney($event, 'mb')"
                  :value="item.mb"
                  class="form-control mt-3 mx-2"
                  name="field_id"
                  id="field_id"
                />
                <span class="input-group-addon">
                  <img src="~/static/img/mb-2.png" width="70" />
                </span>
              </div>
            </div>
            <p class="mt-0 float-right">Monedas de bronce</p>
          </div>
          <div class="col-2 pl-0 pr-2 mt-3">
            <div class="form-group mb-1">
              <div class="input-group">
                <input
                  type="number"
                  @change="changeMoney($event, 'mc')"
                  :value="item.mc"
                  class="form-control mt-3 mx-2"
                  name="field_id"
                  id="field_id"
                />
                <span class="input-group-addon">
                  <img src="~/static/img/mc-2.png" width="70" />
                </span>
              </div>
            </div>
            <p class="mt-0 float-right">Monedas de cobre</p>
          </div>
          <div class="col-2 pl-0 pr-2 mt-3">
            <div class="form-group mb-1">
              <div class="input-group">
                <input
                  type="number"
                  @change="changeMoney($event, 'me')"
                  :value="item.me"
                  class="form-control mt-3 mx-2"
                  name="field_id"
                  id="field_id"
                />
                <span class="input-group-addon">
                  <img src="~/static/img/me-2.png" width="70" />
                </span>
              </div>
            </div>
            <p class="mt-0 float-right">Monedas de estaño</p>
          </div>
        </template>
      </div>
    </div>
    <b-modal
      :title="
        `${this.item.name ? this.item.name : 'Nuevo item'} de ${
          this.currentInventario[1]
        }`
      "
      id="my-modal"
      hide-footer
    >
      <upload-form
        :user="user"
        :mode="this.mode"
        :selectedItem="this.item"
        :handleModal="handleModal"
      >
      </upload-form>
    </b-modal>
  </div>
</template>

<script>
import * as firebase from "firebase/app";
import "firebase/storage";
import "firebase/database";
import UploadForm from "~/components/uploadform.vue";

export default {
  data() {
    return {
      showFooter: true,
      currentInventario: ["Inventario general", "Inventario general"],
      user: "",
      item: "",
      inventory: "",
      mode: ""
    };
  },
  components: {
    UploadForm
  },
  props: ["modal", "precio", "carrito", "resetCarrito"],
  methods: {
    //Le dice al modal que se abra o cierra
    handleModal(mode) {
      if (mode === "show") {
        this.$bvModal.show("my-modal");
      } else {
        this.$bvModal.hide("my-modal");
      }
    },
    closeFooter() {
      this.showFooter = false;
      firebase
        .database()
        .ref(`Dj/showFooter`)
        .set(false);
    },
    buyItems() {
      let carrito = this.carrito;
      if (this.carrito) {
        carrito.forEach(function(prod, index) {
          prod.id = Math.floor(new Date().getTime() + Math.random() + index);
          prod.slotid = 0;
        });
        let newState = this.inventory;
        newState = newState.concat(carrito);
        // console.log(carrito, this.inventory);
        // console.log(newState);
        let dinero = newState.filter(i => i.categoria === "Dinero")[0];
        let index = newState.indexOf(dinero);
        console.log("dinero e index", dinero, index);
        let monederoPj = parseFloat(
          dinero.mo.toString() +
            "." +
            dinero.mp.toString() +
            dinero.mb.toString() +
            dinero.mc.toString() +
            dinero.me.toString()
        ).toFixed(4);
        console.log(monederoPj);
        if (parseFloat(this.precio) > parseFloat(monederoPj)) {
          alert("No te alcanza el dinero para comprar estos articulos!");
          return;
        }
        monederoPj = (monederoPj - this.precio).toFixed(4);
        console.log("res final", monederoPj);
        newState[index].mo = Math.trunc(monederoPj);
        newState[index].mp = this.getCoinType(2);
        newState[index].mb = this.getCoinType(3);
        newState[index].mc = this.getCoinType(4);
        newState[index].me = this.getCoinType(5);
        //Subo el nuevo inventario
        if (this.user === "Dj") {
          firebase
            .database()
            .ref(`Dj/inventario`)
            .set(newState);
        } else {
          firebase
            .database()
            .ref(`pjs/${this.user}/inventario`)
            .set(newState);
        }
        this.resetCarrito();
      }
    },
    getCoinType(pos) {
      let decimalsOnly = (this.precio - Math.trunc(this.precio)).toFixed(4);
      return decimalsOnly.toString().substr(pos, 1);
    },
    editItem(mode) {
      console.log("edits", mode);
      //debugger;
      let user = this.user;
      if (user === "Dj") {
        firebase
          .database()
          .ref(`Dj/itemEditMode`)
          .set(mode);
        this.handleModal("show");
      }
      //Si esta tocando dentro del equipo puesto
      if (user != "Dj" && mode < 24 && !this.selectedItem) {
        return;
      } else {
        firebase
          .database()
          .ref(`pjs/${user}/itemEditMode`)
          .set(mode);
        this.handleModal("show");
      }
    },
    changeMoney(e, moneda) {
      console.log("newValue", e.target.value);
      //Cambio los valores del item y del selecteditem
      let newValue = e.target.value;
      this.item[moneda] = newValue;
      if (this.user === "Dj") {
        firebase
          .database()
          .ref(`Dj/itemSelected`)
          .set(this.item);
      } else {
        firebase
          .database()
          .ref(`pjs/${this.user}/itemSelected`)
          .set(this.item);
      }
      //Modifico el inventario general
      let newState = this.inventory;
      let item = newState.filter(item => item.categoria === "Dinero");
      let indexItem = this.inventory.indexOf(item[0]);
      newState[indexItem][moneda] = newValue;
      this.inventory = newState;
      if (this.user === "Dj") {
        firebase
          .database()
          .ref(`Dj/inventario`)
          .set(newState);
      } else {
        firebase
          .database()
          .ref(`pjs/${this.user}/inventario`)
          .set(newState);
      }
    }
  },
  watch: {
    //Se es un item nuevo
    mode: function(newValue, oldValue) {
      if (!isNaN(parseInt(newValue))) {
        this.editItem(newValue);
      }
    }
  },
  created() {
    this.user = this.$store.getters.getPj;
    if (this.user === "Dj") {
      let ref = firebase.database().ref(`Dj/`);
      ref.on("value", snapshot => {
        const pj = snapshot.val();
        this.currentInventario = pj.currentInventario;
        this.mode = pj.itemEditMode;
        this.item = pj.itemSelected;
        this.inventory = pj.inventario;
        this.showFooter = pj.showFooter;
      });
    } else {
      let ref2 = firebase.database().ref(`pjs/${this.$store.getters.getPj}`);
      ref2.on("value", snapshot => {
        const pj = snapshot.val();
        this.item = pj.itemSelected;
        this.mode = pj.itemEditMode;
        this.inventory = pj.inventario;
      });
    }
  }
};
</script>

<style lang="css" scoped></style>
