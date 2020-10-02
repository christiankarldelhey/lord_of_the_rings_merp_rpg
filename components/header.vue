<template>
    <header class="header-wrapper">
        <nav class="header px-5 navbar navbar-expand-md">
            <router-link
            v-if="user === 'Dj'"
            to="/inventario-general"
             >
            <a class="navbar-brand navbar-brand wrapper-img-inventario">
                <img src="@/static/img/tom2.png" height="50" alt="" />
            </a>
            </router-link>
            <div>
            <vue-plyr
            v-if="user === 'Dj'"
            >
                <div 
                data-plyr-provider="youtube" 
                data-plyr-embed-id="d0Xi5yYIUo4"
                >
                </div>
            </vue-plyr>
            <survival-tab 
            :user="this.user"
            v-if="user !== 'Dj'">
            </survival-tab>
            </div>
            <button type="button" class="navbar-toggler"><span class="navbar-toggler-icon"></span></button>
            <div class="collapse navbar-collapse">
                <ul class="ml-auto navbar-nav">
                    <li 
                    v-if="user !== 'Dj'"
                    class="pt-1 float-left nav-item">
                        <a class="nav-link">
                            <router-link to="/hojapj">HOJA DE PJ</router-link>
                        </a>
                    </li>
                    <li 
                    v-if="user !== 'Dj'"
                    class="pt-1 float-left nav-item">
                        <a class="nav-link">
                            <router-link to="/inventario">INVENTARIO</router-link>
                        </a>
                    </li>
                    <li 
                    v-if="user === 'Dj'"
                    class="pt-1 float-left nav-item">
                        <a class="nav-link">
                            <router-link to="/inventario-general">INVENTARIO GENERAL</router-link>
                        </a>
                    </li>
                    <li 
                    class="pt-1 float-left nav-item">
                        <a class="nav-link">
                            <router-link to="/aventuras">AVENTURA</router-link>
                        </a>
                    </li>
                    <li class="pt-1 mr-5 float-left nav-item">
                        <a class="nav-link">
                            <router-link to="/mapa">MAPA</router-link>
                        </a>
                    </li>
                    <weather
                    :user="this.user"
                    >
                </weather>
                </ul>
                
            </div>
        </nav>
    </header>
</template>

<script>
import Weather from '~/components/header-weather.vue';
import SurvivalTab from '~/components/header-survival-tab.vue';
import VuePlyr from "vue-plyr";

export default {
    name: 'AppHeader',
    data() {
        return {
            user: ''
        }
    },
    components: {
        Weather,
        SurvivalTab
    },
    created(){
    this.user = this.$store.getters.getPj;

    },
    
}

</script>

<style scoped>

</style>