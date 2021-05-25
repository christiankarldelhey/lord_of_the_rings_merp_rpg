<template>
  <div>
    <amb> </amb>
  </div>
</template>

<script>
import * as firebase from "firebase/app";
import "firebase/storage";
import "firebase/database";
import Amb from "~/components/amb.vue";

export default {
  layout: "dashboard",
  data() {
    return {};
  },
  created() {},
  components: {
    Amb
  }
};
</script>

<style lang="scss" scoped></style>
