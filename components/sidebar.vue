<template>
    <div class="pj-sidebar px-3">
        <div 
        
        >
            <img v-if="user === 'Dj'" class="avatar" src="~/static/img/tom.png" alt="" />
            <img v-if="user === 'Lolindir'" class="avatar" src="~/static/img/Lolindir-1.jpg" alt="" />
            <img v-if="user === 'Biriuk'" class="avatar" src="~/static/img/Biriuk.jpg" alt="" />
            <img v-if="user === 'Soma'" class="avatar" src="~/static/img/soma.jpg" alt="" />
            <img v-if="user === 'Icaro'" class="avatar" src="~/static/img/Icaro.jpg" alt="" />
            <img v-if="user === 'Baader'" class="avatar" src="~/static/img/Baader.jpg" alt="" />
        </div>
        <!-- <div>
            <img v-if="currentPlayer === 'Dj'" class="avatar" src="~/static/img/tom.png" alt="" />
            <img v-if="currentPlayer === 'Lolindir'" class="avatar" src="~/static/img/Lolindir-1.jpg" alt="" />
            <img v-if="currentPlayer === 'Biriuk'" class="avatar" src="~/static/img/Biriuk.jpg" alt="" />
            <img v-if="currentPlayer === 'Soma'" class="avatar" src="~/static/img/soma.jpg" alt="" />
            <img v-if="currentPlayer === 'Icaro'" class="avatar" src="~/static/img/Icaro.jpg" alt="" />
            <img v-if="currentPlayer === 'Baader'" class="avatar" src="~/static/img/Baader.jpg" alt="" />
        </div> -->
        <inventario-filtro
        v-if="this.$store.getters.getPj === 'Dj'"
        >
        </inventario-filtro>
        <div 
        v-if="this.$store.getters.getPj !== 'Dj'"
        class="pj-info"
        
        >
            <p class="PJ-stats">
                <i class="fa fa-heart" style="color: red;"> </i>
                40/40
                <i class="pl-2 fa fa-shield"></i>
                12 BD
                <i class="pl-2 fa fa-leaf" style="color: green;"></i>
                0
                </p>
            <!-- <p class="monedas mt-3 mb-2">
                <img class="pr-1" width="23" src="~/static/img/mo-2.png" alt="" />22 <img class="pr-1" width="23" src="~/static/img/mp-2.png" alt="" />56
                <img class="pr-1" width="23" src="~/static/img/mb-2.png" alt="" />28 <img class="pr-1" width="23" src="~/static/img/mc-2.png" alt="" />32
                <img class="pr-1" width="23" src="~/static/img/me-2.png" alt="" />47
            </p> -->
            <p style="font-size: 18px; padding-top:10px;">Biriuk, <i>Ladrón</i></p>
            <p>Hombre del bosque</p>
            <p class="mb-2">Experiencia: 28020</p>
            <div class="row">
                <div class="col-4 pr-0"><span>FUE:</span></div>
                <div class="col-8 px-0"><strong>+5</strong></div>
            </div>
            <div class="row">
                <div class="col-4 pr-0"><span>AGI:</span></div>
                <div class="col-8 px-0"><strong>+15</strong></div>
            </div>
            <div class="row">
                <div class="col-4 pr-0"><span>CON:</span></div>
                <div class="col-8 px-0"><strong>+0</strong></div>
            </div>
            <div class="row">
                <div class="col-4 pr-0"><span>INT:</span></div>
                <div class="col-8 px-0"><strong>+5</strong></div>
            </div>
            <div class="row">
                <div class="col-4 pr-0"><span>I:</span></div>
                <div class="col-8 px-0"><strong>+0</strong></div>
            </div>
            <div class="row">
                <div class="col-4 pr-0"><span>PRE:</span></div>
                <div class="col-8 px-0"><strong>+0</strong></div>
            </div>
            <div class="row">
                <div class="col-4 pr-0"><span>APA:</span></div>
                <div class="col-8 px-0"><strong>+0</strong></div>
            </div>
        </div>
    </div>

</template>
<script>
import InventarioFiltro from '~/components/inventarioFiltro.vue';
import * as firebase from 'firebase/app';
import 'firebase/storage';  
import 'firebase/database';

export default {
    data() {
        return {
            user: '',
            info: '',
            currentPlayer: ''
        }
    },
    created () {
        this.user = this.$store.getters.getPj;
        let ref = firebase.database().ref(`/${this.$store.getters.getPj}`);
        ref.on('value', snapshot => {
        const pj = snapshot.val();
        this.info = pj.habilidades;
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