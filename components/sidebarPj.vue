<template>
        <div 
        v-if="this.habilidades !== '' && this.habilidades !== null && this.$store.getters.getPj !== 'Dj'"
        class="pj-info">
            <p class="PJ-stats">
                <i class="fa fa-heart" style="color: red;"> </i>
                {{this.currentPv}}/{{this.totalPv}}
                <i class="pl-2 fa fa-shield"></i>
                {{this.getValue('Bonificación Defensiva')}} BD
                <i class="pl-2 fa fa-leaf" style="color: green;"></i>
                {{this.vitalidad}}
            </p>
            <!-- <p class="monedas mt-3 mb-2">
                <img class="pr-1" width="23" src="~/static/img/mo-2.png" alt="" />22 <img class="pr-1" width="23" src="~/static/img/mp-2.png" alt="" />56
                <img class="pr-1" width="23" src="~/static/img/mb-2.png" alt="" />28 <img class="pr-1" width="23" src="~/static/img/mc-2.png" alt="" />32
                <img class="pr-1" width="23" src="~/static/img/me-2.png" alt="" />47
            </p> -->
            <p style="font-size: 15px; padding-top:10px;">{{this.user}}, <i>{{this.getData('Profesion')}}</i></p>
            <p>{{this.getData('Raza')}}</p>
            <p class="mb-2">Experiencia {{this.getData('Experiencia')}}</p>
            <div 
            v-for="(it, i) in (this.habilidades.filter((item) => item.cat === 'Caracteristica'))" 
            class="row"
            :key="i"
            >
                <div class="col-4 pr-0"><span>{{it.name}}</span></div>
                <div class="col-8 px-0"><strong>+{{it.total}}</strong></div>
            </div>
        </div>

</template>
<script>
import * as firebase from 'firebase/app';
import 'firebase/storage';  
import 'firebase/database';

export default {
    data() {
        return {
            user: '',
            habilidades: '',
            currentPlayer: '',
            currentPv: null,
            totalPv: null,
            vitalidad: 0,
        }
    },
    methods: {
    getData(habilidad){
    if (this.habilidades) {
    if (habilidad !== 'Total vida'){
      let filtered = this.habilidades.filter((item) => item.name === habilidad)
      return filtered[0].descripcion
    }
    if (habilidad === 'Total vida'){
      let filtered = this.habilidades.filter((item) => item.name === 'Puntos de vida')
      return filtered[0].normal
    }
    }
  },
    getValue(habilidad){
    console.log(this.habilidades)
    let filtered = this.habilidades.filter((item) => item.name === habilidad)
    console.log(filtered)
    return filtered[0].total + filtered[0].obj
  }
    },
    created () {
        this.user = this.$store.getters.getPj;
        let ref = firebase.database().ref(`/${this.$store.getters.getPj}`);
        ref.on('value', snapshot => {
        const pj = snapshot.val();
        this.habilidades = pj.habilidades;
        this.currentPv = pj.currentPv;
        this.totalPv = pj.totalPv;
        this.vitalidad = pj.vitalidad.total;
        console.log(pj.habilidades)
        })
        let ref2 = firebase.database().ref(`/NanAnduin/currentPlayer`);
        ref2.on('value', snapshot => {
        const currentPlayer = snapshot.val();
        this.currentPlayer = currentPlayer;
        })
        
    },

}
</script>