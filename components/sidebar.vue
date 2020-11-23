<template>
    <div 
    :class="user === 'Dj' ? 'dj-sidebar' : 'pj-sidebar'"
    >
        <div>
            <img v-if="user === 'Lolindir'" class="avatar" src="~/static/img/Lolindir-1.jpg" alt="" />
            <img v-if="user === 'Biriuk'" class="avatar" src="~/static/img/Biriuk.jpg" alt="" />
            <img v-if="user === 'Soma'" class="avatar" src="~/static/img/soma.jpg" alt="" />
            <img v-if="user === 'Icaro'" class="avatar" src="~/static/img/Icaro.jpg" alt="" />
            <img v-if="user === 'Baader'" class="avatar" src="~/static/img/Baader.jpg" alt="" />
        </div>
        <sidebar-dj-aventura
        v-if="this.$route.path === '/aventuras' && this.$store.getters.getPj === 'Dj' || 
        this.$route.path === '/inventario-general' && this.$store.getters.getPj === 'Dj'"
        >
        </sidebar-dj-aventura>
        <sidebar-pj 
        v-if="this.$store.getters.getPj !== 'Dj'"
        >
        </sidebar-pj>
    </div>

</template>
<script>
import sidebarPj from '~/components/sidebarPj.vue';
import sidebarDjAventura from '~/components/sidebarDjAventura.vue';
import * as firebase from 'firebase/app';
import 'firebase/storage';  
import 'firebase/database';

export default {
    data() {
        return {
        user: '',
        pnjs: '',
        }
    },
 
    created () {
        this.user = this.$store.getters.getPj;
        let ref = firebase.database().ref(`/NanAnduin/`);
        ref.on('value', snapshot => {
        const aventura = snapshot.val();
        this.pnjs = aventura.Pnjs;
        });
    },

}
</script>