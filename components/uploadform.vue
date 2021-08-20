<template>
  <div>
    <div v-if="this.mode === 'delete'" class="modal-body">
      <h5>
        ¿Estás seguro que queres eliminar {{ this.selectedItem.name }} de
        {{ this.currentInventario[1] }} ({{ this.currentInventario[0] }})?
      </h5>
      <footer id="my-modal___BV_modal_footer_" class="modal-footer">
        <button
          type="button"
          class="btn btn-secondary"
          @click="handleModal('hide')"
        >
          Cancelar
        </button>
        <button
          type="button"
          class="btn btn-primary"
          @click="deleteItem(selectedItem)"
        >
          Eliminar item
        </button>
      </footer>
    </div>
    <div v-if="this.mode != 'delete'" class="modal-body">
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
          <progress class="col-4" :value="this.uploadValue" max="100">
          </progress>
          <div class="col-12">
            <img width="150" :src="this.item.url" alt="" />
          </div>
        </div>
        <div class="form-group">
          <label for="name" class="">Nombre de Item</label>
          <input
            name="name"
            id="name"
            placeholder="description"
            type="text"
            class="form-control"
            @change="handleInput($event)"
            :value="this.item.name"
          />
        </div>
        <div class="form-group">
          <label for="categoria" class="">Categoría</label>
          <select
            @change="handleInput($event)"
            name="categoria"
            id="categoria"
            class="form-control"
            :value="this.item.categoria"
          >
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
            <option>Dinero</option>
            <option>Animal</option>
          </select>
        </div>
        <div class="form-group">
          <label for="tienda" class="">En que negocio se puede comprar</label>
          <select
            name="tienda"
            id="tienda"
            class="form-control"
            @change="handleInput($event)"
            :value="this.item.tienda"
          >
            <option>ramos generales</option>
            <option>mercado</option>
            <option>herreria</option>
            <option>flecheria</option>
            <option>orfebreria</option>
            <option>curtidor</option>
            <option>herboristeria</option>
            <option>carpinteria</option>
            <option>establo</option>
            <option>biblioteca</option>
            <option>textiles</option>
            <option>silvestre</option>
          </select>
        </div>
        <div class="form-group">
          <label for="disponibilidad" class=""
            >Dificultad de encontrar el item</label
          >
          <select
            name="disponibilidad"
            id="disponibilidad"
            class="form-control"
            @change="handleInput($event)"
            :value="this.item.disponibilidad"
          >
            <option>Rutinaria</option>
            <option>Muy facil</option>
            <option>Facil</option>
            <option>Media</option>
            <option>Dificil</option>
            <option>Muy dificil</option>
            <option>Extremadamente dificil</option>
            <option>Locura completa</option>
            <option>Absurdo</option>
          </select>
        </div>
        <div class="form-group">
          <label for="region" class="">Region a la que pertenece el item</label>
          <select
            name="region"
            id="region"
            class="form-control"
            @change="handleInput($event)"
            :value="this.item.region"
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
        <div class="form-row">
          <div class="col-md-10">
            <div class="form-group">
              <label for="precio" class="">Precio</label>
              <input
                name="cantMonedas"
                id="cantMonedas"
                placeholder="precio"
                type="number"
                class="form-control"
                @change="handleInput($event)"
                :value="item.cantMonedas"
              />
            </div>
          </div>
          <div class="col-md-2">
            <div class="form-group">
              <label for="moneda" class="">moneda</label>
              <select
                name="moneda"
                id="moneda"
                class="form-control"
                @change="handleInput($event)"
                :value="this.item.moneda"
              >
                <option>mo</option>
                <option>mp</option>
                <option>mb</option>
                <option>mc</option>
                <option>me</option>
              </select>
            </div>
          </div>
        </div>
        <div class="form-group">
          <label for="description" class="">Descripción</label>
          <textarea
            name="description"
            @change="handleInput($event)"
            id="description"
            placeholder="descripción"
            type="text"
            class="form-control"
            :value="this.item.description"
            rows="3"
          >
          </textarea>
        </div>
        <div class="form-group">
          <label for="kg" class="">Peso en kilogramos</label>
          <input
            name="kg"
            id="kg"
            placeholder="peso en kg"
            step="any"
            type="number"
            class="form-control"
            @change="handleInput($event)"
            :value="this.item.kg"
          />
        </div>
        <div class="form-group">
          <label for="habilidad" class=""
            >Habilidad a la que se relaciona</label
          >
          <select
            name="habilidad"
            id="habilidad"
            class="form-control"
            @change="handleInput($event)"
            :value="this.item.habilidad"
          >
            <option></option>
            <option>Vitalidad</option>
            <option>Sin Armadura (sa)</option>
            <option>Cuero (cu)</option>
            <option>Cuero Endurecido (ce)</option>
            <option>Cuero Tachonado (ct)</option>
            <option>Cota de Malla (cm)</option>
            <option>Cota de Placas (pl)</option>
            <option>Coraza (co)</option>
            <option>Golpear (IM)</option>
            <option>Barrer/Placar (PR)</option>
            <option>Desarmar</option>
            <option>Parar Proyectiles</option>
            <option>Espada a Una Mano</option>
            <option>Hacha a Una Mano</option>
            <option>Contundente a Una Mano</option>
            <option>Espada a Dos Manos</option>
            <option>Hacha a Dos Manos</option>
            <option>Contundente a Dos Manos</option>
            <option>Arma de Asta</option>
            <option>Arrojadiza de Asta</option>
            <option>Red</option>
            <option>Látigo</option>
            <option>Ballesta</option>
            <option>Arco</option>
            <option>Arma exotica</option>
            <option>Proyectiles</option>
            <option>Trepar</option>
            <option>Nadar</option>
            <option>Montar</option>
            <option>Primeros Auxilios</option>
            <option>Rastrear</option>
            <option>Orientación</option>
            <option>Forrajear</option>
            <option>Cocinar/Preparar</option>
            <option>Emboscar</option>
            <option>Acechar/Sigilo</option>
            <option>Esconderse</option>
            <option>Abrir Cerraduras</option>
            <option>Desactivar Trampas</option>
            <option>Maña</option>
            <option>Contorsionismo</option>
            <option>Leer Runas</option>
            <option>Usar Objetos Mágicos</option>
            <option>Hechizos Básicos</option>
            <option>Hechizos Dirigidos</option>
            <option>Liderazgo</option>
            <option>Oratoria/Persuasión</option>
            <option>Seducción</option>
            <option>Comerciar</option>
            <option>Evaluar Objetos</option>
            <option>Identificar Objetos Mágicos</option>
            <option>Criaturas Especiales</option>
            <option>Leyendas de Historial</option>
            <option>Hierbas</option>
            <option>Plantas y Venenos</option>
            <option>Percepción</option>
            <option>Desarrollo Físico</option>
            <option>Defensa Adrenal</option>
            <option>Ambidestreza</option>
            <option>Combate sin Armas (DE)</option>
            <option>Acrobacia</option>
            <option>Escalar</option>
            <option>Actividades con Animales</option>
            <option>Conoc.de Huellas</option>
            <option>Conoc.de Caza</option>
            <option>Encontrar Refugios</option>
            <option>Construir Trampas</option>
            <option>Ocultar Rastro</option>
            <option>Camuflage/Disfraces</option>
            <option>Pescar</option>
            <option>Hablar en Público</option>
            <option>Actuar</option>
            <option>Cantar</option>
            <option>Contar Historias</option>
            <option>Pictografía</option>
            <option>Conoc.de Montañas</option>
            <option>Conoc.de Bosques</option>
            <option>Conoc.de Cuevas</option>
            <option>Conoc.de Llanuras</option>
            <option>Conoc.de Pantanos</option>
            <option>Trabajar Cuero/Pieles</option>
            <option>Hacer Fuego</option>
            <option>Hacer Tatuajes</option>
            <option>Disfrazarse</option>
            <option>Intimidar</option>
            <option>Leer Mapas</option>
            <option>Bonificación Defensiva</option>
            <option>Resistencia a Esencia</option>
            <option>Resistencia a Canalización</option>
            <option>Resistencia al Miedo</option>
            <option>Resistencia a Venenos</option>
            <option>Resistencia a Enfermedades</option>
            <option>Resistencia al Calor</option>
            <option>Resistencia al Frío</option>
            <option>Resistencia a Electricidad</option>
          </select>
        </div>
        <div class="form-group">
          <label for="bon" class="">Bonificacion</label>
          <input
            name="bon"
            id="bon"
            placeholder="Bonificacion"
            type="number"
            class="form-control"
            @change="handleInput($event)"
            :value="this.item.bon"
          />
        </div>
        <div class="form-group">
          <label for="habilidad2" class=""
            >Segunda habilidad relacionada (si la hay)</label
          >
          <select
            name="habilidad2"
            id="habilidad2"
            class="form-control"
            @change="handleInput($event)"
            :value="this.item.habilidad2"
          >
            <option></option>
            <option>Vitalidad</option>
            <option>Sin Armadura (sa)</option>
            <option>Cuero (cu)</option>
            <option>Cuero Endurecido (ce)</option>
            <option>Cuero Tachonado (ct)</option>
            <option>Cota de Malla (cm)</option>
            <option>Cota de Placas (pl)</option>
            <option>Coraza (co)</option>
            <option>Golpear (IM)</option>
            <option>Barrer/Placar (PR)</option>
            <option>Desarmar</option>
            <option>Parar Proyectiles</option>
            <option>Espada a Una Mano</option>
            <option>Hacha a Una Mano</option>
            <option>Contundente a Una Mano</option>
            <option>Espada a Dos Manos</option>
            <option>Hacha a Dos Manos</option>
            <option>Contundente a Dos Manos</option>
            <option>Arma de Asta</option>
            <option>Arrojadiza de Asta</option>
            <option>Red</option>
            <option>Látigo</option>
            <option>Ballesta</option>
            <option>Arco</option>
            <option>Arma exotica</option>
            <option>Proyectiles</option>
            <option>Trepar</option>
            <option>Nadar</option>
            <option>Montar</option>
            <option>Primeros Auxilios</option>
            <option>Rastrear</option>
            <option>Orientación</option>
            <option>Forrajear</option>
            <option>Cocinar/Preparar</option>
            <option>Emboscar</option>
            <option>Acechar/Sigilo</option>
            <option>Esconderse</option>
            <option>Abrir Cerraduras</option>
            <option>Desactivar Trampas</option>
            <option>Maña</option>
            <option>Contorsionismo</option>
            <option>Leer Runas</option>
            <option>Usar Objetos Mágicos</option>
            <option>Hechizos Básicos</option>
            <option>Hechizos Dirigidos</option>
            <option>Liderazgo</option>
            <option>Oratoria/Persuasión</option>
            <option>Seducción</option>
            <option>Comerciar</option>
            <option>Evaluar Objetos</option>
            <option>Identificar Objetos Mágicos</option>
            <option>Criaturas Especiales</option>
            <option>Leyendas de Historial</option>
            <option>Hierbas</option>
            <option>Plantas y Venenos</option>
            <option>Percepción</option>
            <option>Desarrollo Físico</option>
            <option>Defensa Adrenal</option>
            <option>Ambidestreza</option>
            <option>Combate sin Armas (DE)</option>
            <option>Acrobacia</option>
            <option>Escalar</option>
            <option>Actividades con Animales</option>
            <option>Conoc.de Huellas</option>
            <option>Conoc.de Caza</option>
            <option>Encontrar Refugios</option>
            <option>Construir Trampas</option>
            <option>Ocultar Rastro</option>
            <option>Camuflage/Disfraces</option>
            <option>Pescar</option>
            <option>Hablar en Público</option>
            <option>Actuar</option>
            <option>Cantar</option>
            <option>Contar Historias</option>
            <option>Pictografía</option>
            <option>Conoc.de Montañas</option>
            <option>Conoc.de Bosques</option>
            <option>Conoc.de Cuevas</option>
            <option>Conoc.de Llanuras</option>
            <option>Conoc.de Pantanos</option>
            <option>Trabajar Cuero/Pieles</option>
            <option>Hacer Fuego</option>
            <option>Hacer Tatuajes</option>
            <option>Disfrazarse</option>
            <option>Intimidar</option>
            <option>Leer Mapas</option>
            <option>Bonificación Defensiva</option>
            <option>Resistencia a Esencia</option>
            <option>Resistencia a Canalización</option>
            <option>Resistencia al Miedo</option>
            <option>Resistencia a Venenos</option>
            <option>Resistencia a Enfermedades</option>
            <option>Resistencia al Calor</option>
            <option>Resistencia al Frío</option>
            <option>Resistencia a Electricidad</option>
          </select>
        </div>
        <div class="form-group">
          <label for="bon2" class=""
            >Bonificacion/penalizacion de la segunda habilidad
            relacionada</label
          >
          <input
            name="bon2"
            id="bon2"
            placeholder="Bonificacion"
            type="number"
            class="form-control"
            @change="handleInput($event)"
            :value="this.item.bon2"
          />
        </div>
        <div class="form-group">
          <label for="duracion" class="">Duración del item</label>
          <input
            name="duracion"
            id="duracion"
            placeholder="duración del item"
            type="number"
            class="form-control"
            @change="handleInput($event)"
            :value="this.item.duracion"
          />
        </div>

        <div
          v-if="
            item.categoria === 'Bebida' ||
              item.categoria === 'Alimento' ||
              item.categoria === 'Hierba'
          "
          class="form-row"
        >
          <div class="col-md-6">
            <div class="form-group">
              <label for="raciones" class="">Raciones no consumidas</label>
              <input
                name="noconsumidas"
                id="noconsumidas"
                placeholder="noconsumidas"
                type="number"
                class="form-control"
                @change="handleInput($event)"
                :value="this.item.noconsumidas"
              />
            </div>
          </div>
          <div class="col-md-6">
            <div class="form-group">
              <label for="raciones" class="">Raciones totales</label>
              <input
                name="raciones"
                id="raciones"
                placeholder="raciones"
                type="number"
                class="form-control"
                @change="handleInput($event)"
                :value="this.item.raciones"
              />
            </div>
          </div>
        </div>
        <div v-if="item.categoria === 'Armadura'" class="form-group">
          <label for="especial" class="">¿Son grebas o brazales?</label>
          <select
            name="especial"
            id="especial"
            class="form-control"
            @change="handleInput($event)"
            :value="this.item.especial"
          >
            <option>Ninguno</option>
            <option>grebas</option>
            <option>brazales</option>
          </select>
        </div>
        <div v-if="item.categoria === 'Arma'">
          <div class="form-group">
            <label for="especial" class="">¿Es un escudo o un carcaj?</label>
            <select
              name="especial"
              id="especial"
              class="form-control"
              @change="handleInput($event)"
              :value="this.item.especial"
            >
              <option>Ninguno</option>
              <option>escudo</option>
              <option>carcaj</option>
            </select>
          </div>
          <div
            v-if="this.item.especial && this.item.especial === 'carcaj'"
            class="form-row"
          >
            <div class="col-md-6">
              <div class="form-group">
                <label for="totalFlechas" class="">Total de flechas</label>
                <input
                  name="totalFlechas"
                  id="totalFlechas"
                  placeholder="totalFlechas"
                  type="number"
                  class="form-control"
                  @change="handleInput($event)"
                  :value="this.item.totalFlechas"
                />
              </div>
            </div>
            <div class="col-md-6">
              <div class="form-group">
                <label for="currentFlechas" class="">Flechas que quedan</label>
                <input
                  name="currentFlechas"
                  id="currentFlechas"
                  placeholder="currentFlechas"
                  type="number"
                  class="form-control"
                  @change="handleInput($event)"
                  :value="this.item.currentFlechas"
                />
              </div>
            </div>
          </div>
          <div class="form-group">
            <label for="limite pifia" class="">Limite de pifia</label>
            <input
              name="limite pifia"
              id="limite pifia"
              placeholder="limite de pifia"
              type="number"
              class="form-control"
              @change="handleInput($event)"
              :value="this.item['limite de pifia']"
            />
          </div>
          <div class="form-group">
            <label for="critico primario" class="">Critico primario</label>
            <select
              name="critico primario"
              id="critico primario"
              class="form-control"
              @change="handleInput($event)"
              :value="this.item['critico primario']"
            >
              <option></option>
              <option>PR</option>
              <option>AP</option>
              <option>TA</option>
              <option>PE</option>
              <option>DE</option>
            </select>
          </div>
          <div class="form-group">
            <label for="critico secundario" class="">Critico secundario</label>
            <select
              name="critico secundario"
              id="critico secundario"
              class="form-control"
              @change="handleInput($event)"
              :value="this.item['critico secundario']"
            >
              <option></option>
              <option>PR</option>
              <option>AP</option>
              <option>TA</option>
              <option>PE</option>
              <option>DE</option>
            </select>
          </div>
        </div>

        <footer id="my-modal___BV_modal_footer_" class="modal-footer">
          <button
            type="button"
            class="btn btn-secondary"
            @click="handleModal('hide')"
          >
            Cancel
          </button>
          <button
            type="button"
            class="btn btn-primary"
            @click="suboAInventario(item)"
          >
            Subir item
          </button>
        </footer>
      </form>
    </div>
  </div>
</template>

<script>
import * as firebase from "firebase/app";
import "firebase/storage";
import "firebase/database";

export default {
  data() {
    return {
      inventario: [],
      currentMap: "",
      currentInventario: [],
      uploadValue: 0,
      item: {
        slotid: null,
        cantMonedas: 0,
        moneda: "me",
        id: 0,
        kg: 0,
        url: ""
      }
    };
  },
  props: ["currentEmptySlotId", "mode", "selectedItem", "handleModal", "user"],
  methods: {
    handleInput(event) {
      console.log(event.target.value, parseInt(event.target.value));
      let value;
      isNaN(event.target.value)
        ? (value = event.target.value)
        : (value = parseFloat(event.target.value));
      if (event.target.name === "especial" && value === "Ninguno") {
        value = false;
      }
      this.$set(this.item, [event.target.name], value);
      console.log(this.item);
    },
    //Subo img del item
    handleUpload(event) {
      console.log(event.target.files[0]);
      const file = event.target.files[0];
      const storageRef = firebase.storage().ref(`/PJs/${file.name}`);
      const task = storageRef.put(file);
      task.on(
        "state_changed",
        snapshot => {
          let percentage =
            (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
          this.uploadValue = percentage;
        },
        error => {
          console.log(error.message);
        },
        () => {
          storageRef.getDownloadURL().then(url => {
            this.item.url = url;
          });
        }
      );
    },
    suboAInventario(newItem) {
      let newState = this.inventario;
      //Convierto el dinero
      let conversor;
      if (newItem.moneda === "me") {
        conversor = 10000;
      }
      if (newItem.moneda === "mc") {
        conversor = 1000;
      }
      if (newItem.moneda === "mb") {
        conversor = 100;
      }
      if (newItem.moneda === "mp") {
        conversor = 10;
      }
      if (newItem.moneda === "mo") {
        conversor = 1;
      }
      newItem.precio = newItem.cantMonedas / conversor;
      //Edit item
      if (this.mode === "edit") {
        let itemEdited = this.inventario.filter(item => item.id == newItem.id);
        let i = this.inventario.indexOf(itemEdited[0]);
        //replace item (edit)
        newState[i] = newItem;
        this.itemSelected = newItem;
        this.item = newItem;
        this.inventario = newState;
        this.uploadToDB(newState, newItem);
        this.handleModal("hide");
        //Create new item
      }
      if (!isNaN(parseInt(this.mode))) {
        newState.push(newItem);
        this.inventario = newState;
        this.uploadToDB(newState, newItem);
        this.handleModal("hide");
      }
    },
    deleteItem(item) {
      firebase
        .database()
        .ref(`/Dj/itemEditMode`)
        .set("delete");
      //Capture actual inventory
      let newState = this.inventario;
      //Capture index of item to erase
      let indexItem = this.inventario.indexOf(
        this.inventario.filter(i => i.id === item.id)[0]
      );
      //Delete element in the index
      newState.splice(indexItem, 1);
      this.inventario = newState;
      this.uploadToDB(newState, false);
      this.handleModal("hide");
    },
    uploadToDB(newState, newItem) {
      if (this.user === "Dj") {
        // debugger;
        if (this.currentInventario[0] === "pnj") {
          firebase
            .database()
            .ref(
              `/Aventuras/${this.$store.getters.getAventura}/Pnjs/${this.currentInventario[1]}/inventario`
            )
            .set(newState);
        }
        if (this.currentInventario[0] === "punto") {
          firebase
            .database()
            .ref(
              `/Aventuras/${this.$store.getters.getAventura}/mapas/${this.currentMap}/puntos/${this.currentInventario[1]}/inventario`
            )
            .set(newState);
        }
        if (this.currentInventario[0] === "Inventario general") {
          firebase
            .database()
            .ref(`/Dj/inventario`)
            .set(newState);
        }
        //Se fija si es delete o no
        if (this.mode === "delete") {
          firebase
            .database()
            .ref(`/Dj/itemSelected`)
            .set("");
        } else {
          firebase
            .database()
            .ref(`/Dj/itemSelected`)
            .set(newItem);
        }
        firebase
          .database()
          .ref(`/Dj/itemEditMode`)
          .set("none");
      }
      if (this.user != "Dj") {
        //Sos PJ y subis nuevo inventario
        firebase
          .database()
          .ref(`pjs/${this.user}/inventario`)
          .set(newState);
        //Si sos PJ y borraste un item
        if (this.mode === "delete") {
          firebase
            .database()
            .ref(`pjs/${this.user}/itemSelected`)
            .set("");
          //Si sos PJ y modificaste o creaste un item
        } else {
          firebase
            .database()
            .ref(`pjs/${this.user}/itemSelected`)
            .set(newItem);
        }
      }
      firebase
        .database()
        .ref(`pjs/${this.user}/itemEditMode`)
        .set("none");
    }
  },
  created() {
    let ref = firebase.database().ref(`/Dj`);
    ref.on("value", snapshot => {
      const dj = snapshot.val();
      this.currentInventario = dj.currentInventario;
    });
    if (this.user === "Dj") {
      let ref2 = firebase.database().ref(`/`);
      ref2.on("value", snapshot => {
        const game = snapshot.val();
        this.currentMap =
          game.Aventuras[this.$store.getters.getAventura].currentMap;
        if (this.currentInventario[0] === "pnj") {
          this.inventario =
            game.Aventuras[this.$store.getters.getAventura].Pnjs[
              this.currentInventario[1]
            ].inventario || [];
        }
        if (this.currentInventario[0] === "punto") {
          this.inventario =
            game.Aventuras[this.$store.getters.getAventura].mapas[
              this.currentMap
            ].puntos[this.currentInventario[1]].inventario || [];
        }
        if (this.currentInventario[0] === "Inventario general") {
          this.inventario = game.Dj.inventario || [];
        }
      });
    } else {
      let ref = firebase.database().ref(`pjs/${this.user}`);
      ref.on("value", snapshot => {
        const pj = snapshot.val();
        this.inventario = pj.inventario;
      });
    }
  },
  mounted() {
    //Si editamos el item
    if (this.mode === "edit") {
      this.item = Object.assign({}, this.item, this.selectedItem);
    }
    if (
      this.mode !== "edit" &&
      this.mode !== "delete" &&
      this.mode !== "none"
    ) {
      //Si es nuevo el item
      this.item.slotid = parseInt(this.mode);
      (this.item.cantMonedas = 0),
        (this.item.moneda = "me"),
        (this.item.id = this.inventario[this.inventario.length - 1].id + 1);
    }
  },
  beforeDestroy() {
    if (this.user === "Dj") {
      firebase
        .database()
        .ref(`Dj/itemEditMode`)
        .set("none");
    } else {
      firebase
        .database()
        .ref(`pjs/${this.user}/itemEditMode`)
        .set("none");
    }
  }
};
</script>

<style lang="css" scoped></style>
