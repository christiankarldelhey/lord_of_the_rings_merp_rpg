<template>
  <div>
    <h2 class="pt-0">{{ raza.name }}</h2>
    <p v-if="raza.desc" class="text" v-html="raza.desc"></p>
  </div>
</template>

<script>
export default {
  data() {
    return {};
  },
  props: ["raza"]
};
</script>

<style lang="css" scoped>
.text {
  font-size: 18px;
}
</style>
