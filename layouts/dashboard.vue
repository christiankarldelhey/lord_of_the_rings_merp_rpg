<template>
    <div class='App'>
        <app-header></app-header>
        <div id="oscuridad" class="row">
            <div class="col-2 pj-sidebar-wrapper pr-0">
                <app-sidebar></app-sidebar>
            </div>
            <div class="col-10 px-0">
                <Nuxt />
                <app-footer
                v-if="this.$route.path === '/inventario' || this.$route.path === '/inventario-general'"
                >
                </app-footer>
            </div>
        </div>
    </div>
</template>
<script>
import AppHeader from '~/components/header.vue';
import AppSidebar from '~/components/sidebar.vue'; 
import AppFooter from '~/components/footer.vue'; 


export default {
    components: {
        AppHeader,
        AppSidebar,
        AppFooter,
      
    }
}
</script>