<template>
  <div>
    <div class="container">
      <div class="row mt-2">
        <div class="col-3">
          <span style="font-size:24px; padding-top:5px;">{{
            this.inputVal
          }}</span>
        </div>
        <div class="col-4">
          <b-button-group>
            <b-button @click="changeOperator('+')">+</b-button>
            <b-button @click="changeOperator('-')">-</b-button>
          </b-button-group>
        </div>
        <div class="col-5">
          <div class="form-group py-0 mb-0">
            <input
              autofocus
              name="habilidades"
              id="currentPv"
              type="number"
              v-model="calcValue"
              class="form-control"
            />
          </div>
        </div>
      </div>
      <div class="row mt-4">
        <div class="col-7">
          <span style="font-size:22px">{{ this.operationString }}</span>
        </div>
        <div class="col-5">
          <span style="font-size:22px">{{ this.result }}</span>
        </div>
      </div>
      <div class="row mt-3 mb-2">
        <div class="col-12 text-right ">
          <button
            @click="aceptPopover(inputData[0], inputData[1], result)"
            class="btn btn-merp"
          >
            Aceptar
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      operationString: "",
      result: "",
      operator: "-",
      calcValue: 0
    };
  },
  props: ["inputVal", "aceptPopover", "inputData"],
  methods: {
    changeOperator(op) {
      this.operator = op;
      this.getString(op);
    },
    getString(op) {
      if (op === "-") {
        this.result = parseInt(this.inputVal) - parseInt(this.calcValue);
      }
      if (op === "+") {
        this.result = parseInt(this.inputVal) + parseInt(this.calcValue);
      }
      this.operationString =
        this.inputVal + " " + this.operator + " " + this.calcValue + " = ";
    }
  },
  created() {
    this.result = this.inputVal;
    this.getString();
  },
  watch: {
    calcValue(newValue, oldValue) {
      if (newValue === NaN) {
        this.calcValue = 0;
      }
      this.getString(this.operator);
    }
  }
};
</script>

<style></style>
