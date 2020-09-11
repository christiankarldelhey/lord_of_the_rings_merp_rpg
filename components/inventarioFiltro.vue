<template>
<form action="">
    <h5 class="pt-2 mt-3">Filtro de items</h5>
    <div class="form-group">
        <label for="categoria" class="">Categoría</label>
        <select  
        v-model="categoria"
        name="categoria" 
        id="categoria" 
        class="form-control"
        @change="filterItem($event)"
        >
            <option>Todas las categorias</option>
            <option>Alimento</option>
            <option>Bebida</option>
            <option>Hierba</option>
            <option>Objeto magico</option>
            <option>Supervivencia</option>
            <option>Contenedor</option>
            <option>Herramientas</option>
            <option>Domestico</option>
            <option>Ropa</option>
            <option>Instrumento</option>
            <option>Armadura</option>
            <option>Arma</option>
        </select>
    </div>
    <div class="form-group">
        <label for="region" class="">Región</label>
        <select  
        v-model="region"
        name="region" 
        id="region" 
        class="form-control"
        @change="filterItem($event)"
        >
            <option>todas</option>
            <option>Gondor</option>
            <option>Rohan</option>
            <option>Eriador</option>
            <option>Rhovanion</option>
            <option>Lindon</option>
            <option>Mordor</option>
            <option>Harad</option>
            <option>Forodwaith</option>
            <option>Arnor</option>
        </select>
    </div>

</form>

</template>
<script>
import * as firebase from 'firebase/app';
import 'firebase/storage';  
import 'firebase/database';

export default {
    data() {
        return {
            user: '',
            categoria: '',
            filtered: '',
            inventario: ''
        }
    },
    methods: {
        filterItem(e) {
            let itemsFound
            if (e.target.name === "categoria") {
            if (e.target.value === 'Todas las categorias'){
            itemsFound = this.inventario;
            } else {
            // encuentra los items que responden a la query y les asigna slotids en orden
            itemsFound = this.filtered.filter((r) => r[e.target.name] == e.target.value)
            }}
            if (e.target.name === "region") {
            itemsFound = (this.filtered.filter((r) => r.hasOwnProperty('region'))).
            filter((r) => r[e.target.name].search(e.target.value) !== -1)
            }
            itemsFound.forEach((el, i) => el.slotid = i);
            firebase.database().ref(`/Dj/inventarioFiltered`).set(itemsFound);
        }
    },
     created () {
        this.user = this.$store.getters.getPj;
        //Recibe el inventario filtrado de Dj
        let ref = firebase.database().ref(`/Dj/inventario`);
        ref.on('value', snapshot => {
        const inventario = snapshot.val();
        this.inventario = inventario;
        this.filtered = inventario;
        firebase.database().ref(`/Dj/inventarioFiltered`).set(inventario);
        })
        //Limpio el filtro siempre antes de empezar
        
    },

}
</script>