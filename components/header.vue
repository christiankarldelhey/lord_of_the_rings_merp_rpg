<template>
    <header class="header-wrapper">
        <nav class="header px-5 navbar navbar-expand-md">
            <router-link
            v-if="user === 'Dj'"
            to="/inventario-general"
             >
            <a class="navbar-brand navbar-brand wrapper-img-inventario">
                <img src="@/static/img/inventario-gral.png" height="30" alt="" />
            </a>
            </router-link>
            <div>
                <a class="navbar-brand ojo navbar-brand"><img src="/static/media/ojo2.1b90e2b8.svg" height="30" alt="" /></a>
                <a class="navbar-brand navbar-brand">
                    <i class="fa fa-moon-o" aria-hidden="true" id="sueño"></i><span><strong>!</strong></span>
                </a>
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
                    <li class="pt-1 mr-5 float-left nav-item">
                        <a class="nav-link">
                            <router-link to="/mapa">AVENTURA</router-link>
                        </a>
                    </li>
                    <li class="pt-2 nav-item">
                        <div class="react-datepicker-wrapper">
                            <div class="react-datepicker__input-container">
                                <input type="text" class="" value="01/01 12:00" />
                            </div>
                        </div>
                    </li>
                    <div class="pt-2 dropdown">
                        <button type="button" aria-haspopup="true" aria-expanded="false" class="btn-transparent dropdown-toggle btn btn-secondary">NanAnduin</button>
                        <div tabindex="-1" role="menu" aria-hidden="true" class="dropdown-menu">
                            <button type="button" name="Rhovanion" tabindex="0" role="menuitem" class="dropdown-item">Rhovanion</button><button type="button" name="Gondor" tabindex="0" role="menuitem" class="dropdown-item">Gondor</button>
                            <button type="button" name="Rohan" tabindex="0" role="menuitem" class="dropdown-item">Rohan</button><button type="button" name="Lindon" tabindex="0" role="menuitem" class="dropdown-item">Lindon</button>
                            <button type="button" name="Shire" tabindex="0" role="menuitem" class="dropdown-item">Shire</button><button type="button" name="Forlindon" tabindex="0" role="menuitem" class="dropdown-item">Forlindon</button>
                            <button type="button" name="Forodwaith" tabindex="0" role="menuitem" class="dropdown-item">Forodwaith</button><button type="button" name="Harondor" tabindex="0" role="menuitem" class="dropdown-item">Harondor</button>
                            <button type="button" name="Minhiriath" tabindex="0" role="menuitem" class="dropdown-item">Minhiriath</button>
                            <button type="button" name="NanAnduin" tabindex="0" role="menuitem" class="dropdown-item">NanAnduin</button><button type="button" name="Arnor" tabindex="0" role="menuitem" class="dropdown-item">Arnor</button>
                            <button type="button" name="Mordor" tabindex="0" role="menuitem" class="dropdown-item">Mordor</button><button type="button" name="Harad" tabindex="0" role="menuitem" class="dropdown-item">Harad</button>
                            <button type="button" name="bsas" tabindex="0" role="menuitem" class="dropdown-item">bsas</button>
                        </div>
                    </div>
                </ul>
            </div>
        </nav>
    </header>
</template>

<script>

import DarkSkyApi from 'dark-sky-api';

DarkSkyApi.apiKey = '4afd5e9eed0e0d97832831d5745fdc9f';
DarkSkyApi.proxy = false; 
DarkSkyApi.units = 'si'; // default 'us'
DarkSkyApi.language = 'es'; // default 'en'

export default {
    name: 'AppHeader',
    data() {
        return {
            user: ''
        }
    },
    created(){
    this.user = this.$store.getters.getPj
    },
    mounted(){
        DarkSkyApi.loadCurrent()
        .then(result => console.log(result));
    }
    
}

</script>

<style scoped>

</style>