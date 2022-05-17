<template>
  <div>
    <h2 class="pt-0">Define tus características</h2>
    <section v-if="caracs" class="pt-2">
      <p class="text">
        Sos un {{ selectedProf.name }} de la raza de {{ selectedRace.name }} y
        tu característica principal es la {{ descriptions[ppalChar] }} ({{
          ppalChar.toUpperCase()
        }}). <br />Por favor ingresá los numeros que elegiste para cada
        característica:
      </p>
      <div>
        <div>
          <div class="row">
            <div class="col-4 celda-rows-tabla py-2">
              <p>Nombre</p>
            </div>
            <div class="col-4 celda-rows-tabla py-2">
              <p>Valor</p>
            </div>
            <div class="col-2 celda-rows-tabla py-2">
              <p>Bonificación</p>
            </div>
            <div class="col-1 celda-rows-tabla py-2">
              <p>Raza</p>
            </div>
            <div class="col-1 celda-rows-tabla py-2">
              <p>Total</p>
            </div>
          </div>
          <div v-for="(char, i) in caracs" :key="i">
            <div
              class="row rows-tabla"
              :class="char.name === ppalChar ? 'ppal' : 'normal'"
            >
              <div class="col-4 celda-rows-tabla py-1">
                <span>{{ char.name.toUpperCase() }}</span> <br />
                <i> {{ descriptions[char.name] }}</i>
              </div>
              <div class="col-4 celda-rows-tabla py-2">
                <div class="row">
                  <div class="form-group pb-0 mb-0 col-6">
                    <input
                      name="f"
                      type="number"
                      min="0"
                      v-model="char.descripcion"
                      class="form-control"
                    />
                  </div>
                  <div
                    @click="char.descripcion = 90"
                    class="col-6"
                    v-if="char.name === ppalChar"
                  >
                    <button class="btn btn-merp">
                      Cambiar a 90
                    </button>
                  </div>
                </div>
              </div>
              <div class="col-2 celda-rows-tabla pt-3">
                <p>{{ getNormal(i, char.descripcion) }}</p>
              </div>
              <div class="col-1 celda-rows-tabla pt-3">
                <p>{{ char.racial }}</p>
              </div>
              <div class="col-1 celda-rows-tabla pt-3">
                <p>{{ getTotal(i, char) }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="text-right pt-4">
        <button @click="getCharsInfo(caracs)" class="ml-0 btn btn-merp-raza">
          SEGUIR >
        </button>
      </div>
    </section>
  </div>
</template>

<script>
export default {
  data() {
    return {
      ppalChar: "fue",
      caracs: false,
      descriptions: {
        fue: "Fuerza",
        agi: "Agilidad",
        con: "Constitución",
        pre: "Presencia",
        int: "Inteligencia",
        i: "Intuición",
        apa: "Apariencia"
      }
    };
  },
  props: ["selectedProf", "selectedRace", "getCharsInfo"],
  methods: {
    getData() {
      let caracs = this.selectedRace.caracs;
      let arrayCaracs = [];
      Object.keys(caracs).forEach(carac => {
        let newObj = {
          carac1: "",
          carac2: "",
          caracTotal: "",
          cat: "Caracteristica",
          descripcion: 0,
          esp: "",
          final: "",
          name: carac,
          normal: 0,
          obj: "",
          prof: "",
          racial: caracs[carac],
          total: caracs[carac]
        };
        arrayCaracs.push(newObj);
      });
      this.caracs = arrayCaracs;
    },
    getNormal(i, val) {
      let result;
      let valor = parseInt(val);
      if (valor <= 1) {
        result = -25;
      }
      if (valor === undefined) {
        result = 0;
      }
      if (valor === 2) {
        result = -20;
      }
      if (valor >= 3 && valor <= 4) {
        result = -15;
      }
      if (valor >= 5 && valor <= 9) {
        result = -10;
      }
      if (valor >= 10 && valor <= 24) {
        result = -5;
      }
      if (valor >= 25 && valor <= 64) {
        result = 0;
      }
      if (valor >= 65 && valor <= 74) {
        result = 2;
      }
      if (valor >= 75 && valor <= 89) {
        result = 5;
      }
      if (valor >= 90 && valor <= 94) {
        result = 10;
      }
      if (valor >= 95 && valor <= 97) {
        result = 15;
      }
      if (valor >= 98 && valor <= 99) {
        result = 20;
      }
      if (valor === 100) {
        result = 25;
      }
      if (valor === 101) {
        result = 30;
      }
      if (valor >= 102) {
        result = 35;
      }
      this.caracs[i].normal = result;
      return result;
    },
    getTotal(i, char) {
      let result = char.normal + char.racial;
      this.caracs[i].total = result;
      return result;
    }
  },
  created() {
    this.getData();
    this.ppalChar = this.selectedProf["Característica Principal"];
  }
};
</script>

<style lang="css">
.ppal {
  color: #d4af37 !important;
}
.text {
  font-size: 20px;
}
</style>
