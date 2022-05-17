<template>
  <div>
    <h1 class="pt-2">Crea tu personaje: Raza y Profesión</h1>
    <section class="pt-5">
      <div>
        <h2>
          1. Elige tu raza:
          <i v-if="selectedRace">{{ selectedRace.name }}</i>
        </h2>
        <p style="font-size:20px;">
          En Tierra Media hay 26 razas para elegir. Las razas principales son
          las de enanos, elfos, hobbits y humanos.
        </p>
        <button @click="selectCategory('raza')" class="ml-0 btn btn-merp-raza">
          Elegí tu raza
        </button>
      </div>
    </section>
    <section class="pt-5">
      <div>
        <h2>
          2. Elige tu profesión:
          <i v-if="selectedProf">{{ selectedProf.name }}</i>
        </h2>
        <p style="font-size:20px;">
          En Tierra Media hay 26 razas para elegir. Las razas principales son
          las de enanos, elfos, hobbits y humanos.
        </p>
        <button
          @click="selectCategory('profesion')"
          class="ml-0 btn btn-merp-raza"
        >
          Elegí tu Profesión
        </button>
      </div>
      <div class="text-right pt-4" @click="nextStep">
        <button class="ml-0 btn btn-merp-raza">
          SEGUIR >
        </button>
      </div>
    </section>
  </div>
</template>

<script>
export default {
  data() {
    return {};
  },
  props: ["selectCategory", "selectedProf", "selectedRace", "nextStep"],
  methods: {}
};
</script>

<style lang="css"></style>
