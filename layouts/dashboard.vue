<template>
    <div class='App'>
        <app-header></app-header>
        <div class="row">
            <div class="col-2 pj-sidebar-wrapper pr-0">
                <app-sidebar></app-sidebar>
            </div>
            <div class="col-10 px-0">
                <app-hoja></app-hoja>
                <app-footer></app-footer>
            </div>
        </div>
    </div>
</template>
<script>
import AppHeader from '~/components/header.vue';
import AppSidebar from '~/components/sidebar.vue'; 
import AppFooter from '~/components/footer.vue'; 
import AppHoja from '~/pages/hojapj.vue'; 

export default {
    components: {
        AppHeader,
        AppSidebar,
        AppFooter,
        AppHoja,
    }
}
</script>