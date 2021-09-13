<template>
  <div>
    <div class="sidebar-dj-body">
      <!-- PLAYERSCARROUSEL -->
      <div
        v-if="partida.status && !showLogs && !partida.resolveAssault"
        class="card mb-0 aventuras-card mb-2"
        style="background-color: rgba(6, 6, 6, 0.4) !important;
    background-size: cover; border: 2.5px solid rgba(6, 6, 6, 0.6) !important;"
      >
        <div class="card-body my-0 py-0 mx-0 px-1" style="">
          <div class="row mb-2">
            <div class="col-12">
              <i
                @click="moveInGallery('-')"
                style="font-size:18px; opacity:0.8; padding-top:12px;"
                class="pl-1 pr-1 fa fa-chevron-left"
                aria-hidden="true"
              ></i>

              <img
                v-for="(pj, i) in Object.keys(pnjs).slice(
                  galleryIndex,
                  galleryEnd
                )"
                class="mx-1"
                :class="{
                  active: pnjs[pj].nombre === playerTurn,
                  inactive: pnjs[pj].nombre !== playerTurn,
                  finished: partida.temp[pnjs[pj].nombre].pjFinishedTurn
                }"
                :key="i"
                height="38"
                @click="changePj(pnjs[pj].nombre)"
                :src="pnjs[pj].min"
                alt="pj"
              />

              <i
                @click="moveInGallery('+')"
                style="font-size:18px; opacity:0.8; padding-top:12px;"
                class="pl-1 pr-1 fa fa-chevron-right pull-right"
                aria-hidden="true"
              ></i>
            </div>
          </div>
        </div>
      </div>

      <div class="card mb-0 aventuras-card">
        <div
          class="card-body"
          style="height: calc(100vh - 140px); overflow: scroll; padding: 0.7rem;"
        >
          <div class="col-12">
            <b-form-checkbox
              class="pull-right mt-2"
              @change="showLogs = !showLogs"
              name="check-button"
              switch
            >
            </b-form-checkbox>
          </div>

          <!-- OLDLOGS -->
          <template v-if="showLogs">
            <h6 class="pt-0 mt-2 mb-4" style="font-style: italic;">
              Acciones pasadas
            </h6>
            <div
              v-for="(partida, i) in this.totalLogs"
              :key="i"
              class="my-2 pb-3 pt-2"
            >
              <h6>{{ partida.map }}, {{ getDate(partida.date) }}</h6>
              <p class="mb-0 aventura-text">Asalto: {{ partida.number }}</p>
              <div
                class="pb-3 mb-2 card"
                style="background-color: rgba(255,255,255, 0.1)!important; padding: 10px;"
                v-for="(log, i) in partida.log"
                :key="i"
              >
                <div class="row mb-3">
                  <div v-if="log.min" class="mb-0 col-2">
                    <img
                      :src="`${log.min}`"
                      class="mr-3"
                      alt=""
                      style="height:47px; width:47px; cursor: pointer; filter: grayscale(100%);"
                      :id="log.min"
                    />
                  </div>
                  <div class="col-10 pr-0">
                    <div class="py-2">
                      <span style="font-weight: 500; margin-bottom: 5px;">
                        {{ log.player }} - {{ log.accion }}
                      </span>
                      <br />
                      <span class="aventura-text">
                        {{ log.habilidad }}
                      </span>
                    </div>
                  </div>
                </div>
                <div class="row mb-3 col-12">
                  <p
                    class="aventura-text"
                    v-if="log.resultado"
                    v-html="log.resultado"
                  ></p>
                  <span
                    class="aventura-text"
                    v-if="log.observaciones"
                    v-html="log.observaciones"
                  ></span>
                </div>
              </div>
            </div>
          </template>

          <!-- ASSAULTMENU -->
          <template v-if="!partida.status && !showLogs">
            <h5 style="font-weight:400;" class="mt-2">Asalto finalizado</h5>
            <p class="mt-4" style="font-size:15px;">
              En esta instancia si querés podés cambiar de mapa y/o adelantar
              horas en la aventura. Cuando este todo listo podes iniciar un
              nuevo asalto.
            </p>
            <div class="row mt-4">
              <div class="col-12">
                <h6>
                  ¿Pasar horas?
                </h6>
                <h6 class="mt-3" style="font-weight:400">
                  <i
                    @click="passHours('-')"
                    style="font-size:18px;"
                    class="pl-2 pr-2 fa fa-chevron-left pull-left"
                    aria-hidden="true"
                  ></i
                  ><span class="text-center">{{ getDate(this.testDate) }}</span>
                  <i
                    @click="passHours('+')"
                    style="font-size:18px;"
                    class="pl-2 pr-2 fa fa-chevron-right pull-right"
                    aria-hidden="true"
                  ></i>
                </h6>
                <button
                  type="button"
                  @click="confirmNewTime"
                  class="btn btn-merp mt-3"
                  :disabled="this.partida.date === this.testDate"
                >
                  <i
                    style="font-size:16px; opacity:0.7;"
                    class="pr-1 fa fa-hourglass-half"
                    aria-hidden="true"
                  ></i>
                  {{
                    this.partida.date > this.testDate ? "Retroceder" : "Avanzar"
                  }}
                  {{
                    this.hoursOfDifference != 0 ? this.hoursOfDifference : ""
                  }}
                  horas
                </button>
                <button
                  @click="iniciarPartida"
                  type="button"
                  class="btn btn-merp mt-3"
                >
                  Nuevo Asalto
                </button>
                <h6 class="mt-5">
                  ¿Reiniciar estado de Jugadores? <br />
                  (cansancio, hambre, sed)
                </h6>
                <button
                  @click="resetPjs"
                  type="button"
                  class="btn btn-merp mt-3"
                >
                  Reiniciar Pjs
                </button>
              </div>
            </div>
          </template>

          <!-- ASSAULTRESULTS -->
          <template
            v-if="partida.resolveAssault && partida.status && !showLogs"
          >
            <h6 class="pt-0 mt-2" style="font-style: italic;">
              {{ this.currentMap }}
            </h6>
            <p>
              Asalto <b>{{ this.partida.number }}</b>
            </p>
            <button @click="handleModal('show')" class="btn btn-merp mb-2 ml-0">
              Vista diario
            </button>
            <button @click="finPartida('new')" class="btn btn-merp mb-2 ml-0">
              Nuevo Asalto
            </button>
            <button
              @click="finPartida('end')"
              class="btn btn-merp-alert mb-2 ml-0"
            >
              Fin Asalto
            </button>
            <div
              class="pb-3 mb-2 card"
              style="background-color: rgba(255,255,255, 0.1)!important; padding: 10px;"
              v-for="(log, i) in getLog()"
              :key="i"
            >
              <estado-bar :pj="pnjs[log.player]" :pjName="log.player">
              </estado-bar>

              <p class="mb-0" style="font-weight: 600;">
                {{ log.accion.split(". ")[1] }}
              </p>
              <p class="mb-0">{{ log.habilidad }}</p>
              <p class="mb-0 mt-2 aventura-text" v-html="log.resultado"></p>
              <p class="mb-0 mt-1 aventura-text">{{ log.observaciones }}</p>
            </div>
          </template>

          <template
            v-if="partida.status && !partida.resolveAssault && !showLogs"
          >
            <estado-bar :pj="pj" :pjName="this.playerTurn"> </estado-bar>
            <div class="form-group mt-2">
              <label v-if="isMontado" for="accion" class=""
                ><i
                  class="ra ra-horseshoe pl-2"
                  style="font-size:20px; opacity:0.7;"
                ></i>
                Accion Montado
              </label>
              <label v-else for="accion" class="">Accion del turno </label>
              <select
                v-model="accion"
                @change="getHab($event)"
                name="accion"
                id="accion"
                class="form-control"
              >
                <option>F. Ninguna</option>
                <template
                  v-if="this.pj.despierto || !this.isPj(this.playerTurn)"
                >
                  <template v-if="!this.pj.criatura">
                    <option v-if="this.pj.magia">A. Preparar Hechizo </option>
                    <option v-if="this.pj.magia">B. Realizar hechizo </option>
                    <option>C. Atacar con proyectiles</option>
                    <option>D. Cargar proyectil</option>
                    <option>E. Parar ataque con proyectiles</option>
                    <option>F. Maniobra movimiento MM</option>
                    <option v-if="this.isMontado === 1"
                      >F. Accion Montado</option
                    >
                  </template>
                  <option>G. Ataque cuerpo a cuerpo</option>
                  <option>H. Movimiento</option>
                  <template v-if="!this.pj.criatura">
                    <option>I. Maniobra Estática ME</option>
                    <template v-if="this.isPj(this.playerTurn)">
                      <option v-if="this.pj.despierto">J. Dormir </option>
                      <option>K. Comer/Beber </option>
                    </template>
                  </template>
                  <option>L. Sufrir un critico</option>
                  <template v-if="this.pj.enMano">
                    <option
                      v-if="
                        this.pj.enMano.der.categoria === 'Bebida' ||
                          this.pj.enMano.der.categoria === 'Alimento'
                      "
                    >
                      Consumir {{ this.pj.enMano.der.name }}
                    </option>
                    <option
                      v-if="
                        this.pj.enMano.izq.categoria === 'Bebida' ||
                          this.pj.enMano.izq.categoria === 'Alimento'
                      "
                    >
                      Consumir {{ this.pj.enMano.izq.name }}
                    </option>
                  </template>
                </template>
                <option v-if="this.isPj(this.playerTurn) && !this.pj.despierto"
                  >J. Despertar
                </option>
              </select>
            </div>
            <!-- OBSERVACIONES -->
            <template
              v-if="
                this.accion === 'F. Ninguna' ||
                  this.accion === 'D. Cargar proyectil' ||
                  this.accion === 'A. Preparar Hechizo' ||
                  this.accion === 'J. Dormir' ||
                  this.accion === 'J. Despertar' ||
                  this.accion === 'K. Comer/Beber'
              "
            >
              <div class="form-group">
                <label v-if="this.accion === 'K. Comer/Beber'">Comida</label>
                <select
                  v-model="calidad1"
                  name="accion"
                  v-if="
                    this.accion === 'J. Despertar' ||
                      this.accion === 'K. Comer/Beber'
                  "
                  class="form-control"
                >
                  <option v-if="this.accion === 'K. Comer/Beber'"
                    >No consume</option
                  >
                  <option>Pobre</option>
                  <option>Normal</option>
                  <option>Excelente</option>
                </select>
              </div>
              <div v-if="this.accion === 'K. Comer/Beber'" class="form-group">
                <label>Bebida</label>
                <select
                  v-model="calidad2"
                  name="accion"
                  v-if="
                    this.accion === 'J. Despertar' ||
                      this.accion === 'K. Comer/Beber'
                  "
                  id="accion"
                  class="form-control"
                >
                  <option v-if="this.accion === 'K. Comer/Beber'"
                    >No consume</option
                  >
                  <option>Pobre</option>
                  <option>Normal</option>
                  <option>Excelente</option>
                </select>
              </div>
              <div class="form-group">
                <textarea
                  name="description"
                  id="description"
                  v-model="observaciones"
                  placeholder="Observaciones"
                  type="text"
                  rows="1"
                  class="form-control"
                >
                </textarea>
              </div>
              <div class="row">
                <div class="col-12">
                  <button
                    @click="reset('all')"
                    type="button"
                    class="btn mt-3 ml-0 btn-merp "
                  >
                    Limpiar
                  </button>
                  <button
                    @click="endTurn(false)"
                    type="button"
                    class="mt-3 btn btn-merp pull-right mr-0"
                  >
                    Fin de turno
                  </button>
                  <button
                    @click="resolveAction"
                    type="button"
                    class="mt-3 btn btn-merp pull-right"
                  >
                    Calcular
                  </button>
                </div>
              </div>
            </template>

            <div v-else>
              <!-- MAGIA -->
              <div
                v-if="
                  this.accion === 'A. Preparar Hechizo' ||
                    this.accion === 'B. Realizar hechizo'
                "
                class="form-group"
              >
                <label for="accion" class="">Hechizo </label>
                <select
                  v-model="hechizo"
                  @change="eligeHechizo($event)"
                  name="hechizo"
                  id="hechizo"
                  class="form-control"
                >
                  <option v-for="(hechizo, i) in filterMagic()" :key="i">
                    {{ hechizo.title }}
                  </option>
                </select>
              </div>

              <!-- HABILIDADES -->
              <div
                v-if="this.accion != 'L. Sufrir un critico'"
                class="multi-wrapper"
              >
                <!-- <select v-model="habilidad" class="form-control">
                  <option v-for="(hab, i) in filteredHabs" :key="i">
                    {{ hab }}
                  </option>
                </select> -->
                <multiselect
                  name="accion"
                  id="accion"
                  :options="this.filteredHabs"
                  :multiple="false"
                  :searchable="true"
                  :preserve-search="true"
                  placeholder=""
                  v-model="habilidad"
                  :value="habilidad"
                >
                </multiselect>
              </div>
              <!-- DIFICULTAD SOLO PARA MANIOBRAS -->
              <div class="form-group">
                <!-- <label for="accion" class="">Dificultad</label> -->
                <select
                  v-model="dificultad"
                  name="accion"
                  v-if="this.accion === 'I. Maniobra Estática ME'"
                  id="accion"
                  class="form-control"
                >
                  <option>Rutinaria (+30)</option>
                  <option>Muy Fácil (+20)</option>
                  <option>Facil (+10)</option>
                  <option>Dificultad media (0)</option>
                  <option>Dificil (-10)</option>
                  <option>Muy dificil (-20)</option>
                  <option>Extrem. dificil (-30)</option>
                  <option>Locura completa (-50)</option>
                  <option>Absurdo (-70)</option>
                </select>
                <select
                  v-model="dificultad"
                  v-if="
                    this.accion === 'F. Maniobra movimiento MM' ||
                      this.accion === 'F. Accion Montado'
                  "
                  name="accion"
                  id="accion"
                  class="form-control"
                >
                  <option>Rutinaria</option>
                  <option>Muy Fácil</option>
                  <option>Fácil</option>
                  <option>Media</option>
                  <option>Difícil</option>
                  <option>Muy Difícil</option>
                  <option>Extrem. Difícil</option>
                  <option>Locura Completa</option>
                  <option>Absurdo</option>
                </select>
              </div>
              <!-- DADOS -->
              <template
                v-if="
                  this.accion === 'G. Ataque cuerpo a cuerpo' && this.habilidad
                "
              >
                <div class="row">
                  <div class="col-2 text-center">
                    <i
                      class="ra ra-eye-shield pl-2"
                      style="font-size:26px; opacity:0.7;"
                    ></i>
                    <span>{{ this.getBD() }}</span>
                  </div>
                  <div class="col-8 px-0">
                    <div>
                      <input
                        style="opacity: 0.7; margin-top: 3px;"
                        type="range"
                        :min="0"
                        :max="100"
                        v-model="porcentajeBO"
                        class="custom-range"
                        id="customRange1"
                      />
                    </div>
                  </div>
                  <div class="col-2 text-center">
                    <i
                      class="ra ra-sword"
                      style="font-size:26px; opacity:0.7;"
                    ></i>
                    <!-- <span>{{ this.valores.bon }}</span> -->
                    <span class="">{{ this.getBO() }}</span>
                  </div>
                </div>
              </template>
              <template v-if="this.accion !== 'L. Sufrir un critico'">
                <div v-if="this.accion !== 'H. Movimiento'" class="form-row">
                  <div class="col-md-3">
                    <div class="form-group" style="position: relative">
                      <label for="precio">Dados</label>
                      <input
                        name="cantMonedas"
                        id="cantMonedas"
                        v-model="valores.dados"
                        type="number"
                        class="form-control"
                      />
                      <button
                        @click="randomNumber('dado1')"
                        class="btn-input"
                        style="position: absolute; bottom:0px; right:0px; height:38px;"
                      >
                        <i class="ra ra-perspective-dice-one active"></i>
                      </button>
                    </div>
                  </div>
                  <div class="col-md-3">
                    <div class="form-group">
                      <label for="precio">Bon</label>
                      <input
                        disabled
                        name="bon"
                        id="bon"
                        placeholder="Bon"
                        type="number"
                        v-model="this.valores.bon"
                        class="form-control"
                      />
                    </div>
                  </div>
                  <div class="col-md-3">
                    <div class="form-group" style="position: relative">
                      <label for="precio">Extra </label>
                      <input
                        v-model="valores.extra"
                        placeholder="Extra"
                        type="number"
                        class="form-control input-extra"
                      />
                      <button
                        id="popover-button-sync"
                        class="btn-input"
                        style="position: absolute; bottom:0px; right:0px; height:38px;"
                      >
                        <i class="fa fa-calculator active"></i>
                      </button>
                    </div>
                    <b-popover target="popover-button-sync" title="Calculadora">
                      <calculator
                        :inputData="['habilidades', 'currentPv']"
                        :aceptPopover="aceptPopover"
                        :inputVal="valores.extra"
                      >
                      </calculator>
                    </b-popover>
                  </div>
                  <div class="col-md-3">
                    <div class="form-group">
                      <label for="precio">TOTAL</label>
                      <input
                        disabled
                        name="cantMonedas"
                        id="cantMonedas"
                        placeholder="Total"
                        type="number"
                        class="form-control"
                        :value="getTotal()"
                      />
                    </div>
                  </div>
                </div>
              </template>

              <div v-if="this.accion === 'H. Movimiento'" class="form-row">
                <div class="col-md-12">
                  <p for="precio">
                    Metros
                    <span v-if="!this.pj.criatura">
                      (Maximo de
                      <b>{{
                        this.pj.armadura[Object.keys(this.pj.armadura)] + 15
                      }}</b
                      >)
                    </span>
                    <span v-else>
                      (Maximo de <b>{{ parseInt(this.pj.mtsxasa) + 15 }}</b
                      >)
                    </span>
                  </p>
                </div>
                <div class="col-md-3">
                  <div class="form-group">
                    <input
                      name="bon"
                      id="bon"
                      placeholder=""
                      v-model="metrosMovidos"
                      type="number"
                      class="form-control"
                    />
                  </div>
                </div>
                <div class="col-md-9"></div>
              </div>
              <div
                v-if="
                  (!isAbierta &&
                    this.valores.dados != '' &&
                    this.valores.dados <= 4) ||
                    this.valores.dados >= 96
                "
                class="form-row"
              >
                <!-- Tirada abierta -->
                <div class="col-md-3">
                  <div class="form-group" style="position: relative">
                    <label for="precio">T. Abierta</label>
                    <input
                      name="cantMonedas"
                      id="cantMonedas"
                      placeholder="tiradaAbierta"
                      v-model="tiradaAbierta"
                      type="number"
                      class="form-control"
                    />
                    <button
                      @click="randomNumber('tiradaAbierta')"
                      class="btn-input"
                      style="position: absolute; bottom:0px; right:0px; height:38px;"
                    >
                      <i class="ra ra-perspective-dice-one active"></i>
                    </button>
                  </div>
                </div>
                <div class="col-md-4" style="margin-top: 29px;">
                  <button
                    @click="resolveTiradaAbierta"
                    type="button"
                    size="sm"
                    class="btn btn-merp "
                  >
                    Sumar
                  </button>
                </div>
              </div>
              <!-- ATAQUE  -->
              <div
                v-if="
                  this.accion === 'C. Atacar con proyectiles' ||
                    this.accion === 'G. Ataque cuerpo a cuerpo' ||
                    this.accion === 'B. Realizar hechizo'
                "
                class="form-row"
              >
                <div class="col-md-9">
                  <div class="form-group">
                    <label for="precio"
                      >Blanco ({{
                        this.blanco === "Sin blanco"
                          ? ""
                          : Object.keys(this.pnjs[this.blanco].armadura)[0]
                      }})</label
                    >
                    <select
                      v-model="blanco"
                      name="blanco"
                      id="blanco"
                      class="form-control"
                    >
                      <option
                        v-if="this.accion === 'B. Realizar hechizo'"
                        :selected="true"
                      >
                        Sin blanco</option
                      >
                      <option v-for="(pnj, i) in pnjsNames" :key="i">{{
                        pnj
                      }}</option>
                    </select>
                  </div>
                </div>
                <div
                  v-if="this.pnjs[this.blanco] && this.blanco != 'Sin blanco'"
                  class="col-md-3"
                >
                  <label
                    v-if="this.accion === 'B. Realizar hechizo'"
                    for="precio"
                    >Resistencia
                  </label>
                  <label v-else for="precio"
                    >BD
                    <small
                      v-if="this.pnjs[this.blanco].estado.Aturdido.status"
                      style="color: red;"
                      >Aturdido</small
                    >
                  </label>
                  <div class="form-group">
                    <input
                      v-if="
                        this.accion === 'C. Atacar con proyectiles' ||
                          this.accion === 'G. Ataque cuerpo a cuerpo'
                      "
                      :value="getBdBlanco()"
                      placeholder="Extra"
                      type="number"
                      class="form-control input-extra"
                    />
                    <input
                      v-if="this.accion === 'B. Realizar hechizo'"
                      :value="getResistencia()"
                      placeholder="Extra"
                      type="number"
                      class="form-control input-extra"
                    />
                  </div>
                </div>
              </div>
              <!-- OBSERVACIONES -->
              <div class="form-group">
                <textarea
                  name="description"
                  id="description"
                  v-model="observaciones"
                  placeholder="Observaciones"
                  type="text"
                  rows="1"
                  class="form-control"
                >
                </textarea>
              </div>
              <!-- TIRADA DE CRITICO PIFIAS Y TRS -->
              <div v-if="criticosYpifias" class="form-row">
                <div class="col-md-3">
                  <label
                    >{{ this.criticosYpifias }}
                    <span
                      v-if="
                        this.criticosYpifias === 'TR' &&
                          this.blanco != 'Sin blanco'
                      "
                    >
                      (+{{ this.getResistencia() }})
                    </span>
                  </label>
                  <div class="form-group" style="position: relative">
                    <input
                      placeholder="tiradaAbierta"
                      v-model="dado2"
                      type="number"
                      class="form-control"
                    />
                    <button
                      @click="randomNumber('dado2')"
                      class="btn-input"
                      style="position: absolute; bottom:0px; right:0px; height:38px;"
                    >
                      <i class="ra ra-perspective-dice-one active"></i>
                    </button>
                  </div>
                </div>
                <div
                  v-if="
                    (this.criticosYpifias === 'Critico' &&
                      this.accion === 'B. Realizar hechizo') ||
                      this.accion === 'L. Sufrir un critico'
                  "
                  class="col-md-6"
                >
                  <label>Tipo de crítico</label>
                  <div class="form-group">
                    <select
                      name="blanco"
                      id="blanco"
                      class="form-control"
                      v-model="critico.tipo"
                    >
                      <option>Calor</option>
                      <option>Frío</option>
                      <option>Electricidad</option>
                      <option>Impacto</option>
                      <option>PR</option>
                      <option>DE</option>
                      <option>PE</option>
                      <option>TA</option>
                      <option>AP</option>
                    </select>
                  </div>
                </div>
                <div
                  v-if="
                    this.criticosYpifias === 'Critico' &&
                      this.accion === 'L. Sufrir un critico'
                  "
                  class="col-md-3"
                >
                  <label>Letra</label>
                  <div class="form-group">
                    <select class="form-control" v-model="critico.letra">
                      <option>T</option>
                      <option>A</option>
                      <option>B</option>
                      <option>C</option>
                      <option>D</option>
                      <option>E</option>
                      <option>F</option>
                    </select>
                  </div>
                </div>
              </div>
              <!-- BOTONERA -->
              <button
                @click="resolveAction"
                type="button"
                class="btn btn-merp "
              >
                Calcular
              </button>
              <button @click="reset('all')" type="button" class="btn btn-merp ">
                Limpiar
              </button>
              <button
                v-if="accion === 'F. Accion Montado'"
                @click="endMontar"
                type="button"
                class="btn btn-merp pull-right"
              >
                Segunda accion
              </button>
              <button
                v-else
                @click="endTurn(false)"
                type="button"
                class="btn btn-merp pull-right"
              >
                Fin turno
              </button>
              <!-- <div class="row">
                <div class="col-12">
                  <button
                    @click="endTurn(true)"
                    type="button"
                    class="mt-3 btn btn-merp pull-right mr-0"
                  >
                    Fin de asalto
                  </button>
                </div>
              </div> -->
            </div>
            <div class="mt-4">
              <p v-html="this.resultado"></p>
            </div>
            <div class="row">
              <div class="col-12">
                <button
                  @click="endTurn(true)"
                  type="button"
                  style="width:100%"
                  class="btn btn-merp-alert pull-right mr-0"
                >
                  Fin de turno y de asalto
                </button>
              </div>
            </div>
          </template>
        </div>
      </div>
    </div>
    <div>
      <!-- MODAL -->
      <b-modal
        :title="getDate(partida.date) + ' - ' + partida.map"
        id="resolucion-modal"
        hide-footer
        hide-header
        size="lg"
      >
        <resolucion-modal
          :propsPjName="pjName"
          :finPartida="finPartida"
          :isPj="isPj"
          :pnjs="pnjs"
          :sortedLogs="saveOrderedLogs()"
          :handleModal="handleModal"
          :modalStatus="modalStatus"
          :totalLogs="totalLogs"
          :getDate="getDate"
          :currentPartida="partida"
        >
        </resolucion-modal>
      </b-modal>
    </div>
  </div>
</template>

<script>
import * as firebase from "firebase/app";
import "firebase/storage";
import "firebase/database";
// import ResolucionModal from "~/components/resolucion-modal.vue";
// import EstadoBar from "~/components/estadoBar.vue";
// import Calculator from "~/components/calculator.vue";

import Multiselect from "vue-multiselect";

import Acciones from "~/store/acciones.json";
import Habilidades from "~/store/guia-habilidades.json";
import Secundarias from "~/store/habilidadesSecundarias.json";
import CatArmas from "~/store/catArmas.json";
import Game from "~/store/gameData.json";
import TipoHechizos from "~/store/classHechizos.json";

export default {
  components: {
    EstadoBar: () => import("~/components/estadoBar.vue"),
    ResolucionModal: () => import("~/components/resolucion-modal.vue"),
    Calculator: () => import("~/components/calculator.vue")
  },
  data() {
    return {
      galleryIndex: 0,
      showLogs: false,
      currentGame: false,
      partida: {
        map: false,
        date: 0,
        status: false,
        number: 0,
        id: 0,
        asalto: 0,
        log: [],
        resolveAssault: false,
        temp: false
      },
      shouldUpdate: "closed",
      tempInfo: "",
      currentMap: "",
      jugadores: ["Soma", "Biriuk", "Lolindir", "Baader", "Icaro"],
      pnjsNames: "",
      pnjs: [],
      filteredHabs: [],
      accion: "F. Ninguna",
      habilidad: "",
      dificultad: "Dificultad media (0)",
      dificultadValue: 0,
      pj: "",
      blanco: "Sin blanco",
      critico: { letra: false, tipo: false },
      valores: {
        dados: 0,
        bon: 0,
        extra: 0,
        total: 0
      },
      porcentajeBO: 100,
      bd: false,
      isMontado: false,
      montadoMod: false,
      pjFinishedTurn: false,
      isAbierta: false,
      tiradaAbierta: 0,
      dado2: 0,
      criticosYpifias: false,
      resultado: "",
      observaciones: "",
      mode: "normal",
      totalLogs: [],

      hechizo: false,
      hechizosAprendidos: false,
      currentHechizo: false,
      claseHechizo: false,
      modificador: false,
      calidad1: "Normal",
      calidad2: "Normal",

      hoursOfDifference: 0,
      testDate: false,

      metrosMovidos: 0,
      game: false
    };
  },
  props: ["pjName", "playerTurn", "passIndexToFather", "indexToSon"],
  created() {
    console.log("created");
    //Aca hay que hacer el selector
    let jugadores = ["Soma", "Biriuk", "Lolindir", "Baader", "Icaro"];
    //Llamo al juego entero
    let ref = firebase.database().ref(`/`);
    ref.on("value", snapshot => {
      const game = snapshot.val();
      this.game = game;
    });
    //Traigo los jugadores
    let players = {};
    let pjs = this.game.pjs;
    jugadores.forEach(function(player, index) {
      players[player] = pjs[player];
    });
    // console.log("del created", this.partida.number);
    //Traeme la partida solo si esta en curso y si el jugador tiene algo guardado populame el data
    if (this.game.Aventuras[this.game.currentGame].partida.status === true) {
      this.partida = this.game.Aventuras[this.game.currentGame].partida;
    } else {
      //Solo traeme el numero de partida el resto agarralo del data
      this.partida.number = this.game.Aventuras[
        this.game.currentGame
      ].partida.number;
    }
    //Traigo los PNJS y los mezclo con los jugadores
    let pnjsNames = this.game.Aventuras[this.game.currentGame].mapas[
      this.game.Aventuras[this.game.currentGame].currentMap
    ].pnjs;
    if (!pnjsNames) {
      pnjsNames = [];
    }

    this.galleryIndex = this.indexToSon;

    //Traigo solo los pnjs de este mapa
    if (pnjsNames.length !== 0) {
      this.pnjs = Object.fromEntries(
        Object.entries(
          this.game.Aventuras[this.game.currentGame].Pnjs
        ).filter(([key, value]) => pnjsNames.some(j => j === key))
      );
      let filteredPnjs = this.pnjs;
      let result = {};
      Object.keys(filteredPnjs).forEach(name => {
        if (!filteredPnjs[name].estado.inactivo) {
          result[name] = filteredPnjs[name];
        }
      });
      this.pnjs = result;
    }

    this.pnjs = { ...this.pnjs, ...players };
    this.pnjsNames = Object.keys(this.pnjs);

    //Defino el jugador que esta en turno pero solo si sigue existiendo
    if (this.pnjsNames.some(j => j === this.playerTurn)) {
      this.pj = this.pnjs[this.playerTurn];
    } else {
      this.pj = this.pnjs[this.pnjsNames[0]];
    }

    //Traigo la fecha y hora de la partida
    this.totalLogs = Array.isArray(
      this.game.Aventuras[this.game.currentGame].totalLogs
    )
      ? this.game.Aventuras[this.game.currentGame].totalLogs
      : [];
    this.partida.date = this.game.Clima.startDate;
    this.testDate = this.game.Clima.startDate;
    if (!this.game.Aventuras[this.game.currentGame].partida.status) {
      firebase
        .database()
        .ref(`/Aventuras/playerTurn`)
        .set(this.pnjsNames[0]);
    }
    this.currentMap = this.game.Aventuras[this.game.currentGame].currentMap;

    // console.log("se repite?");
    //Me traigo lo que sea que tenga guardado el PJ
    if (this.partida.temp && this.partida.temp[this.playerTurn].accion) {
      let populator = this.partida.temp[this.playerTurn];
      this.accion = populator.accion;
      if (!populator.filteredHabs) {
        this.filteredHabs = [];
      } else {
        this.filteredHabs = populator.filteredHabs;
      }
      this.pjFinishedTurn = populator.pjFinishedTurn;
      this.dificultad = populator.dificultad;
      this.dificultadValue = populator.dificultadValue;
      this.blanco = populator.blanco;
      this.critico = populator.critico;
      this.isAbierta = populator.isAbierta;
      this.dado2 = populator.dado2;
      this.criticosYpifias = populator.criticosYpifias;
      this.observaciones = populator.observaciones;
      this.calidad2 = populator.calidad2;
      this.bd = populator.bd;
      this.isMontado = populator.isMontado;
      this.calidad1 = populator.calidad1;
      this.metrosMovidos = populator.metrosMovidos;
      setTimeout(() => {
        this.habilidad = populator.habilidad;
        this.resultado = populator.resultado;
        this.valores = populator.valores;
        this.porcentajeBO = populator.porcentajeBO;
      }, 2000);
    }
    //Traigo la BD del PJ

    //(M) Esta montado y aun no hizo ninguna actividad montado
    if (
      (this.pj.estado.montado && !this.isMontado) ||
      (this.pj.estado.montado && this.isMontado === 1)
    ) {
      this.isMontado = 1;
      this.accion = "F. Accion Montado";
      setTimeout(() => {
        this.habilidad = "Montar";
      }, 2000);
    }
    console.log("created fin");
  },
  beforeDestroy() {
    console.log("destroy");
  },
  computed: {
    galleryEnd() {
      return this.galleryIndex + 6 >= Object.keys(this.pnjs).length
        ? Object.keys(this.pnjs).length
        : this.galleryIndex + 6;
    }
  },
  methods: {
    getBD() {
      let bd = this.pnjs[this.playerTurn].criatura
        ? this.pnjs[this.playerTurn].bd
        : this.getData(this.playerTurn, "Bonificación Defensiva", "total");
      let porcentajeBD = (100 - this.porcentajeBO) / 100;
      bd = parseInt(bd + porcentajeBD * bd);
      this.bd = bd;
      return bd;
    },
    getBO() {
      let bo = this.pnjs[this.playerTurn].criatura
        ? this.pnjs[this.playerTurn].bo
        : this.getData(this.playerTurn, this.habilidad, "total");
      let dividendo = this.porcentajeBO / 100;
      bo = parseInt(dividendo * bo);
      this.valores.bon = bo;
      return bo;
    },
    endMontar() {
      this.reset();
      this.isMontado = 2;
      let mod;
      !this.montadoMod ? (mod = 0) : (mod = this.montadoMod);
      this.valores.extra = this.pj.estado.Actividad.total + mod;
      this.accion = "F. Ninguna";
    },
    moveInGallery(param) {
      if (param === "-") {
        this.galleryIndex - 1 < 0
          ? (this.galleryIndex = 0)
          : (this.galleryIndex = this.galleryIndex - 1);
      } else {
        this.galleryIndex + 1 < 0
          ? (this.galleryIndex = 0)
          : (this.galleryIndex = this.galleryIndex + 1);
      }
    },
    aceptPopover(val1, val2, newValue) {
      //console.log("aceptpopover");
      this.valores.extra = newValue;
      this.$root.$emit("bv::hide::popover", "popover-button-sync");
    },
    //Le dice al modal que se abra o cierra
    handleModal(mode) {
      if (mode === "show") {
        this.$bvModal.show("resolucion-modal");
      } else {
        this.$bvModal.hide("resolucion-modal");
      }
    },
    modalStatus(status) {
      this.shouldUpdate = status;
    },
    getDate(date) {
      date = date + 10800000;
      let timestamp = { seconds: date, nanoseconds: 0 };
      let myDate = new Date(timestamp.seconds);
      myDate =
        myDate.getDate() +
        " de " +
        myDate.toLocaleString("default", { month: "long" }) +
        " " +
        myDate.getHours() +
        ":00 hs ";
      return myDate;
    },
    getHoursOfDifference(inicio, final) {
      let duracion = (final - inicio) / 3600000;
      return duracion;
    },
    resetPjs() {
      // debugger;
      let date = this.testDate;
      let pnjs = this.pnjs;
      this.jugadores.forEach(function(pj, index) {
        //console.log(pj);
        let newState = {
          Actividad: {
            cansancio: 0,
            duracion: 0,
            hambre: 0,
            sed: 0,
            total: 0,
            value: 0
          },
          montado: pnjs[pj].estado.montado ? pnjs[pj].estado.montado : false,
          Aturdido: {
            duracion: 0,
            status: false
          },
          "Puntos por asalto": {
            duracion: 0,
            pv: 0
          },
          Visible: {
            status: true
          },
          cansancio: {
            calidad: "Normal",
            desc: "",
            duracion: 0,
            final: date,
            inicio: date,
            oldValue: 0
          },
          consumos: {
            bebidaOldValue: 0,
            comidaOldValue: 0,
            calidadBebida: "Normal",
            calidadComida: "Normal",
            ultimaComida: date,
            ultimaBebida: date
          },
          salud: "saludable"
        };
        firebase
          .database()
          .ref(`pjs/${pj}/estado`)
          .set(newState);
      });
    },
    iniciarPartida() {
      //Subo la partida a los logs locales y al historial de logs (la archivo)
      let logs = this.totalLogs;
      let partida = this.partida;
      delete partida.temp;
      logs.unshift(partida);
      firebase
        .database()
        .ref(`/Aventuras/${this.$store.getters.getAventura}/totalLogs`)
        .set(logs);
      //Pongo el primer jugador
      firebase
        .database()
        .ref(`/Aventuras/${this.$store.getters.getAventura}/playerTurn`)
        .set(this.pnjsNames[0]);
      this.partida.map = this.currentMap;
      //Defino el comienzo
      this.partida.status = true;
      // console.log("del iniciar partida", this.partida.number);
      //Seteo los temp para que todos esten inicializados
      let temp = {};
      Object.keys(this.pnjs).forEach(name => {
        //console.log(name);
        temp[name] = {
          pjFinishedTurn: false
        };
      });
      this.partida.temp = temp;
      this.partida.asalto = 1;
      this.partida.log = [];
      this.partida.resolveAssault = false;
      this.partida.id = Math.floor(new Date().getTime() + Math.random());

      //Por cada jugador calculo hambre, sed, cansancio y heridas
      Object.keys(this.pnjs).forEach(name => {
        this.pjTurnChanges(name);
      });
      this.partida.number = this.partida.number + 1;
      firebase
        .database()
        .ref(`/Aventuras/${this.$store.getters.getAventura}/partida`)
        .set(this.partida);
      // debugger;
    },
    updateLogs() {
      console.log("update logs");
      let logs = this.totalLogs;
      logs[0].log = this.partida.log;
      firebase
        .database()
        .ref(`/Aventuras/${this.$store.getters.getAventura}/totalLogs`)
        .set(logs);
    },
    finPartida(param) {
      // debugger;
      this.partida.status = false;
      // console.log(this.partida, "es la partida que subo");
      firebase
        .database()
        .ref(`/Aventuras/${this.$store.getters.getAventura}/partida`)
        .set(this.partida);
      this.updateLogs();
      if (param === "new") {
        this.iniciarPartida();
      }
    },
    passHours(param) {
      if (param === "+") {
        this.testDate = this.testDate + 3600000;
      }
      if (param === "-") {
        this.testDate = this.testDate - 3600000;
      }
      if (this.testDate > this.partida.date) {
        this.hoursOfDifference = (this.testDate - this.partida.date) / 3600000;
        // console.log(this.hoursOfDifference);
        return;
      }
      if (this.testDate < this.partida.date) {
        this.hoursOfDifference = (this.partida.date - this.testDate) / 3600000;
        // console.log(this.hoursOfDifference);
        return;
      } else {
        this.hoursOfDifference = 0;
        // console.log(this.hoursOfDifference);
        return;
      }
    },
    confirmNewTime() {
      firebase
        .database()
        .ref(`Clima/startDate`)
        .set(this.testDate);
    },
    newAsalto() {
      // console.log("nuevo asalto");
      firebase
        .database()
        .ref(`/Aventuras/${this.$store.getters.getAventura}/playerTurn`)
        .set(this.pnjsNames[0]);
      this.partida.resolveAssault = false;
      this.partida.status = true;
      this.partida.asalto = this.partida.asalto + 1;
      firebase
        .database()
        .ref(`/Aventuras/${this.$store.getters.getAventura}/partida`)
        .set(this.partida);
      this.updateLogs();
    },
    reset(resetAll) {
      let mod = 0;
      if (this.isMontado) {
        !this.montadoMod ? (mod = 0) : (mod = this.montadoMod);
      }
      this.isAbierta = false;
      if (resetAll) {
        this.criticosYpifias = false;
        // this.accion = "F. Ninguna";
      }
      this.critico = { letra: false, tipo: false };
      this.valores.dados = 0;
      this.valores.bon = 0;
      // debugger;
      this.valores.extra = this.pj.estado.Actividad.total + mod;
      this.dificultadValue = 0;
      this.resultado = "";
      this.habilidad = "";
      this.observaciones = "";
      this.tiradaAbierta = 0;
      this.dado2 = 0;
      this.hechizo = false;
      this.porcentajeBO = 100;
      this.bd = false;
      this.hechizosAprendidos = false;
      this.currentHechizo = false;
      this.claseHechizo = false;
      this.modificador = false;
    },
    getLog() {
      //debugger;
      let logs = this.partida.log || [];
      let log = logs.filter(
        r => r.asalto == this.partida.asalto && r.partida == this.partida.number
      );
      //Ordeno los logs
      log = log.sort((a, b) => a.accion.localeCompare(b.accion));
      // console.log("ordenado", log);
      return log;
    },
    saveOrderedLogs() {
      if (this.partida.log) {
        let log = this.partida.log.filter(
          r =>
            r.asalto == this.partida.asalto && r.partida == this.partida.number
        );
        // console.log("log", log);
        log = log.sort((a, b) => a.accion.localeCompare(b.accion));
        return log;
      } else {
        return;
      }
    },
    randomNumber(param) {
      let value = Math.floor(Math.random() * 101);
      if (value === 0) {
        value = 1;
      }
      if (param === "dado1") {
        this.valores.dados = value;
      }
      if (param === "tiradaAbierta") {
        this.tiradaAbierta = value;
      }
      if (param === "dado2") {
        this.dado2 = value;
      }
    },
    isPj(pj) {
      return this.jugadores.some(j => j === pj);
    },
    getTotalEstado(pj) {
      let total =
        parseInt(this.pnjs[pj].estado.Actividad.cansancio) +
        parseInt(this.pnjs[pj].estado.Actividad.value) +
        parseInt(this.pnjs[pj].estado.Actividad.sed) +
        parseInt(this.pnjs[pj].estado.Actividad.hambre);
      if (this.isPj(pj)) {
        firebase
          .database()
          .ref(`pjs/${pj}/estado/Actividad/total`)
          .set(total);
      } else {
        firebase
          .database()
          .ref(
            `/Aventuras/${this.$store.getters.getAventura}/Pnjs/${pj}/estado/Actividad/total`
          )
          .set(total);
      }
    },
    getHab(e) {
      //Cuando cambio la accion
      let accion = e.target.value;
      let mm;
      this.accion === "F. Maniobra movimiento MM" ||
      this.accion === "H. Movimiento" ||
      this.accion === "F. Accion Montado"
        ? (mm = [Object.keys(this.pj.armadura)[0]])
        : (mm = []);
      if (accion === "L. Sufrir un critico") {
        this.criticosYpifias = "Critico";
        return;
      }
      //Si es pj
      if (this.isPj(this.playerTurn) && accion) {
        // console.log("aca Pj?");
        let result;
        //Si se duerme, come, bebe o no hace nada
        if (
          accion === "J. Dormir" ||
          accion === "J. Despertar" ||
          accion === "K. Comer/Beber" ||
          accion === "F. Ninguna"
        ) {
          result = Acciones[accion];
        } else {
          //Si es PJ y realiza una accion
          result = Acciones[accion].filter(r =>
            this.pj.habilidades.some(j => j.name === r)
          );
          result = [...mm, ...result];
        }
        this.filteredHabs = result;
        return;
      }
      //Si es criatura
      if (this.pj.criatura && accion) {
        let attackType = [this.pj.attackType];
        this.filteredHabs = [...attackType, ...mm];
        return;
      }
      //Si es PNJ
      if (!this.isPj(this.playerTurn) && accion && this.pj.habilidades) {
        let result = Acciones[accion].filter(val =>
          Object.keys(this.pj.habilidades).includes(val)
        );
        result = [...mm, ...result];
        this.filteredHabs = result;
        return;
      }
      return;
    },
    getData(pj, param, value) {
      if (this.habilidad && this.isPj(pj)) {
        let result = this.pnjs[pj].habilidades.filter(r => r.name == param)[0];
        // this.valores.bon = result[value];
        return result[value];
      }
      if (this.habilidad && !this.isPj(pj)) {
        // this.valores.bon = this.pnjs[pj].habilidades[param];
        return this.pnjs[pj].habilidades[param];
      }
      return "";
    },
    getBonsOfHability() {
      // console.log("cambio habilidad", this.habilidad);
      if (this.pj.criatura) {
        this.valores.bon = this.pj.bo;
      } else {
        this.valores.bon = this.getData(
          this.playerTurn,
          this.habilidad,
          "total"
        );
      }
    },
    getTotal() {
      this.valores.total =
        parseInt(this.valores.dados) +
        this.dificultadValue +
        parseInt(this.valores.bon) +
        parseInt(this.valores.extra);
      return (
        parseInt(this.valores.dados) +
        this.dificultadValue +
        parseInt(this.valores.bon) +
        parseInt(this.valores.extra)
      );
    },
    resolveTiradaAbierta() {
      if (this.valores.dados <= 4) {
        this.valores.dados =
          parseInt(this.valores.dados) - parseInt(this.tiradaAbierta);
      } else {
        this.valores.dados =
          parseInt(this.valores.dados) + parseInt(this.tiradaAbierta);
      }
      this.isAbierta = true;
    },
    resolveDado2() {
      this.mode = "pifia";
      this.criticosYpifias = false;
    },
    getBdBlanco() {
      //debugger;
      let bdBlanco = 0;
      //Si ya el blanco cambio su BD
      if (this.partida.temp[this.blanco].bd) {
        bdBlanco = parseInt(this.partida.temp[this.blanco].bd);
        return bdBlanco;
      }
      //Si es la propia BD
      if (this.bd && this.blanco === this.playerTurn) {
        bdBlanco = parseInt(this.bd);
      } else {
        this.pnjs[this.blanco].criatura
          ? (bdBlanco = parseInt(this.pnjs[this.blanco].bd))
          : (bdBlanco = this.getData(
              this.blanco,
              "Bonificación Defensiva",
              "total"
            ));
      }
      return bdBlanco;
    },
    getTableResult(tableType) {
      // debugger;
      //Busca en la tabla y da un resultado
      let result = Game[tableType].filter(
        r => r.min <= this.valores.total && r.max >= this.valores.total
      )[0];
      // console.log("result", result);
      //Armadura del blanco
      if (this.blanco != "Sin blanco") {
        result = result[Object.keys(this.pnjs[this.blanco].armadura)];
      } else {
        let armadura = Object.keys(this.pj.armadura)[0];
        // console.log("armadura", armadura);
        result = result[armadura];
      }
      // console.log("getTableResult", result);
      //Fijarse si es pifia (primero de todo)
      if (result.includes("Pifia")) {
        // console.log("pifia");
        this.criticosYpifias = result;
        return;
      }
      //Si es un hechizo con TR
      if (this.claseHechizo.title === "F" && this.blanco != "Sin blanco") {
        this.criticosYpifias = "TR";
        this.modificador = result;
        return;
      }
      //Si es un hechizo basico sin blanco (de informacion etc..)
      if (
        this.claseHechizo.tabla === "Hechizos básicos" &&
        this.blanco === "Sin blanco" &&
        !result.includes("Pifia")
      ) {
        this.resultado =
          this.playerTurn + " realiza exitosamente " + this.resultado;
        return;
      }
      //Si es un ataque con critico
      if (
        result.match(/[a-zA-Z]+|[0-9]+/g).length == 2 &&
        !result.includes("Pifia")
      ) {
        //console.log("critico");
        result = result.match(/[a-zA-Z]+|[0-9]+/g);
        this.critico.letra = result[1];
        let critType;
        if (this.accion != "B. Realizar hechizo") {
          critType = this.pj.criatura
            ? this.pj.critico
            : CatArmas[this.habilidad].crit;
          this.critico.tipo = critType;
        }
        result = result[0];
        this.criticosYpifias = "Critico";
        this.resultado =
          this.resultado +
          this.playerTurn +
          " ataca a " +
          this.blanco +
          " haciendo " +
          result +
          " de daño y un critico " +
          this.critico.letra +
          " de " +
          this.critico.tipo;
        return;
        //Si es un ataque normal
      } else {
        this.resultado =
          this.playerTurn +
          " ataca a " +
          this.blanco +
          " haciendo " +
          result +
          " de daño";
        return;
      }
      return;
    },
    getCritico() {
      let critNumber;
      if (this.critico.letra === "T") {
        critNumber = -50;
      }
      if (this.critico.letra === "A") {
        critNumber = -20;
      }
      if (this.critico.letra === "B") {
        critNumber = -10;
      }
      if (this.critico.letra === "C") {
        critNumber = 0;
      }
      if (this.critico.letra === "D") {
        critNumber = 10;
      }
      if (this.critico.letra === "E") {
        critNumber = 20;
      }
      if (this.critico.letra === "F") {
        critNumber = 30;
      }
      let total = critNumber + parseInt(this.dado2);
      let result = Game["Criticos"].filter(
        r => r.min <= total && r.max >= total
      )[0];
      result = result[this.critico.tipo];
      if (this.accion === "L. Sufrir un critico") {
        result =
          this.playerTurn +
          " sufre un critico " +
          this.critico.letra +
          " de " +
          this.critico.tipo +
          ": <br> " +
          result;
      }
      return result;
    },
    getResistencia() {
      let reino =
        this.pj.profesion === "animista"
          ? "Resistencia a Canalización"
          : "Resistencia a Esencia";
      let tr;
      //Solo si es PJ traeme la resistencia sino es 0
      if (this.pnjs[this.blanco].consumidos) {
        tr = parseInt(this.getData(this.blanco, reino, "total"));
      } else {
        tr = 0;
      }
      // console.log("tr", tr);
      return tr;
    },
    getPjLevel(pj, pjName) {
      //debugger
      let level;
      // console.log(pj);
      if (pj.consumidos) {
        level = this.getData(pjName, "Experiencia", "descripcion");
        level = Math.trunc(level / 10000);
      } else {
        level = pj.nivel;
      }
      return level;
    },
    filterMagic() {
      let magic = this.pj.magia;
      let hechizosAprendidos = [];
      Object.keys(magic).forEach(lista => {
        let filtered = magic[lista].filter(
          hechizo => hechizo.aprendido === true
        );
        if (filtered.length != 0) {
          hechizosAprendidos = hechizosAprendidos.concat(filtered);
        }
      });
      this.hechizosAprendidos = hechizosAprendidos;
      return hechizosAprendidos;
    },
    eligeHechizo(e) {
      this.currentHechizo = this.hechizosAprendidos.filter(
        hechizo => hechizo.title === e.target.value
      )[0];
      this.claseHechizo = TipoHechizos.clases.filter(
        clase => clase.title === this.currentHechizo.tipo
      )[0];
      this.habilidad = this.claseHechizo.bo;
      this.resultado =
        "<span> Hechizo " +
        this.currentHechizo.title +
        " (Nivel: " +
        this.currentHechizo.nivel +
        ", " +
        this.claseHechizo.title +
        "):  <br> <small> " +
        "<span> Area: " +
        this.currentHechizo["area de efecto"] +
        " | Asa/nivel: " +
        this.currentHechizo["asaltos por nivel"] +
        " | Alcance:" +
        this.currentHechizo["alcance"] +
        "</span> <br>" +
        this.currentHechizo.desc +
        "</small> </span>";
    },
    resolveAction() {
      // debugger;
      let critico = false;
      if (!this.criticosYpifias) {
        //HECHIZOS
        if (this.accion === "B. Realizar hechizo") {
          // console.log("hechizos sin criticos ni pifias");
          this.getTableResult(this.claseHechizo.tabla);
        }
        //ATAQUE CON ARMAS
        if (
          this.accion === "G. Ataque cuerpo a cuerpo" ||
          this.accion === "C. Atacar con proyectiles"
        ) {
          //Primera iteracion de ataque
          //Restamos la BD del blanco
          let bdBlanco = this.getBdBlanco();
          this.total = this.total - bdBlanco;
          //Encontramos el tipo de tabla a consultar
          let tableType = this.pj.criatura
            ? this.pj.tabla
            : CatArmas[this.habilidad].cat;
          //Busca si hay critico, pifia o no y nos da el resultado inicial.
          this.getTableResult(tableType);
        }
        // Si se duerme o despierta
        if (this.accion === "J. Dormir") {
          this.resultado =
            this.playerTurn +
            " se duerme el " +
            this.getDate(this.partida.date);
        }
        if (this.accion === "J. Despertar") {
          this.resultado =
            this.playerTurn +
            " despierta el " +
            this.getDate(this.partida.date) +
            " luego de dormir " +
            this.getHoursOfDifference(
              this.pj.estado.cansancio.inicio,
              this.partida.date
            ) +
            " horas en un sueño " +
            this.calidad1;
        }
        //Comer o beber
        if (this.accion === "K. Comer/Beber") {
          let comida =
            this.calidad1 !== "No consume"
              ? " come de forma " + this.calidad1
              : "";
          let bebida =
            this.calidad2 !== "No consume"
              ? " bebe de forma " + this.calidad2
              : "";
          this.resultado = this.playerTurn + comida + bebida;
        }
      }
      //SI HAY PIFIA, CRITICO O TR
      if (this.criticosYpifias) {
        //Si hay Tirada de Resistencia del blanco del hechizo
        if (this.criticosYpifias === "TR") {
          // console.log("criticos y pifias");
          let nivelBlanco = this.getPjLevel(
            this.pnjs[this.blanco],
            this.blanco
          );
          let nivelPj = this.getPjLevel(this.pj, this.playerTurn);
          let limite = Game["tr"].filter(r => r.blanco == nivelBlanco)[0];
          limite = parseInt(limite[nivelPj.toString()]);
          let resistencia =
            parseInt(this.dado2) +
            this.getResistencia() +
            parseInt(this.modificador);
          // console.log(
          //   "resultado de tr",
          //   resistencia,
          //   "valor a superar",
          //   limite
          // );
          if (resistencia >= limite) {
            this.resultado =
              this.blanco + " resiste al hechizo " + this.hechizo;
          } else {
            this.resultado =
              this.playerTurn +
              " hechiza a " +
              this.blanco +
              " con " +
              this.hechizo +
              ".  <br> <small> " +
              this.currentHechizo.desc +
              "</small> </span>";
          }
        }
        //Critico
        if (this.criticosYpifias === "Critico" && this.dado2 != 0) {
          //console.log("estas");
          let result = this.getCritico();
          this.resultado = this.resultado + ". " + result;
          return;
        }
        //Pifia
        if (this.criticosYpifias.includes("Pifia")) {
          //Obtener resultado de la Pifia
          // console.log("pifia", this.criticosYpifias);
          let pifiaResult = Game[this.criticosYpifias].filter(
            r => r.min <= this.dado2 && r.max >= this.dado2
          )[0];
          this.resultado = this.criticosYpifias + ": " + pifiaResult.desc;
          this.blanco = "Sin blanco";
          return;
        }
      }
      //Movimiento
      if (this.accion === "H. Movimiento") {
        let totalMetros = !this.pj.criatura
          ? this.pj.armadura[Object.keys(this.pj.armadura)] + 15
          : parseInt(this.pj.mtsxasa) + 15;
        this.resultado =
          this.playerTurn +
          " se mueve " +
          this.metrosMovidos +
          " metros, de un máximo de " +
          totalMetros;
      }
      //Maniobra estatica ME
      if (this.accion === "I. Maniobra Estática ME") {
        let result = Game[this.accion].filter(
          r => r.min <= this.valores.total && r.max >= this.valores.total
        )[0];
        if (Object.keys(result).some(j => j === this.habilidad)) {
          //console.log("especial");
          this.resultado = result[this.habilidad];
        } else {
          this.resultado = result.General;
        }
      }
      //MM Maniobra de movimiento
      if (
        this.accion === "F. Maniobra movimiento MM" ||
        this.accion === "F. Accion Montado"
      ) {
        //Si no falla la MM
        if (!this.criticosYpifias) {
          let accion = this.accion;
          if (this.accion === "F. Accion Montado") {
            accion = "F. Maniobra movimiento MM";
          }
          let result = Game[accion].filter(
            r => r.min <= this.valores.total && r.max >= this.valores.total
          )[0];
          if (this.isMontado === 1 && this.accion === "F. Accion Montado") {
            let res = parseInt(result[this.dificultad]) - 100;
            isNaN(res) ? (res = 0) : (res = res);
            this.montadoMod = res;
            this.resultado =
              "Tu maniobra montado va tener un modificador de " + res;
          } else {
            this.resultado =
              "Tenes un " +
              result[this.dificultad] +
              "% de conseguir la maniobra.";
          }

          //Si falla que me muestre el panel de pifia
          if (result[this.dificultad] == "F") {
            this.resultado = "";
            this.criticosYpifias = "Fallo MM";
          }
          //SI falla la MM
        } else {
          let result = Game["MM fallos"].filter(
            r => r.min <= this.dado2 && r.max >= this.dado2
          )[0];
          // console.log(result.desc);
          this.criticosYpifias = false;
          this.resultado = result.desc;
          this.blanco = "Sin blanco";
        }
      }
    },
    getQuality(calidad, param) {
      switch (calidad) {
        case "Pobre":
          param = (param / 2).toFixed();
          break;
        case "Normal":
          param = 0;
          break;
        case "Excelente":
          param = 3;
          break;
        default:
          param = 0;
          break;
      }
    },
    fillPjTurn(pj, mode) {
      // debugger;
      console.log("HOLA");
      this.partida.temp[pj].pjFinishedTurn = true;
      //Escribo los datos del temp con lo que hizo en el turno
      firebase
        .database()
        .ref(`/Aventuras/${this.$store.getters.getAventura}/partida/temp/${pj}`)
        .set(this.partida.temp[pj]);
      //Subo el turno al log de la partida
      let partidaLog;
      !this.partida.log ? (partidaLog = []) : (partidaLog = this.partida.log);
      let turno = {};
      turno.player = pj;
      turno.min = this.pnjs[pj].min;
      turno.map = this.currentMap;
      turno.partida = this.partida.number;
      turno.idPartida = this.partida.id;
      turno.asalto = this.partida.asalto;
      turno.resultado = mode === "autoFill" ? "" : this.resultado;
      if (this.blanco && this.blanco != "Sin blanco") {
        turno.target = mode === "autoFill" ? "" : this.blanco;
      }
      turno.accion = mode === "autoFill" ? "F. Ninguna" : this.accion;
      turno.habilidad = mode === "autoFill" ? "" : this.habilidad;
      turno.observaciones = mode === "autoFill" ? "" : this.observaciones;
      partidaLog.push(turno);
      this.partida.log = partidaLog;
      firebase
        .database()
        .ref(`/Aventuras/${this.$store.getters.getAventura}/partida/log`)
        .set(partidaLog);
      console.log("CHAU");
    },
    endTurn(isTheEnd) {
      //Creo la partida y la subo
      //Jugador termino su turno
      this.pjFinishedTurn = true;
      this.fillPjTurn(this.playerTurn, "playerTurn");
      //Cambios en el pj si se duerme, despierta o come/bebe en este turno que pasó
      if (
        this.accion === "J. Dormir" ||
        this.accion === "J. Despertar" ||
        this.accion === "K. Comer/Beber"
      ) {
        this.endTurnPjChanges;
      }
      console.log("endTurnPjChanges completed");
      //Preparo PROXIMO TURNO
      //Me fijo que jugadores aun no han terminado
      let pnjsUnfinished = Object.keys(this.partida.temp).filter(
        name => this.partida.temp[name].pjFinishedTurn === false
      );
      //Si hay jugadores sin terminar agarra el primer index de ellos y sigue el turno
      if (pnjsUnfinished[0]) {
        firebase
          .database()
          .ref(`/Aventuras/${this.$store.getters.getAventura}/playerTurn`)
          .set(pnjsUnfinished[0]);
      }
      //Si todos terminaron o decidimos cortar aca se acaba el asalto
      if (!pnjsUnfinished[0] || isTheEnd) {
        //console.log("cambia el turno");
        if (pnjsUnfinished[0]) {
          console.log("fillPjTurn 2 init");
          pnjsUnfinished.forEach(pjName => {
            this.fillPjTurn(pjName, "autoFill");
          });
          console.log("fillPjTurn 2 end");
        }
        this.partida.resolveAssault = true;
        firebase
          .database()
          .ref(`/Aventuras/${this.$store.getters.getAventura}/partida`)
          .set(this.partida);
      }
      console.log("endturn end");
    },
    endTurnPjChanges() {
      //Si se duerme o despierta
      if (this.accion === "J. Dormir") {
        //console.log("endTurn", "se duerme");
        //Lo duermo
        this.pj.despierto = false;
        firebase
          .database()
          .ref(`pjs/${this.playerTurn}/despierto`)
          .set(this.pj.despierto);
        //Creo objeto de cansancio con el inicio
        let newObj = {};
        newObj.inicio = this.partida.date;
        firebase
          .database()
          .ref(`pjs/${this.playerTurn}/estado/cansancio`)
          .set(newObj);
      }
      //Si despertó
      if (this.accion === "J. Despertar") {
        this.pj.despierto = true;
        firebase
          .database()
          .ref(`pjs/${this.playerTurn}/despierto`)
          .set(this.pj.despierto);
        //Completo objeto de cansancio y averiguo cuanto durmio
        let newObj = this.pj.estado.cansancio;
        newObj.final = this.partida.date;
        newObj.duracion = this.getHoursOfDifference(
          newObj.inicio,
          newObj.final
        );
        newObj.calidad = this.calidad1;
        newObj.desc = this.observaciones;
        //Me fijo si durmio bien o mal y calculo el cansancio para luego subirlo a la bbdd
        //console.log("0", this.pj.estado.Actividad.cansancio);
        switch (this.calidad1) {
          case "Pobre":
            this.pj.estado.Actividad.cansancio = (
              this.pj.estado.Actividad.cansancio / 2
            ).toFixed();
            break;
          case "Normal":
            this.pj.estado.Actividad.cansancio = 0;
            break;
          case "Excelente":
            this.pj.estado.Actividad.cansancio = 3;
            break;
          default:
            this.pj.estado.Actividad.cansancio = 0;
            break;
        }
        newObj.oldValue = this.pj.estado.Actividad.cansancio;
        //console.log("2", this.pj.estado.Actividad.cansancio);
        //Subo el nuevo valor del cansancio en el general
        firebase
          .database()
          .ref(`pjs/${this.playerTurn}/estado/Actividad/cansancio`)
          .set(this.pj.estado.Actividad.cansancio);
        //Subo el objeto de cansancio
        firebase
          .database()
          .ref(`pjs/${this.playerTurn}/estado/cansancio`)
          .set(newObj);
        //console.log("3", this.pj.estado.Actividad.cansancio);
        this.getTotalEstado(this.playerTurn);
      }
      //Si come o bebe
      if (this.accion === "K. Comer/Beber") {
        // console.log("endTurn", "come o bebe");
        let newObj = {};
        //Si come creo la fecha de comida y subo el calculo nuevo de hambre
        if (this.calidad1 != "No consume") {
          newObj.ultimaComida = this.partida.date;
          newObj.calidadComida = this.calidad1;
          switch (this.calidad1) {
            case "Pobre":
              this.pj.estado.Actividad.hambre = (
                this.pj.estado.Actividad.hambre / 2
              ).toFixed();
              break;
            case "Normal":
              this.pj.estado.Actividad.hambre = 0;
              break;
            case "Excelente":
              this.pj.estado.Actividad.hambre = 3;
              break;
            default:
              this.pj.estado.Actividad.hambre = 0;
              break;
          }
          newObj.comidaOldValue = this.pj.estado.Actividad.hambre;
          firebase
            .database()
            .ref(`pjs/${this.playerTurn}/estado/Actividad/hambre`)
            .set(this.pj.estado.Actividad.hambre);
        }
        //Si toma creo la fecha de bebida y subo el calculo nuevo de hambre
        if (this.calidad2 != "No consume") {
          newObj.oldValue = this.pj.estado.Actividad.sed;
          newObj.ultimaBebida = this.partida.date;
          newObj.calidadBebida = this.calidad2;
          switch (this.calidad2) {
            case "Pobre":
              this.pj.estado.Actividad.sed = (
                this.pj.estado.Actividad.sed / 2
              ).toFixed();
              break;
            case "Normal":
              this.pj.estado.Actividad.sed = 0;
              break;
            case "Excelente":
              this.pj.estado.Actividad.sed = 3;
              break;
            default:
              this.pj.estado.Actividad.sed = 0;
              break;
          }
          newObj.bebidaOldValue = this.pj.estado.Actividad.sed;
          firebase
            .database()
            .ref(`pjs/${this.playerTurn}/estado/Actividad/sed`)
            .set(this.pj.estado.Actividad.sed);
        }
        //Creo el objeto de seguimiento
        firebase
          .database()
          .ref(`pjs/${this.playerTurn}/estado/consumos`)
          .set(newObj);
      }
    },
    changePj(currentPj) {
      //Salvo el estado del jugador anterior
      let tempData = {};
      tempData.pjFinishedTurn = this.pjFinishedTurn;
      tempData.accion = this.accion;
      tempData.isMontado = this.isMontado;
      tempData.filteredHabs = this.filteredHabs;
      tempData.habilidad = this.habilidad;
      tempData.dificultad = this.dificultad;
      tempData.dificultadValue = this.dificultadValue;
      tempData.blanco = this.blanco;
      tempData.critico = this.critico;
      tempData.bd = this.bd;
      tempData.porcentajeBO = this.porcentajeBO;
      tempData.valores = this.valores;
      tempData.isAbierta = this.isAbierta;
      tempData.dado2 = this.dado2;
      tempData.criticosYpifias = this.criticosYpifias;
      tempData.resultado = this.resultado;
      tempData.observaciones = this.observaciones;
      tempData.calidad2 = this.calidad2;
      tempData.calidad1 = this.calidad1;
      tempData.metrosMovidos = this.metrosMovidos;
      this.passIndexToFather(this.galleryIndex);
      firebase
        .database()
        .ref(
          `/Aventuras/${this.$store.getters.getAventura}/partida/temp/${this.playerTurn}`
        )
        .set(tempData);
      firebase
        .database()
        .ref(`/Aventuras/${this.$store.getters.getAventura}/playerTurn`)
        .set(currentPj);
    },
    pjTurnChanges(pj) {
      // debugger;
      //ATURDIDO
      let newEstado = this.pnjs[pj].estado;
      if (newEstado.Aturdido.status && newEstado.Aturdido.duracion != 0) {
        newEstado.Aturdido.duracion = newEstado.Aturdido.duracion - 1;
        if (newEstado.Aturdido.duracion <= 0) {
          newEstado.Aturdido.status = false;
        }
      }
      //HEMORRAGIA - PERDIDA DE PV
      if (newEstado["Puntos por asalto"].pv != 0) {
        // debugger;
        let pvLost = newEstado["Puntos por asalto"].pv;
        //Si ya se acabo el tiempo de hemorragia y sigue teniendo value de perdida
        if (newEstado["Puntos por asalto"].duracion <= 1) {
          newEstado["Puntos por asalto"].pv = 0;
          newEstado["Puntos por asalto"].duracion = 0;
        } else {
          newEstado["Puntos por asalto"].duracion =
            newEstado["Puntos por asalto"].duracion - 1;
          //Gestion de pv
          //Si es PJ
          if (this.isPj(pj)) {
            this.pnjs[pj].currentPv = this.pnjs[pj].currentPv - pvLost;
            firebase
              .database()
              .ref(`pjs/${pj}/currentPv`)
              .set(this.pnjs[pj].currentPv);
          }
          //Si es criatura
          if (this.pnjs[pj].criatura) {
            this.pnjs[pj].currentPv = this.pnjs[pj].currentPv - pvLost;
            firebase
              .database()
              .ref(
                `/Aventuras/${this.$store.getters.getAventura}/Pnjs/${pj}/currentPv`
              )
              .set(this.pnjs[pj].currentPv);
            //Si es PNJ
          }
          if (this.pnjs[pj].habilidades.currentPv) {
            this.pnjs[pj].habilidades.currentPv =
              this.pnjs[pj].habilidades.currentPv - pvLost;
            firebase
              .database()
              .ref(
                `/Aventuras/${this.$store.getters.getAventura}/Pnjs/${pj}/habilidades/currentPv`
              )
              .set(this.pnjs[pj].habilidades.currentPv);
          }
        }
      }
      //Si esta con actividad negativa
      if (newEstado.Actividad.value != 0 && newEstado.Actividad.duracion > 0) {
        newEstado.Actividad.duracion = newEstado.Actividad.duracion - 1;
        if (newEstado.Actividad.duracion <= 0) {
          newEstado.Actividad.value = 0;
        }
      }
      //Recalculo de hambre, sed y cansancio si es un PJ, esta despierto y pasaron horas
      if (this.isPj(pj) && this.partida.date != this.testDate) {
        //CANSANCIO
        if (newEstado.cansancio && this.pnjs[pj].despierto) {
          //Me fijo hace cuanto se desperto
          let horasSinDormir = this.getHoursOfDifference(
            newEstado.cansancio.final,
            this.partida.date
          );
          //Si se desperto hace mas de 16 hs comienza a haber penalizacion
          if (horasSinDormir > 16) {
            //Definimos un valor de bonificacion heredado positivo o negativo
            let oldValue;
            newEstado.cansancio.oldValue
              ? (oldValue = newEstado.cansancio.oldValue)
              : (oldValue = 0);
            //Sumo el modificador heredado por el nuevo q se actualiza
            let newValue =
              parseInt(oldValue) + parseInt(-Math.abs(horasSinDormir - 16));
            //La penalizacion no puede ser menor que -50
            newValue < -50 ? (newValue = -50) : (newValue = newValue);
            //Subo el nuevo cansancio y sumo todos los valores para cambiar el total de penalizaciones
            newEstado.Actividad.cansancio = newValue;
          }
        }
        //COMIDA Y BEBIDA
        let horasSinComer = this.getHoursOfDifference(
          newEstado.consumos.ultimaComida,
          this.partida.date
        );
        if (horasSinComer > 6) {
          let comidaOldValue;
          newEstado.consumos.comidaOldValue
            ? (comidaOldValue = newEstado.consumos.comidaOldValue)
            : (comidaOldValue = 0);
          let newValue =
            parseInt(comidaOldValue) + parseInt(-Math.abs(horasSinComer - 6));
          newValue < -50 ? (newValue = -50) : (newValue = newValue);
          newEstado.Actividad.hambre = newValue;
        }
        let horasSinBeber = this.getHoursOfDifference(
          newEstado.consumos.ultimaBebida,
          this.partida.date
        );
        if (horasSinBeber > 6) {
          let bebidaOldValue;
          newEstado.consumos.bebidaOldValue
            ? (bebidaOldValue = newEstado.consumos.bebidaOldValue)
            : (bebidaOldValue = 0);
          let newValue =
            parseInt(bebidaOldValue) + parseInt(-Math.abs(horasSinBeber - 6));
          newValue < -50 ? (newValue = -50) : (newValue = newValue);
          newEstado.Actividad.sed = newValue;
        }
        //console.log("llegaste");
      }
      if (this.isPj(pj)) {
        firebase
          .database()
          .ref(`pjs/${pj}/estado/`)
          .set(newEstado);
      } else {
        firebase
          .database()
          .ref(
            `/Aventuras/${this.$store.getters.getAventura}/Pnjs/${pj}/estado`
          )
          .set(newEstado);
      }
      this.getTotalEstado(pj);
    }
  },
  watch: {
    dificultad(newValue, oldValue) {
      let value = parseInt(newValue.replace(/[^-0-9]/g, ""));
      if (value) {
        this.dificultadValue = value;
      } else {
        this.dificultadValue = 0;
      }
    },
    accion(newValue, oldValue) {
      let param = this.accion === "L. Sufrir un critico" ? false : "all";
      this.reset(param);
    },
    habilidad(newValue, oldValue) {
      // console.log("old", oldValue, "new", newValue);
      this.getBonsOfHability();
    },
    porcentajeBO(newValue, oldValue) {
      //console.log("oldBO", oldValue, "newBO", newValue);
    }
  }
};
</script>

<style scoped>
img.finished {
  opacity: 0.3 !important;
  pointer-events: none;
  cursor: none;
}
.popover {
  position: fixed !important;
  top: 0px !important;
  left: 340px !important;
}
.popover .arrow {
  display: none !important;
}

.btn-merp {
  background-color: rgba(255, 255, 255, 0.1) !important;
  /* border: 1px solid rgba(0,0,0, 0.5)!important; */
  border: 1.5px solid rgba(255, 255, 255, 0.1) !important;
  color: #d0d0d0 !important;
  margin-right: 7px;
}

.energia {
  margin-top: 10px;
  width: 48px;
  height: 5px;
}
</style>
