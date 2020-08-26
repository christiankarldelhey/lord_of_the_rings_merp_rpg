<template>
    <div>
        <a 
        class="navbar-brand ojo navbar-brand"
        @click="sleep"
        >
            <img 
            v-if="pj.despierto === true"
            src="~/static/img/ojo2.svg" width="30" alt="" />
            <img 
            v-if="pj.despierto === false"
            src="~/static/img/sleep.svg" width="30" alt="" />
        </a>
        <a class="navbar-brand navbar-brand"
        v-b-popover.hover.bottom="'Estás cansado'" variant="primary"
        >
            <i class="fa fa-moon-o" aria-hidden="true" id="sueño"></i>
            <span><strong>!</strong></span>
        </a>
        <a 
        v-if="this.pj.currentPv < this.pj.totalPv"
        class="navbar-brand navbar-brand" 
        v-b-popover.hover.bottom="'Estás herido'" variant="primary">
            <i class="ra ra-water-drop" id='herido' aria-hidden="true" style="color: red"></i>
            <span v-if="(this.pj.currentPv * 2) < this.pj.totalPv"><strong>!</strong></span>
        </a>
        <!-- <a 
        v-if="this.pj.currentPv < this.pj.totalPv"
        class="navbar-brand navbar-brand" 
        v-b-popover.hover.top="'Estás herido'" variant="primary">
            <i class="ra ra-water-drop" id='herido' aria-hidden="true" style="color: red"></i>
            <span v-if="(this.pj.currentPv * 2) < this.pj.totalPv"><strong>!</strong></span>
        </a> -->

     </div>

</template>

<script>
import * as firebase from 'firebase/app';
import 'firebase/storage';  
import 'firebase/database';

export default {
    props: [ 
    ],

    data() {
    return {
        pj: '',
        date: '',
        oscuridad: false,
    };
    },
    methods: {
    sleep(){
        this.pj.despierto = !this.pj.despierto;
        this.oscuridad = !this.oscuridad;
        firebase.database().ref(`/${this.$store.getters.getPj}/despierto`).set(this.pj.despierto);
        console.log('DATA SAVED');
        let fecha
        fecha = this.date
        let consumidos = this.pj.consumidos
        let item = {}

        if (this.pj.despierto === false) {
        item.categoria = 'dormir'
        item.inicio = fecha
        console.log(item)
        consumidos = [...consumidos, item]
        this.pj.consumidos = consumidos
        }
        if (this.pj.despierto === true) {
        let dormirItem = consumidos[consumidos.length - 1]
        dormirItem.final = fecha
        dormirItem.duracion = (fecha - dormirItem.inicio)/3600000
        consumidos[consumidos.length - 1] = dormirItem
        this.pj.consumidos = consumidos
        firebase.database().ref(`/${this.$store.getters.getPj}/consumidos`).set(consumidos);
        console.log('DATA SAVED');
        }
        }
    },
    watch: {
        oscuridad(newValue, oldValue) {
            if (newValue === false) {
            let elementErase = document.getElementById("__nuxt")
            elementErase.classList.remove("active");
            }
            if (newValue === true) {
            let elementSelected = document.getElementById("__nuxt")
            elementSelected.classList.add("active");
            }
            
            
        }
    },
    components: {

    },
    created(){
        let ref = firebase.database().ref(`/${this.$store.getters.getPj}`);
        ref.on('value', snapshot => {
        const pj = snapshot.val();
        this.pj = pj
        })
        let ref2 = firebase.database().ref(`/Clima`);
        ref2.on('value', snapshot => {
        const clima = snapshot.val();
        this.date = clima.startDate
        })
    }
    
}

</script>

<style scoped>

</style>