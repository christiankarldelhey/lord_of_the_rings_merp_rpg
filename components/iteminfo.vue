<template>
    <div 
    class="row" 
    v-if="item !== '' || item !== undefined"
    >
    <div class="col-2 pl-0 text-center">
        <img 
        :src="`${item.url}`"
        height="195" 
        alt="" />
    </div>
    <div class="col-10">
        <div 
        class="row">
            <div class="col-12">
                <h5>
                    {{item.name}}&nbsp;({{item.categoria != 'Arma' && item.categoria != 'Armadura' ? item.categoria : item.habilidad}})
                    <span v-if="item.categoria === 'Bebida' || item.categoria === 'Alimento'"> 
                        &nbsp;{{item.noconsumidas}}/{{item.raciones}} raciones
                    </span>
                    <button 
                    type="button" 
                    class="btn btn-link" 
                    style="color: white;"
                    @click="editItem('edit')"
                    >
                    <i class="fa fa-pencil"></i>
                        </button>
                        <button 
                        type="button" 
                        class="btn btn-link" 
                        style="color: white;"
                        @click="editItem('delete')"
                        >
                        <i class="fa fa-times"></i>
                    </button>
                </h5>
            </div>

            <template v-if="item.categoria !== 'Dinero'">
            <div 
            class="col-4 item-description overflow-ellipsis"
            v-b-popover.click.right="`${item.description}`"
            >
                <p v-if="item.description !== ''">
                    {{item.description}}
                </p>
                <p v-else>
                Ítem sin descripción.
                </p>
            </div>
            <div 
            class="col-3">
                <ul>
                    <li>Precio: {{item.cantMonedas}} {{item.moneda}}</li>
                    <li>Peso: {{item.kg}} kg</li>
                    <!-- <li>Es Muy facil de conseguir</li> -->
                    <li v-if="item.region === true || item.region !== 'todas'">
                        Origen: {{item.region}}
                    </li>
                </ul>
            </div>
            <div 
            class="col-4">
                <ul>
                    <li v-if="item.bon && item.bon !== 0">
                        +{{item.bon}} en {{item.habilidad}}
                    </li>
                    <li v-if="item.bon2 && item.bon2 !== 0">
                        +{{item.bon2}} en {{item.habilidad2}}
                    </li>
                    <template v-if="item.categoria === 'Arma'">
                    <li> Limite de pifia: {{item['limite pifia']}}</li>
                    <li>Critico primario: {{item['critico primario']}}</li>
                    <li v-if="item['critico secundario']">
                        Critico secundario: {{item['critico secundario']}}
                    </li>
                    <li v-if="item.alcance">
                        Alcance: {{item.alcance}}
                    </li>
                    </template>
                </ul>
            </div>     
            <div 
            class="col-1">
            </div>
            </template>

            <template v-if="item.categoria === 'Dinero'">
                        <div 
                        :key="this.inventory"
                        class='col-2 px-0 mt-3'>
                            <p style=font-size:20px; class='mb-0'> 
                                <span class="fa fa-stack">
                                    <i style="cursor:pointer" class="fa fa-caret-down" @click="changeMoney('mo', 'resta')" aria-hidden="true"></i>
                                    <i style="cursor:pointer" class="fa fa-caret-up" @click="changeMoney('mo', 'suma')" aria-hidden="true"></i>
                                </span>{{item.mo}}  
                                <img class='pr-1 ml-3' width='70' src="~/static/img/mo-2.png" alt="" /> 
                            </p> 
                            <p class='mt-2 float-right'>Monedas de oro</p>
                        </div>  
                        <div class='col-2 px-0 mt-3'>
                            <p style=font-size:20px; class='mb-0'> 
                                <span class="fa fa-stack">
                                    <i style="cursor:pointer" class="fa fa-caret-down" @click="changeMoney('mp', 'resta')" aria-hidden="true"></i>
                                    <i style="cursor:pointer" class="fa fa-caret-up"  @click="changeMoney('mp', 'suma')" aria-hidden="true"></i>
                                </span>{{item.mp}} 
                                <img class='pr-1 ml-3' width='70' src="~/static/img/mp-2.png" alt="" /> 
                            </p> 
                            <p class='mt-2 float-right'>Monedas de plata</p>
                        </div>  
                        <div class='col-2 px-0 mt-3'>
                        <p style=font-size:20px; class='mb-0'> 
                                <span class="fa fa-stack">
                                    <i style="cursor:pointer" class="fa fa-caret-down" @click="changeMoney('mb', 'resta')" aria-hidden="true"></i>
                                    <i style="cursor:pointer" class="fa fa-caret-up" @click="changeMoney('mb', 'suma')" aria-hidden="true"></i>
                                </span>{{item.mb}}  
                            <img class='pr-1 ml-3' width='70' src="~/static/img/mb-2.png" alt="" /> 
                        </p>
                        <p class='mt-2 float-right'>Monedas de bronce</p>
                        </div>  
                         <div class='col-2 px-0 mt-3'>
                            <p style=font-size:20px; class='mb-0'> 
                                <span class="fa fa-stack">
                                    <i style="cursor:pointer" class="fa fa-caret-down" @click="changeMoney('mc', 'resta')" aria-hidden="true"></i>
                                    <i style="cursor:pointer" class="fa fa-caret-up" @click="changeMoney('mc', 'suma')" aria-hidden="true"></i>
                                </span>{{item.mc}} 
                                <img class='pr-1 ml-3' width='70' src="~/static/img/mc-2.png" alt="" /> 
                            </p> 
                            <p class='mt-2 float-right'>Monedas de cobre</p>
                        </div>    
                        <div class='col-2 px-0 mt-3'>
                            <p style=font-size:20px; class='mb-0'> 
                                <span class="fa fa-stack">
                                    <i style="cursor:pointer" class="fa fa-caret-down" @click="changeMoney('me', 'resta')" aria-hidden="true"></i>
                                    <i style="cursor:pointer" class="fa fa-caret-up" @click="changeMoney('me', 'suma')" aria-hidden="true"></i>
                                </span>{{item.me}} 
                                <img class='pr-1 ml-3' width='70' src="~/static/img/me-2.png" alt="" /> 
                            </p>
                            <p class='mt-2 float-right'>Monedas de estaño</p>
                        </div>  
            </template>
        </div>
    </div>
</div>

</template>

<script>
import * as firebase from 'firebase/app';
import 'firebase/storage';  
import 'firebase/database';

    export default {
    data() {
        return {
            user: '',
            item: '',
            inventory: ''
        }
    },
    methods: {
        editItem(mode) {
        let user = this.user
        firebase.database().ref(`/${user}/itemEditMode`).set(mode);
        },
        changeMoney(moneda, operacion) {
        console.log('changemoney')
        let user = this.user
        let newState = this.inventory
        let item = newState.filter((item) => item.categoria === 'Dinero')
        let indexItem = this.inventory.indexOf(item[0])
        console.log(indexItem)
        if (operacion === 'resta') {
        newState[indexItem][moneda] = (newState[indexItem][moneda] - 1)
        }
        if (operacion === 'suma') {
        newState[indexItem][moneda] = (newState[indexItem][moneda] + 1)
        }
        item[moneda] = newState[indexItem][moneda]
        this.item = item[0]
        this.inventory = newState
        firebase.database().ref(`/${user}/inventario`).set(newState);
    },
    },
    created(){
    this.user = this.$store.getters.getPj
    let ref = firebase.database().ref(`/${this.$store.getters.getPj}`);
    ref.on('value', snapshot => {
      const pj = snapshot.val();
      this.item = pj.itemSelected;
      this.inventory = pj.inventario;
    })

    },
        
    }
</script>

<style lang="css" scoped>

</style>