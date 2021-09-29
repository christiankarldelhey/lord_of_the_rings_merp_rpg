<template>
  <div class="modal-body">
    <label v-if="!showReserva && selectedPnj == 'newPnj'"
      >Usar un pnj de la reserva?</label
    >
    <label v-if="showReserva && selectedPnj == 'newPnj'"
      >Crear un pnj de cero?</label
    >
    <b-form-checkbox
      v-if="step === 1"
      v-model="showReserva"
      name="check-button"
      switch
    >
    </b-form-checkbox>
    <div v-if="showReserva">
      <div class="row my-3">
        <div
          v-for="(pnj, i) in Object.keys(reserva)"
          class="col-3 text-center"
          @click="selected = pnj"
          :key="i"
          :class="selected === pnj ? 'active' : 'inactive'"
          style="cursor: pointer"
        >
          <img width="120" :src="reserva[pnj].min" alt="" />
          <div class="mt-2">
            <p class="mb-0">{{ pnj }} ({{ reserva[pnj].oficio }})</p>
            <p class="mb-0">{{ reserva[pnj].raza }}</p>
            <p class="mb-0">
              {{ reserva[pnj].profesion }} (n:{{ reserva[pnj].nivel }}/pv:{{
                reserva[pnj].habilidades.totalPv
              }})
            </p>
          </div>
        </div>
      </div>
      <footer id="my-modal___BV_modal_footer_" class="modal-footer">
        <button
          type="button"
          class="btn btn-merp"
          @click="handlePnjModal('sidebar-criatura', 'hide')"
        >
          Cancel
        </button>
        <button
          type="button"
          class="btn btn-merp-alert"
          @click="deletePnj(item.nombre)"
        >
          Borrar pnj de reserva
        </button>
        <button type="button" class="btn btn-merp" @click="editPnj(selected)">
          Usar {{ selected }}
        </button>
      </footer>
    </div>
    <form v-if="step === 1 && !showReserva" class="">
      <div class="form-group">
        <label for="raza" class="">Raza</label>
        <select
          name="raza"
          id="raza"
          class="form-control"
          @change="handleInput($event)"
          :value="this.item.raza"
        >
          <option v-for="(raza, i) in getArray(pnjsRaza, 'name')" :key="i">{{
            raza
          }}</option>
        </select>
      </div>
      <div class="form-group">
        <label for="profesion" class="">Profesion</label>
        <select
          name="profesion"
          id="profesion"
          class="form-control"
          @change="handleInput($event)"
          :value="this.item.profesion"
        >
          <option v-for="(prof, i) in getArray(pnjsProf, 'name')" :key="i">{{
            prof
          }}</option>
        </select>
      </div>
      <div
        v-if="
          this.item.profesion === 'mago' || this.item.profesion === 'animista'
        "
        class="form-group"
      >
        <label for="listaHechizos" class="">Listas de hechizos</label>
        <select
          name="listaHechizos"
          id="listaHechizos"
          class="form-control"
          @change="handleInput($event)"
          :value="this.item.listaHechizos"
        >
          <template v-if="this.item.profesion === 'mago'">
            <option selected="selected">Mago</option>
            <option>Conjurador</option>
            <option>Mago de guerra</option>
          </template>
          <template v-if="this.item.profesion === 'animista'">
            <option selected="selected">Animista</option>
            <option>Nigromante</option>
            <option>Hechicero</option>
          </template>
        </select>
      </div>
      <div class="form-group">
        <label for="oficio" class="">Oficio</label>
        <input
          name="oficio"
          id="oficio"
          placeholder="description"
          type="text"
          class="form-control"
          @change="handleInput($event)"
          :value="this.item.oficio"
        />
      </div>
      <div>
        <label class="typo__label">Nombres de {{ this.item.raza }}</label>
        <multiselect
          v-model="item.nombre"
          :options="nombresRaza"
          :multiple="false"
          :searchable="true"
          :preserve-search="true"
          placeholder="Elegi los nombres"
        >
        </multiselect>
      </div>
      <div class="form-group">
        <label for="nombre" class="">Nombre</label>
        <input
          name="nombre"
          id="nombre"
          placeholder="description"
          type="text"
          class="form-control"
          @change="handleInput($event)"
          :value="this.item.nombre"
        />
      </div>
      <div class="form-group">
        <label for="nivel" class="">Nivel</label>
        <select
          name="nivel"
          id="nivel"
          class="form-control"
          @change="handleInput($event)"
          :value="this.item.nivel"
        >
          <option v-for="(number, i) in 10" :key="i">{{ number }}</option>
        </select>
      </div>
      <div class="form-group">
        <label for="sexo" class="">Sexo</label>
        <select
          name="sexo"
          id="sexo"
          class="form-control"
          @change="handleInput($event)"
          :value="this.item.sexo"
        >
          <option>Masculino</option>
          <option>Femenino</option>
        </select>
      </div>
      <div class="form-group">
        <label for="armas1" class="">Habilidad en armas principal</label>
        <select
          name="armas1"
          id="armas1"
          class="form-control"
          @change="handleInput($event)"
          :value="this.item.armas1"
        >
          <option
            v-for="(arma, i) in getArray(habilidadesArmas, 'name')"
            :key="i"
            >{{ arma }}</option
          >
        </select>
      </div>
      <div class="form-group">
        <label for="armas2" class="">Habilidad en armas secundaria</label>
        <select
          name="armas2"
          id="armas2"
          class="form-control"
          @change="handleInput($event)"
          :value="this.item.armas2"
        >
          <option
            v-for="(arma, i) in getArray(habilidadesArmas, 'name')"
            :key="i"
            >{{ arma }}</option
          >
        </select>
      </div>
      <!-- <div class="form-group">
        <label for="armas3" class="">Habilidad en armas terciaria</label>
            <select 
            name="armas3" 
            id="armas3" 
            class="form-control"
            @change="handleInput($event)"
            :value= "this.item.armas3"
            >
                <option
                v-for="(arma, i) in getArray(habilidadesArmas, 'name')"
                :key="i"
                >{{arma}}</option>
            </select>
        </div> -->
      <!-- <div class="form-group">
        <label for="armas4" class="">Habilidad en armas cuarta</label>
            <select 
            name="armas4" 
            id="armas4" 
            class="form-control"
            @change="handleInput($event)"
            :value= "this.item.armas4"
            >
                <option
                v-for="(arma, i) in getArray(habilidadesArmas, 'name')"
                :key="i"
                >{{arma}}</option>
            </select>
        </div> -->
      <div class="form-group">
        <label for="description" class="">Descripción del personaje</label>
        <textarea
          name="description"
          @change="handleInput($event)"
          id="description"
          placeholder="descripción"
          type="text"
          class="form-control"
          :value="this.item.description"
          rows="4"
        >
        </textarea>
      </div>
      <div v-if="item.raza">
        <pnj-gallery
          :key="this.item.raza"
          :raza="item.raza"
          :pickImage="pickImage"
        >
        </pnj-gallery>
      </div>
      <div class="form-group">
        <label for="examplePassword" class="">Subi la imagen</label>
        <input
          name="file"
          id="exampleFile"
          type="file"
          class="form-control-file"
          @change="handleUpload($event, 'url')"
        />
        <progress class="col-4" :value="this.uploadValue" max="100"> </progress>
        <div class="col-12">
          <img width="150" :src="this.item.url" alt="" />
        </div>
      </div>
      <div class="form-group">
        <label for="examplePassword" class=""
          >Subi la miniatura.
          <a
            style="color: white;"
            target="_blank"
            href="https://crop-circle.imageonline.co/es/"
            >Acá</a
          >
          podés recortarla de la que acabas de subir.
        </label>
        <input
          name="file"
          id="exampleFile"
          type="file"
          class="form-control-file"
          @change="handleUpload($event, 'min')"
        />
        <progress class="col-4" :value="this.uploadValue2" max="100">
        </progress>
        <div class="col-12">
          <img width="60" :src="this.item.min" alt="" />
        </div>
      </div>

      <footer id="my-modal___BV_modal_footer_" class="modal-footer">
        <button
          type="button"
          class="btn btn-secondary"
          @click="handleModal('sidebar-pnj', 'hide')"
        >
          Cancel
        </button>
        <button type="button" class="btn btn-primary" @click="findPnj">
          Siguiente
        </button>
      </footer>
    </form>

    <!-- STEP 2 -->

    <form v-if="step === 2">
      <div class="row">
        <div class="col-sm-4 pr-0">
          <img :src="this.item.url" width="200" alt="" />
        </div>

        <div class="col-sm-8 pl-0">
          <div class="row rows-tabla">
            <div class="col-3 celda-rows-tabla py-2"><p>Nombre</p></div>
            <div class="col-9 celda-rows-tabla py-2">
              <p>{{ this.item.nombre }} ({{ this.item.oficio }})</p>
            </div>
          </div>
          <div class="row rows-tabla">
            <div class="col-3 celda-rows-tabla py-2"><p>Raza</p></div>
            <div class="col-9 celda-rows-tabla py-2">
              <p>{{ this.item.raza }}</p>
            </div>
          </div>
          <div class="row rows-tabla">
            <div class="col-3 celda-rows-tabla py-2"><p>Profesion</p></div>
            <div class="col-9 celda-rows-tabla py-2">
              <p>{{ this.item.profesion }} nivel {{ this.item.nivel }}</p>
            </div>
          </div>
          <div class="row rows-tabla">
            <div class="col-3 celda-rows-tabla py-2"><p>P. de vida</p></div>
            <div class="col-9 celda-rows-tabla py-2">
              <p>
                {{ this.item.habilidades.totalPv }}
                <span>/{{ this.item.habilidades.totalPv }}</span>
              </p>
            </div>
          </div>
          <div class="row rows-tabla">
            <div class="col-3 celda-rows-tabla py-2"><p>Descripción</p></div>
            <div class="col-9 celda-rows-tabla py-2">
              <div class="form-group">
                <textarea
                  name="description"
                  @change="handleInput($event)"
                  id="description"
                  placeholder="descripción"
                  type="text"
                  class="form-control"
                  :value="this.item.description"
                  rows="4"
                >
                </textarea>
              </div>
            </div>
          </div>
          <div class="row rows-tabla">
            <div class="col-3 celda-rows-tabla py-2"><p>Mapa</p></div>
            <div class="col-9 celda-rows-tabla py-2">
              <select
                name="mapa"
                id="mapa"
                class="form-control"
                @change="handleInput($event)"
                :value="this.item.mapa"
              >
                <option>GUARDAR EN RESERVA DE PNJS</option>
                <option v-for="(map, i) in Object.keys(mapas)" :key="i">{{
                  map
                }}</option>
              </select>
            </div>
          </div>
          <div class="row rows-tabla">
            <div class="col-3 celda-rows-tabla py-2"><p>Idiomas</p></div>
            <div class="col-9 celda-rows-tabla py-2">
              <span v-for="(idioma, key, i) in item.idiomas" :key="i"
                >{{ key }}({{ idioma }})
              </span>
            </div>
          </div>
        </div>
      </div>

      <div class="pt-2">
        <strong class="pb-3">Caracteristicas de {{ this.item.nombre }}</strong>
        <div class="form-row">
          <div v-for="(car, key, i) in item.carac" :key="i" class="col-1-5">
            <div class="form-group">
              <label for="precio">{{ key }}</label>
              <input
                :name="key"
                :value="car"
                @change="handleCarac($event)"
                placeholder=""
                type="number"
                class="form-control"
              />
            </div>
          </div>
        </div>

        <div class="row rows-tabla">
          <div class="col-4 celda-rows-tabla py-2">
            <p>
              Estado
            </p>
          </div>
          <div class="col-4 celda-rows-tabla py-2"><p>Valor</p></div>

          <div class="col-4"></div>
        </div>
        <div class="row rows-tabla">
          <div class="col-4 celda-rows-tabla py-2">
            <p>&nbsp;&nbsp;Visible para los Pjs</p>
          </div>
          <div class="col-4 celda-rows-tabla py-0">
            <div class="form-group py-2 mb-0">
              <div class="form-check form-check-inline">
                <input
                  class="form-check-input"
                  type="radio"
                  name="inlineRadioOptions2"
                  id="visible"
                  :checked="item.estado.Visible.status === false"
                  @click="item.estado.Visible.status = false"
                  :value="item.estado.Visible.status"
                />
                <label class="form-check-label" for="inlineRadio1">No </label>
              </div>
              <div class="form-check form-check-inline">
                <input
                  class="form-check-input"
                  type="radio"
                  name="inlineRadioOptions2"
                  :checked="item.estado.Visible.status === true"
                  @click="item.estado.Visible.status = true"
                  id="visible2"
                  :value="item.estado.Visible.status"
                />
                <label class="form-check-label" for="inlineRadio2">Si</label>
              </div>
            </div>
          </div>

          <div class="col-4"></div>
        </div>
        <div class="row rows-tabla">
          <div class="col-4 celda-rows-tabla py-2">
            <p>&nbsp;&nbsp;Puntos de vida</p>
          </div>
          <div class="col-2 celda-rows-tabla py-0">
            <div class="form-group py-0 mb-0">
              <input
                name="currentPv"
                id="currentPv"
                placeholder="description"
                @change="handleHab($event)"
                type="number"
                :value="item.habilidades.currentPv"
                class="form-control"
              />
            </div>
          </div>
          <div class="col-2 celda-rows-tabla py-0">
            <div class="form-group py-0 mb-0">
              <input
                disabled
                name="Actividad"
                id="Actividad"
                placeholder="description"
                type="number"
                :value="item.habilidades.totalPv"
                class="form-control"
              />
            </div>
          </div>
          <div class="col-4"></div>
        </div>
        <div class="row rows-tabla">
          <div class="col-4 celda-rows-tabla py-2">
            <p>&nbsp;&nbsp;Aturdido</p>
          </div>
          <div class="col-2 celda-rows-tabla py-0">
            <div class="form-group py-2 mb-0">
              <div class="form-check form-check-inline">
                <input
                  class="form-check-input"
                  type="radio"
                  name="inlineRadioOptions"
                  id="inlineRadio1"
                  :checked="item.estado.Aturdido.status === false"
                  @click="item.estado.Aturdido.status = false"
                  :value="item.estado.Aturdido.status"
                />
                <label class="form-check-label" for="inlineRadio1">No</label>
              </div>
              <div class="form-check form-check-inline">
                <input
                  class="form-check-input"
                  type="radio"
                  name="inlineRadioOptions"
                  :checked="item.estado.Aturdido.status === true"
                  @click="item.estado.Aturdido.status = true"
                  id="inlineRadio2"
                  :value="item.estado.Aturdido.status"
                />
                <label class="form-check-label" for="inlineRadio2">Si</label>
              </div>
            </div>
          </div>
          <div class="col-2 celda-rows-tabla py-0">
            <div class="form-group py-0 mb-0">
              <input
                name="Aturdido"
                id="duracion"
                placeholder="description"
                type="number"
                @change="handleEstado($event)"
                :value="item.estado.Aturdido.duracion"
                class="form-control"
              />
            </div>
          </div>
          <div class="col-4"></div>
        </div>
        <div class="row rows-tabla">
          <div class="col-4 celda-rows-tabla py-2">
            <p>&nbsp;&nbsp;Bon/Pen a la actividad</p>
          </div>
          <div class="col-2 celda-rows-tabla py-0">
            <div class="form-group py-0 mb-0">
              <input
                name="Actividad"
                id="value"
                placeholder="description"
                type="number"
                @change="handleEstado($event)"
                :value="item.estado.Actividad.value"
                class="form-control"
              />
            </div>
          </div>
          <div class="col-2 celda-rows-tabla py-0">
            <div class="form-group py-0 mb-0">
              <input
                name="Actividad"
                id="duracion"
                placeholder="description"
                type="number"
                @change="handleEstado($event)"
                :value="item.estado.Actividad.duracion"
                class="form-control"
              />
            </div>
          </div>
          <div class="col-4"></div>
        </div>
        <div class="row rows-tabla mb-4">
          <div class="col-4 celda-rows-tabla py-2">
            <p>&nbsp;&nbsp;Puntos de vida por asalto</p>
          </div>
          <div class="col-2 celda-rows-tabla py-0">
            <div class="form-group py-0 mb-0">
              <input
                name="Puntos por asalto"
                id="pv"
                placeholder="description"
                type="number"
                @change="handleEstado($event)"
                :value="item.estado['Puntos por asalto'].pv"
                class="form-control"
              />
            </div>
          </div>
          <div class="col-2 celda-rows-tabla py-0">
            <div class="form-group py-0 mb-0">
              <input
                name="Puntos por asalto"
                id="duracion"
                placeholder="description"
                type="number"
                @change="handleEstado($event)"
                :value="item.estado['Puntos por asalto'].duracion"
                class="form-control"
              />
            </div>
          </div>
          <div class="col-4"></div>
        </div>

        <h4>Magia</h4>
        <div v-for="(hab, key, i) in item.magia" :key="i">
          <div class="row mt-4">
            <div class="col-1 celda-rows-tabla py-2"><b>Sel.</b></div>
            <div class="col-4 celda-rows-tabla py-2">
              <b> {{ key }} ({{ hab[0].lista }}) </b>
            </div>
            <div class="col-7 celda-rows-tabla py-2"><b>Descripción</b></div>
          </div>

          <div v-for="(hechizo, i2) in item.magia[key]" :key="i2" class="row">
            <template v-if="hechizo.nivel <= item.nivel">
              <div class="col-1 celda-rows-tabla  py-2">
                <b-form-checkbox
                  :id="hechizo.title"
                  v-model="item.magia[key][i2].aprendido"
                  :name="hechizo.title"
                  :value="true"
                  :unchecked-value="false"
                >
                </b-form-checkbox>
              </div>
              <div class="col-4 celda-rows-tabla  py-2">
                <p>
                  <b>{{ hechizo.nivel }}. </b>{{ hechizo.title }} ({{
                    hechizo.tipo
                  }})
                </p>
              </div>
              <div class="col-7 celda-rows-tabla  py-2">
                <small>{{ hechizo.desc }}</small>
              </div>
            </template>
          </div>
        </div>

        <div class="row rows-tabla">
          <div class="col-4 celda-rows-tabla py-2">
            <b>
              Habilidad
            </b>
          </div>
          <div class="col-2 celda-rows-tabla py-2"><b>Normal</b></div>
          <div class="col-2 celda-rows-tabla py-2">
            <b> Caracteristica </b>
            <span class="caracs float-right"> </span>
          </div>
          <div class="col-1 celda-rows-tabla py-2"><b>Obj.</b></div>
          <div class="col-3 celda-rows-tabla py-2 total">
            <strong>Total</strong>
            <strong class="float-right"></strong>
          </div>
        </div>
        <div
          v-for="(hab, key, i) in item.habilidades"
          :key="i"
          class="row rows-tabla"
        >
          <div class="col-4 celda-rows-tabla py-2">
            <p>&nbsp;&nbsp;{{ key }}</p>
          </div>

          <div class="col-2 celda-rows-tabla py-0">
            <div class="form-group py-0 mb-0">
              <input
                :name="key"
                :id="key"
                placeholder="description"
                type="text"
                class="form-control"
                @change="handleHab($event)"
                :value="hab"
              />
            </div>
          </div>

          <div class="col-2 celda-rows-tabla py-2">
            <span> {{ getPromedio(habilidades, key) }} </span>
            <span class="caracs float-right">
              {{ filterByValue(habilidades, key, "caractxt") }}
            </span>
          </div>
          <div class="col-1 celda-rows-tabla py-2"><p></p></div>
          <div class="col-3 celda-rows-tabla py-2 total">
            <strong></strong> {{ getPromedio(habilidades, key) + hab }}
            <strong class="float-right">{{
              filterByValue(habilidades, key, "type")
            }}</strong>
            <i
              aria-hidden="true"
              class="fa fa- float-right"
              role="button"
              tabindex="0"
            ></i>
          </div>
        </div>
      </div>

      <footer id="my-modal___BV_modal_footer_" class="modal-footer">
        <button
          type="button"
          class="btn btn-secondary"
          @click="handleModal('sidebar-pnj', 'hide')"
        >
          Cancel
        </button>
        <button
          v-if="selectedPnj != 'newPnj'"
          type="button"
          class="btn btn-danger"
          @click="deletePnj(selectedPnj)"
        >
          Borrar Pnj
        </button>
        <button type="button" class="btn btn-primary" @click="uploadPnj">
          Subir PNJ
        </button>
      </footer>
    </form>
  </div>
</template>

<script>
import * as firebase from "firebase/app";
import "firebase/storage";
import "firebase/database";
import Multiselect from "vue-multiselect";
import PnjGallery from "~/components/pnj-gallery.vue";
import PnjRaza from "~/store/pnj-raza.json";
import Pnjs from "~/store/pnjs.json";
import Habilidades from "~/store/guia-habilidades.json";
import Names from "~/store/pnj-names.json";
import Magia from "~/store/magia.json";

export default {
  data() {
    return {
      reserva: "",
      selected: "",
      showReserva: false,
      aventura: null,
      step: 1,
      uploadValue: 0,
      uploadValue2: 0,
      nombresRaza: ["Tito"],
      previousMap: null,
      item: {
        url:
          "https://www.kindpng.com/picc/m/24-248253_user-profile-default-image-png-clipart-png-download.png"
      },
      pnjsRaza: PnjRaza,
      pnjsProf: Pnjs,
      habilidades: Habilidades,
      habilidadesArmas: null
    };
  },
  methods: {
    editPnj(name) {
      this.showReserva = false;
      this.step = 1;
      this.item = this.reserva[name];
      this.selectedPnj = "newPnj";
    },
    findPnj() {
      this.step = 2;
      //Traigo las habilidades
      let habilidades = this.pnjsProf.filter(
        r => r.name === this.item.profesion && r.nivel === this.item.nivel
      );
      habilidades = habilidades[0];
      delete habilidades.name;
      delete habilidades.nivel;
      habilidades = { habilidades };
      //Traigo la magia
      if (
        this.item.profesion === "mago" ||
        this.item.profesion === "animista"
      ) {
        this.item.magia = Magia[this.item.listaHechizos];
      } else {
        this.item.magia = false;
      }
      //Traigo las caracteristicas de la raza
      let carac = this.pnjsRaza.filter(r => r.name === this.item.raza);
      carac = carac[0];
      delete carac.name;
      carac = { carac };
      //Limpio todo
      this.item = Object.assign({}, this.item, carac);
      this.item = Object.assign({}, this.item, habilidades);
      this.$set(
        this.item.habilidades,
        [this.item.armas1],
        this.item.habilidades["Arma principal"]
      );
      this.$set(
        this.item.habilidades,
        [this.item.armas2],
        this.item.habilidades["Arma secundaria"]
      );
      ["armas1", "armas2"].forEach(elem => delete this.item[elem]);
      delete this.item.habilidades["Arma cuarta"];
      delete this.item.habilidades["Arma terciaria"];
      delete this.item.habilidades["Arma secundaria"];
      delete this.item.habilidades["Arma principal"];
      this.item.habilidades[this.item.oficio] = this.item.habilidades.Oficio;
      delete this.item.habilidades.Oficio;
      //Tiro nuevas armaduras de la version nueva de MERP
      this.item.habilidades["Cuero Tachonado (ct)"] = this.item.habilidades[
        "Cuero Endurecido (ce)"
      ];
      this.item.habilidades["Placas"] = this.item.habilidades[
        "Cota de Malla (cm)"
      ];
      this.item.habilidades["Cota de Placas (pl)"] = this.item.habilidades[
        "Cota de Malla (cm)"
      ];
      //Le adjudicamos una armadura
      this.item.armadura = {
        "Sin Armadura (sa)": this.item.habilidades["Sin Armadura (sa)"]
      };
      this.item.idiomas = this.item.carac.idiomas;
      delete this.item.carac.idiomas;
      //Le adjudicamos el estado de salud
      this.item.estado = {
        "Puntos por asalto": {
          pv: 0,
          duracion: 0
        },
        Visible: {
          status: false
        },
        salud: "saludable",
        Aturdido: {
          status: false,
          duracion: 0
        },
        Actividad: {
          value: 0,
          duracion: 0,
          hambre: 0,
          sed: 0,
          cansancio: 0,
          total: 0
        }
      };
      //Le indicamos el currentPv basados en el total de Pv
      this.item.habilidades.currentPv = this.item.habilidades.totalPv;
      //Le adjudicamos el mapa al PNJ
      this.item.mapa = this.currentMap;
      //Agregamos elementos en la mano
      this.item.enMano = {
        der: { name: "Mano vacía" },
        izq: { name: "Mano vacía" }
      };
    },
    filterByValue(info, value, type) {
      let result = info.filter(r => r.name === value);
      if (result.length > 0) {
        return result[0][type];
      } else {
        return "-";
      }
    },
    getPromedio(info, value) {
      let result = info.filter(r => r.name === value);
      if (result.length !== 0) {
        let val1 = this.item.carac[result[0].carac1];
        let val2 = this.item.carac[result[0].carac2];
        result = Math.floor((val1 + val2) / 2);
        if (isNaN(result)) {
          return 0;
        } else {
          return result;
        }
      } else {
        return 0;
      }
    },
    getArray(data, key) {
      let newarray = [];
      data.forEach(function(obj, index) {
        newarray[index] = obj[key];
      });
      newarray = [...new Set(newarray)];
      return newarray;
    },
    handleEstado(e) {
      console.log("averr", e.target.name, e.target.id);
      this.item.estado[e.target.name][e.target.id] = e.target.value;
    },
    handleCarac(event) {
      let value;
      isNaN(event.target.value)
        ? (value = event.target.value)
        : (value = parseInt(event.target.value));
      this.$set(this.item.carac, [event.target.name], value);
    },
    handleHab(event) {
      let value;
      isNaN(event.target.value)
        ? (value = event.target.value)
        : (value = parseInt(event.target.value));
      this.$set(this.item.habilidades, [event.target.name], value);
    },
    handleInput(event) {
      let value;
      isNaN(event.target.value)
        ? (value = event.target.value)
        : (value = parseInt(event.target.value));
      this.$set(this.item, [event.target.name], value);
      console.log(this.item);
    },
    //Subo img del mapa
    handleUpload(event, type) {
      const file = event.target.files[0];
      const storageRef = firebase
        .storage()
        .ref(`/Aventuras/${this.$store.getters.getAventura}/Pnjs/${file.name}`);
      const task = storageRef.put(file);
      task.on(
        "state_changed",
        snapshot => {
          let percentage =
            (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
          type === "url"
            ? (this.uploadValue = percentage)
            : (this.uploadValue2 = percentage);
        },
        error => {
          console.log(error.message);
        },
        () => {
          storageRef.getDownloadURL().then(url => {
            this.item[type] = url;
          });
        }
      );
    },
    uploadPnj() {
      //Si no hay que guardarlo en reserva
      if (this.item.mapa !== "GUARDAR EN RESERVA DE PNJS") {
        //Primero subo pnj
        firebase
          .database()
          .ref(
            `/Aventuras/${this.$store.getters.getAventura}/Pnjs/${this.item.nombre}`
          )
          .set(this.item);
        //Subimos el nombre del pnj a la info del mapa nuevo
        console.log("this.item.mapa1", this.item.mapa);
        let arrayPnjs = this.mapas[this.item.mapa].pnjs;
        if (arrayPnjs === undefined) {
          arrayPnjs = [];
        }
        arrayPnjs.push(this.item.nombre);
        arrayPnjs = [...new Set(arrayPnjs)];
        // console.log(arrayPnjs)
        firebase
          .database()
          .ref(
            `/Aventuras/${this.$store.getters.getAventura}/mapas/${this.item.mapa}/pnjs`
          )
          .set(arrayPnjs);
        //y lo borramos del mapa anterior si no estaba antes en reserva y sino dejo de existir el mapa anterior
        if (
          this.previousMap != null &&
          this.aventura.mapas[this.previousMap] &&
          this.previousMap != "GUARDAR EN RESERVA DE PNJS"
        ) {
          console.log("cambiosss");
          let pnjList = this.aventura.mapas[this.previousMap].pnjs;
          console.log("prev", this.previousMap);
          console.log(pnjList);
          let index = pnjList.indexOf(this.item.nombre);
          if (index != -1) {
            pnjList.splice(index, 1);
          }
          console.log(pnjList);
          firebase
            .database()
            .ref(
              `/Aventuras/${this.$store.getters.getAventura}/mapas/${this.previousMap}/pnjs`
            )
            .set(pnjList);
        }
        //Si el inventario no existe
        if (this.item.inventario === undefined) {
          let inventarioVacio = [""];
          firebase
            .database()
            .ref(
              `/Aventuras/${this.$store.getters.getAventura}/Pnjs/${this.item.nombre}/inventario`
            )
            .set(inventarioVacio);
        }
        //Cambio posicion
        if (!this.aventura.currentPercentagePos[this.item.nombre]) {
          firebase
            .database()
            .ref(
              `/Aventuras/${this.$store.getters.getAventura}/currentPercentagePos/${this.item.nombre}`
            )
            .set([50, 50]);
        }
      } else {
        //Subo pnj a la reserva
        firebase
          .database()
          .ref(`/Assets/pnjs/${this.item.nombre}`)
          .set(this.item);
      }
      this.handleModal("sidebar-pnj", "hide");
      this.selectElement("", "currentPnj");
    },
    pickImage(image) {
      this.item.url = image;
    }
  },
  props: [
    "selectedPnj",
    "handleModal",
    "deletePnj",
    "currentMap",
    "mapas",
    "selectElement"
  ],
  created() {
    console.log(this.selectedPnj);
    console.log("razas", PnjRaza);
    let ref2 = firebase.database().ref(`/Assets`);
    ref2.on("value", snapshot => {
      const assets = snapshot.val();
      this.reserva = assets.pnjs || [];
    });
    if (this.selectedPnj != "newPnj") {
      this.step = 1;
      // let ref = firebase.database().ref(`/Aventuras/${this.$store.getters.getAventura}/Pnjs/${this.selectedPnj}`);
      let ref = firebase
        .database()
        .ref(`/Aventuras/${this.$store.getters.getAventura}`);
      ref.on("value", snapshot => {
        const aventura = snapshot.val();
        this.item = aventura.Pnjs[this.selectedPnj];
        this.aventura = aventura;
      });
      //Si es nuevo
    } else {
      let ref = firebase
        .database()
        .ref(`/Aventuras/${this.$store.getters.getAventura}`);
      ref.on("value", snapshot => {
        const aventura = snapshot.val();
        this.aventura = aventura;
      });
    }
    if (this.habilidades) {
      this.habilidadesArmas = this.habilidades.filter(
        r => r.category === "Habilidades en Armas"
      );
      console.log(this.habilidadesArmas);
    }
  },
  watch: {
    //Cargo los nombres por raza
    "item.raza": function(newVal, oldVal) {
      let result = Names.filter(r => r.razas.some(j => j === this.item.raza));
      this.nombresRaza = result[0].nombres;
    },
    //Si cambia de mapa lo elimino del anterior
    "item.mapa": function(newVal, oldVal) {
      console.log("cambios");
      this.previousMap = oldVal;
    }
  },
  components: {
    PnjGallery
  }
};
</script>

<style lang="css" scoped>
.inactive img {
  filter: grayscale(1);
}
.active img {
  filter: grayscale(0);
}
</style>
