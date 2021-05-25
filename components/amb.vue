<template>
  <div ref="zoomer" class="background-stone" style="height:calc(100vh - 56px);">
    <panZoom
      style="width: 100%; height: 100%; border: solid 0px silver;"
      ref="panZoomItem"
    >
      <img style="width:100%;" :src="imageList[currentImage]" alt="" />
    </panZoom>
  </div>
</template>

<script>
import * as firebase from "firebase/app";
import "firebase/storage";
import "firebase/database";
import panZoom from "vue-panzoom";

export default {
  data() {
    return {
      currentImage: "",
      imageList: {},
      newImgName: "",
      newImgUrl: ""
    };
  },
  created() {
    this.user = this.$store.getters.getPj;
    let ref = firebase.database().ref(`/Ambient/`);
    ref.on("value", snapshot => {
      const amb = snapshot.val();
      this.currentImage = amb.currentImage;
      this.imageList = amb.imageList;
    });
  }
};
</script>

<style lang="css" scoped></style>
