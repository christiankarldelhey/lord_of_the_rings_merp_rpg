<template>
    <div class="container">
        <form>
            <div class="col-4 offset-md-4 pt-5 input-group">
                <input placeholder="Di amigo y entra" type="text" class="form-control" />
            </div>
        </form>
        <div class="text-center">
            <button class="btn btn-login mt-3">
                <nuxt-link to="/inventario">ENTRAR</nuxt-link>
            </button>
        </div>
    </div>
</template>

<script>


export default {
  layout:'login',
  data: ()=> ({
      culete: 'culo',
  }),
  methods: {

    }
}


</script>

<style>

</style>

