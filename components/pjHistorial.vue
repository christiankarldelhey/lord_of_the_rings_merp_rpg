<template>
  <div v-if="logos && habilidades">
    <carousel
      @changeSlide="getSlide"
      :cat="opcion"
      :data="this[opcion]"
    ></carousel>
    <div
      v-if="opcion === 'capEsp' && capEsp[slide].categoria === 'capBon'"
      class="col-12"
    >
      <div class="row">
        <div class="col-4"></div>
        <div class="col-1">
          <span>Grado</span>
        </div>
        <div class="col-2">
          <span>Caracteristicas</span>
        </div>
        <div class="col-1">
          <span>Profesión</span>
        </div>
        <div class="col-1">
          <span>Objeto</span>
        </div>
        <div class="col-1">
          <span>ESPECIAL</span>
        </div>
        <div class="col-2">
          <span>Final</span>
        </div>
      </div>
      <div
        v-for="(hab, i) in capEsp[slide].habilidad"
        :key="i"
        class="row px-3 pj-habilidad rows-tabla"
      >
        <div class="col-4 celda-rows-tabla py-4 pl-4">
          <div class="row">
            <div class="col-10">
              <p>
                <i :class="'ra ' + logos[0][hab]" style="font-size: 28px;"></i>
                &nbsp;&nbsp;{{ hab }}
              </p>
            </div>
            <div class="col-2"></div>
          </div>
        </div>
        <div class="col-1 celda-rows-tabla py-2">
          <div class="row">
            <div class="col-6 pr-0 py-3">
              <span>{{ getHab(hab, "normal") }} </span>
            </div>
            <div class="col-6 px-0 pt-1"></div>
          </div>
        </div>
        <div class="col-1 celda-rows-tabla py-4">
          <span class="text-right" style="font-size: 16px;">
            {{ getHab(hab, "carac1") }}/{{ getHab(hab, "carac2") }}</span
          >
        </div>
        <div class="col-1 celda-rows-tabla py-4">
          <span>{{ getHab(hab, "caracTotal") }} </span>
        </div>
        <div class="col-1 celda-rows-tabla py-4">{{ getHab(hab, "prof") }}</div>
        <div class="col-1 celda-rows-tabla py-4"><!----></div>
        <div class="col-1 celda-rows-tabla py-4 golden">
          +{{ capEsp[slide].bon }}
        </div>
        <div class="col-2 celda-rows-tabla py-4 total pr-5">
          <strong>{{ getHab(hab, "total") + capEsp[slide].bon }}</strong>
          <strong class=" float-right">{{ getHab(hab, "final") }}</strong>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import * as firebase from "firebase/app";
import "firebase/storage";
import "firebase/database";
import Carousel from "~/components/carousel.vue";
import capEsp from "~/store/capEsp.json";

export default {
  data() {
    return {
      slide: 0,
      capEsp: capEsp,
      objEsp: [
        {
          name: "Objetos especiales",
          desc: "",
          img:
            "https://firebasestorage.googleapis.com/v0/b/merp-vue.appspot.com/o/Historial%2Fgaladriel.jpg?alt=media&token=8bc5e057-430d-47f8-a03d-e27e5c82e4e5",
          categoria: "objEsp",
          options: ["Oestron"]
        }
      ],
      idioma: [
        {
          name: "Idiomas",
          desc: "Se aprende un idioma hasta grado 5",
          img:
            "https://firebasestorage.googleapis.com/v0/b/merp-vue.appspot.com/o/Historial%2Fidiomas.jpg?alt=media&token=da685cfe-4f3f-4d70-866a-1d83a2e1c40d",
          categoria: "idioma",
          options: ["Oestron"]
        }
      ],
      carac: [
        {
          name: "Incremento de caracteristicas",
          desc:
            "Se incrementa una caracteristica en 2 o se incrementan 3 caracteristicas en 1",
          img:
            "https://firebasestorage.googleapis.com/v0/b/merp-vue.appspot.com/o/Historial%2Flucha.jpg?alt=media&token=ba9bd527-8b38-4791-8790-334c83b8f8db",
          categoria: "carac",
          options: ["fue, agi, i, int, con, pre, apa"]
        }
      ]
    };
  },
  methods: {
    getHab(hab, type) {
      return this.habilidades.filter(item => item.name === hab)[0][type];
    },
    getSlide(slide) {
      this.slide = slide;
    }
  },
  props: ["opcion", "habilidades", "logos"]
};
</script>

<style lang="css"></style>
