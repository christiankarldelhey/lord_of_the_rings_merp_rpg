<template>
<ul class="ml-auto navbar-nav">  
    <li>
        <VueCtkDateTimePicker 
        class="pl-0 pr-0"
        v-model="startDate"
        format='YYYY-MM-DD HH:mm'
        id="DateTimePicker"
        formatted="DD MMMM HH:mm"
        color="#000000"
        :no-header="true"
        :dark="true"
        minute-interval=60
        :no-label="true"
        input-size="sm"
        :no-button-now="true"
        :no-shortcuts="true"
        :right="true"
        >
        </VueCtkDateTimePicker>
     </li>
    <li v-if="this.hora !== ''" class="pt-1 nav-item">
        <a class="nav-link"> {{Math.floor(this.hora.temperature) }} C</a>
    </li>
    <li 
    class="pt-1 nav-item pr-4"
    id="popover-target-1"
    style="cursor: pointer"
    >
        <img 
            href="#" 
            id="UncontrolledTooltipExample"
            :src="`/img/weather/${this.hora.icon}.svg`"
            alt="clima"
            width= '40'
            height= '40'
            />  
    </li>
    <b-popover target="popover-target-1" variant="dark" triggers="hover" placement="top">
        <p class='my-0 pb-0 mb-0'>
        {{this.resumen}} <br>
        Viento: {{this.viento}} km/h <br>
        Humedad: {{this.humedad}}% </p>
    </b-popover>
    <b-nav-item-dropdown :text="this.actualLocation"  right class="pb-0 mb-0">
        <b-dropdown-item 
        v-for="(reino, i) in Object.keys(this.reino[0])" 
        :key="i" 
        href="#"
        :name="reino"
        @click="handleSelect($event)"
        >{{reino}}</b-dropdown-item>
    </b-nav-item-dropdown>
    </ul>

</template>

<script>
import * as firebase from 'firebase/app';
import 'firebase/storage';  
import 'firebase/database';
import DarkSkyApi from 'dark-sky-api';
import VueCtkDateTimePicker from 'vue-ctk-date-time-picker';
import 'vue-ctk-date-time-picker/dist/vue-ctk-date-time-picker.css';


DarkSkyApi.apiKey = '4afd5e9eed0e0d97832831d5745fdc9f';
DarkSkyApi.proxy = false; 
DarkSkyApi.units = 'si'; // default 'us'
DarkSkyApi.language = 'es'; // default 'en'

export default {
    name: 'AppHeader',
    props: [ 
    'user',
    ],

    data() {
    return {
    startDate: null,
    actualLocation: 'NanAnduin',
    fecha: '',
    info: '',
    hora: '',
    resumen: '',
    viento: '',
    humedad: '',
    currentHour: '',
    reino: [ 
    {//Germany West
    RhovanionSur: [52.978697, 13.753938],
    RhovanionNorte: [52.978697, 13.753938],
    //Moustiers, France
    Andrast: [43.845679, 6.220653],
    Anfalas: [53.552499, 14.572619],
    Lamedon: [53.552499, 14.572619],
    Belfalas: [53.552499, 14.572619],
    Lebennin: [53.552499, 14.572619],
    Ithilien: [53.552499, 14.572619],
    //Padua, Italy
    Rohan: [50.128868, 16.552341],
    //Portree, Scotland
    Lindon: [57.413873, -6.195948],
    // LincolnShire, England
    Comarca: [53.395406, 0.120066],
    //Dartmoor Gales
    Forlindon: [51.582224, -4.007419],
    //Fulufjället National Park, Suecia
    Forochel: [64.836507, 15.083525],
    //Maddalena Island Cerdeña
    Harondor:[41.221903, 9.402872],
    //Parque nacional de Armorica Francia
    Minhiriath:[48.443355, -4.204900],
    //Drawa national park Polonia
    NanAnduin: [47.051803, 8.307514],
    Arnor: [53.552499, 14.572619],
    Mordor: [46.378483, 96.233372],
    Harad: [53.552499, 14.572619],
    Arthedain: [53.552499, 14.572619],
    Bree: [53.552499, 14.572619],
    Cardolan: [53.552499, 14.572619],
    Rhudaur: [53.552499, 14.572619],
    Angmar: [53.552499, 14.572619],
    Gundabad: [53.552499, 14.572619],
    Eregion: [53.552499, 14.572619],
    TierrasBrunas: [53.552499, 14.572619],
    DruwaithIaur: [53.552499, 14.572619],
    Khand: [53.552499, 14.572619],
    Dorwinion: [53.552499, 14.572619],
    BrezoMarchito: [53.552499, 14.572619],
    MontañasHierro: [53.552499, 14.572619],
    MontañasGrises: [53.552499, 14.572619],
    Anorien: [53.552499, 14.572619],
    Fangorn: [53.552499, 14.572619],
    Lothlorien: [53.552499, 14.572619]
    }]
    };
    },
    methods: {
        loadWeather(date) {
            console.log("loadweather")
            console.log(date)
            //CAMBIO FECHA 1
            let fechaexacta = new Date(date).toISOString().substr(0, 19);
            let location = this.actualLocation
            //CAMBIO FECHA 2
            let fechaHoras = new Date(date)
            let hour = fechaHoras.getHours() 
            this.currentHour = hour
            let position = {
            latitude: this.reino[0][location][0], 
            longitude: this.reino[0][location][1]
            };
        //    if (fechaexacta && position){
        //         DarkSkyApi.loadTime(fechaexacta, position)
        //         .then(result =>
        //         this.fecha = result
        //         ); 
        //    }
           //FIREBASE
            let timestamp = date;
            console.log(timestamp)
            if (typeof timestamp !== 'number') {
            timestamp = Date.parse(date) 
            console.log(timestamp)
            //Cambio la fecha a la de GMT
            timestamp = timestamp - 10800000
            // timestamp = new Date(Date.parse(date));
            // console.log(timestamp)
            // timestamp = timestamp.getTime();
            console.log(timestamp)
            firebase.database().ref('/Clima/startDate').set(timestamp)
            firebase.database().ref('/Clima/hour').set(hour)
            console.log('Subi la info de firebase del created')
            }
            
        },
        //Cuando se cambia la locacion
        handleSelect(e) {
            this.actualLocation = e.target.name
            firebase.database().ref('/Clima/actualLocation').set(e.target.name)
            this.loadWeather(this.startDate)
        }
    },
    watch: {
        startDate(newValue, oldValue) {
            console.log("watcher")
            console.log(newValue, oldValue)
            this.loadWeather(newValue)
        },
        fecha(newValue, oldValue) {
            console.log("fecha")
            // console.log(this.fecha.hourly.data[this.currentHour])
            // this.hora= newValue.hourly.data[this.currentHour]
            // this.resumen= newValue.hourly.data[this.currentHour].summary
            // this.viento= (newValue.hourly.data[this.currentHour].windSpeed).toFixed()
            // this.humedad= (newValue.hourly.data[this.currentHour].humidity * 100).toFixed()
        }
    },
    components: {
        VueCtkDateTimePicker,
    },
    created(){
    console.log("created")
    let ref = firebase.database().ref('/Clima');
    ref.on('value', snapshot => {
    const state = snapshot.val();
    this.startDate = new Date(state.startDate).toISOString().substr(0, 19);
    this.actualLocation = state.actualLocation;
    })
    console.log('Me traje la info del firebase del created');
    },
    
}

</script>

<style scoped>

</style>