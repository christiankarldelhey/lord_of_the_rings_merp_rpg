<template>
    <div class="container">
        <form>
            <div class="col-4 offset-md-4 pt-5 input-group">
                <input placeholder="Di amigo y entra" type="text" class="form-control" />
            </div>
        </form>
        <div class="text-center">
            <button 
            @click="enterGame"
            class="btn btn-login mt-3">
                <nuxt-link to="/hojapj">ENTRAR</nuxt-link>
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
    okLogin: false,
    jugadores: ['Biriuk', 'Lolindir', 'Soma', 'Icaro', 'Baader', 'Tom'],
    esPJ: true,
  }),
  methods: {
      enterGame(){
      let ref = firebase.database().ref(`/Soma`);
      ref.on('value', snapshot => {
      const pjInfo = snapshot.val();
      this.$store.commit('loadPj', pjInfo)
    })
    }
    }
}


</script>

<style>

</style>

