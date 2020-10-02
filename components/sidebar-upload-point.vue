<template>
    <div class="modal-body">
    <form class="">
    <div class="form-group">
        <label for="examplePassword" class="">Subi la imagen</label>
        <input 
        name="file" 
        id="exampleFile" 
        type="file" 
        class="form-control-file"
        @change="handleUpload($event)"
         />
            <progress 
            class="col-4" 
            :value="this.uploadValue" 
            max="100">
            </progress>
            <div class="col-12">
            <img width="150" :src="this.item.url" alt="" />
        </div>
    </div>
    <div class="form-group">
        <label for="name" class="">Nombre del punto</label>
            <input 
            name="nombre" 
            id="nombre" 
            placeholder="description" 
            type="text" 
            class="form-control" 
            @change="handleInput($event)"
            :value= "this.item.nombre" />
        </div>
        <div class="form-group">
        <label for="type" class="">Tipo de punto</label>
            <select 
            name="type" 
            id="type" 
            class="form-control"
            @change="handleInput($event)"
            :value= "this.item.type"
            >
                <option>Venta</option>
                <option>Objeto contenedor</option>
                <option>Objeto</option>
            </select>
        </div>
        <!-- <div>
        <label class="typo__label">Personajes no jugadores del mapa</label>
        <multiselect 
        v-model="pnjs" 
        :options="totalPnjs" 
        :multiple="true" 
        :searchable="true"
        :preserve-search="true" 
        placeholder="Elegi los pnjs de este mapa" >
        </multiselect>
        <div class="form-group">
          <label for="description" class="">Descripción del lugar</label>
          <textarea 
          name="description" 
          @change="handleInput($event)"
          id="description" 
          placeholder="descripción" 
          type="text" 
          class="form-control" 
          :value="this.item.description"
          rows="8">
          </textarea>
        </div>
        </div> -->

<footer id="my-modal___BV_modal_footer_" class="modal-footer">
        <button 
        type="button" 
        class="btn btn-secondary"
        @click="handleModal('hide')"
        >Cancel</button>
        <button 
        type="button" 
        class="btn btn-primary"
        @click="uploadPoint"
        >Subir mapa</button>
    </footer>
</form >

</div>

</template>

<script>
    import * as firebase from 'firebase/app';
    import 'firebase/storage';  
    import 'firebase/database';
    import Multiselect from 'vue-multiselect'

    export default {
    data() {
        return {
            currentMap: '',
            uploadValue: 0,
            item: {}
        }
    },
    props: [
        'mapas',
        'mapInfo',
        'handleModal',
        'modeMap'
    ],
    methods: {
        handleInput(event){
            let value
            isNaN(event.target.value) ? value = event.target.value : value = parseInt(event.target.value)
            this.$set(this.item, [event.target.name], value)
            console.log(this.item)
        },
        //Subo img del mapa
        handleUpload(event){
            console.log(event.target.files[0])
            const file = event.target.files[0];
            const storageRef = firebase.storage().ref(`/Maps/${file.name}`);
            const task = storageRef.put(file);
            task.on('state_changed' , snapshot =>{
            let percentage = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
            this.uploadValue = percentage
            } , error =>{
            console.log(error.message);
            } , () =>{
                storageRef.getDownloadURL().then(url => {  
                this.item.url = url              
            })
            });
        },
        uploadPoint(){
            console.log(this.item)
            firebase.database().ref(`/NanAnduin/mapas/${this.currentMap}/puntos/${this.item.nombre}`).set(this.item);
            this.handleModal('sidebar-point', 'hide');
        }
    },
    created () {
        this.user = this.$store.getters.getPj
        let ref = firebase.database().ref(`/NanAnduin`);
        ref.on('value', snapshot => {
        const aventura = snapshot.val();
        this.totalPnjs = Object.keys(aventura.Pnjs);
        this.currentMap = aventura.currentMap;
        });
        if(this.modeMap === 'edit'){
            console.log(this.modeMap)
            this.item = this.mapInfo;
            console.log(this.mapas);
        } 
    },

    }
</script>

<style lang="css" scoped>

</style>