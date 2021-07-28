<template>
  <div class="modal-body">
    <form class="">
      <template v-if="categoria === 'Informacion'">
        <div class="form-group pt-2">
          <label for="name" class="">Puntos actuales de vida</label>
          <input
            name="descripcion"
            :id="i"
            placeholder="description"
            type="text"
            class="form-control"
            v-model="currentPv"
          />
        </div>
        <div class="form-group pt-2">
          <label for="name" class="">Puntos totales de vida</label>
          <input
            name="descripcion"
            :id="i"
            placeholder="description"
            type="text"
            class="form-control"
            v-model="totalPv"
          />
        </div>
        <div v-for="(item, i) in pj" :key="i" class="form-group pt-2">
          <label for="name" class="">{{ item.name }}</label>
          <input
            name="descripcion"
            :id="i"
            placeholder="description"
            type="text"
            class="form-control"
            @change="handleInput($event)"
            :value="item.descripcion"
          />
        </div>
      </template>
      <template v-if="categoria !== 'Informacion'">
        <div class="pt-2" v-for="(item, i) in pj" :key="i">
          <strong class=" pb-3">{{ item.name }}</strong>
          <div class="form-row">
            <div class="col-md-2">
              <div class="form-group">
                <label for="precio" class="">Grado</label>
                <input
                  name="normal"
                  :id="i"
                  placeholder=""
                  type="number"
                  class="form-control"
                  @change="handleInput($event)"
                  :value="item.normal"
                />
              </div>
            </div>
            <div class="col-md-2">
              <div class="form-group">
                <label for="precio" class="">Carac</label>
                <input
                  name="caracTotal"
                  :id="i"
                  placeholder=""
                  type="number"
                  class="form-control"
                  :value="item.caracTotal"
                  @change="handleInput($event)"
                />
              </div>
            </div>
            <div class="col-md-2">
              <div class="form-group">
                <label for="precio" class="">Prof</label>
                <input
                  name="prof"
                  :id="i"
                  placeholder=""
                  type="number"
                  class="form-control"
                  :value="item.prof"
                  @change="handleInput($event)"
                />
              </div>
            </div>
            <div class="col-md-2">
              <div class="form-group">
                <label for="precio" class="">Obj</label>
                <input
                  name="obj"
                  :id="i"
                  placeholder=""
                  type="number"
                  class="form-control"
                  :value="item.obj"
                  @change="handleInput($event)"
                />
              </div>
            </div>
            <div class="col-md-2">
              <div class="form-group">
                <label for="precio" class="">Esp</label>
                <input
                  name="esp"
                  :id="i"
                  placeholder=""
                  type="number"
                  class="form-control"
                  :value="item.esp"
                  @change="handleInput($event)"
                />
              </div>
            </div>
            <div class="col-md-2">
              <div class="form-group">
                <label for="precio" class="">Final</label>
                <input
                  name="total"
                  :id="i"
                  placeholder=""
                  type="number"
                  class="form-control"
                  :value="item.total"
                />
              </div>
            </div>
          </div>
        </div>
      </template>

      <footer id="my-modal___BV_modal_footer2_" class="modal-footer">
        <button
          @click="handleModal('hide')"
          type="button"
          class="btn btn-secondary"
        >
          Cancelar
        </button>
        <button @click="submitData" type="button" class="btn btn-primary">
          Cambiar datos
        </button>
      </footer>
    </form>
  </div>
</template>

<script>
import * as firebase from "firebase/app";
import "firebase/storage";
import "firebase/database";

export default {
  data() {
    return {
      pj: {},
      currentPv: "",
      totalPv: ""
    };
  },
  props: [
    "totalPv",
    "currentPv",
    "categoria",
    "informacion",
    "habilidades",
    "user",
    "handleModal"
  ],
  methods: {
    getTotal(item) {
      let result =
        this.toNumber(item.normal) +
        this.toNumber(item.caracTotal) +
        this.toNumber(item.prof) +
        this.toNumber(item.obj) +
        this.toNumber(item.esp);
      return parseInt(result);
    },
    toNumber(el) {
      let result = 0;
      typeof el === "string" ? (result = 0) : (result = parseInt(el));
      return result;
    },
    handleInput(event) {
      // debugger;
      let value;
      isNaN(event.target.value)
        ? (value = event.target.value)
        : (value = parseInt(event.target.value));
      let newState = this.pj;
      newState[event.target.id][event.target.name] = value;
      //Recalculo el total
      newState[event.target.id].total = this.getTotal(
        newState[event.target.id]
      );
      this.pj = Object.assign({}, this.pj, newState);
    },
    submitData() {
      let modificado = Object.keys(this.pj).map(i => this.pj[i]);
      console.log(modificado);
      let newState = { ...modificado, ...this.habilidades };
      firebase
        .database()
        .ref(`pjs/${this.user}/habilidades`)
        .set(newState);
      firebase
        .database()
        .ref(`pjs/${this.user}/currentPv`)
        .set(this.currentPv);
      firebase
        .database()
        .ref(`pjs/${this.user}/totalPv`)
        .set(this.totalPv);
      this.handleModal("hide");
    }
  },
  created() {
    //Encuentro las habilidades que voy a modificar y se las asigno al elemento pj
    let valoresAModificar = this.habilidades.filter(
      item => item.cat === this.categoria
    );
    this.pj = Object.assign({}, this.pj, valoresAModificar);
    this.currentPv = this.currentPv;
    this.totalPv = this.totalPv;
  }
};
</script>

<style lang="css" scoped></style>
