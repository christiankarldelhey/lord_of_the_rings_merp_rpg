<template>
    <div class="container">
        <form>
            <div class="col-4 offset-md-4 pt-5 input-group">
                <input 
                placeholder="Di amigo y entra" 
                type="text" 
                class="form-control"
                v-model="user"
                 />
            </div>
        </form>
        <div 
        v-if="isUser"
        class="text-center">
            <button 
            @click="enterGame"
            class="btn btn-login mt-3">
                <nuxt-link
                v-if="this.user === 'Dj'" 
                to="/inventario-general">ENTRAR
                </nuxt-link>
                <nuxt-link
                v-else 
                to="/hojapj">ENTRAR
                </nuxt-link>
            </button>
        </div>
    </div>
</template>

<script>
import * as firebase from 'firebase/app';
import 'firebase/storage';  
import 'firebase/database';

export default {
  layout:'login',
  data: ()=> ({
    user: '',
    jugadores: ['Biriuk', 'Lolindir', 'Soma', 'Icaro', 'Baader', 'Dj'],
  }),
  computed:{
      isUser(){
          return this.jugadores.some(j => j === this.user)
      }
  },
  methods: {
      enterGame(){
    //   let ref = firebase.database().ref(`/Soma`);
    //   ref.on('value', snapshot => {
    //   const pjInfo = snapshot.val();
    //   this.$store.commit('loadPj', pjInfo)
    // //   firebase.database().ref(`/Soma/itemSelected`).set('hola');
    // })
    this.$store.commit('loadPj', this.user)
    }
    }
}


</script>

<style>

</style>

