<template>
  <div class="sidebar-dj-body">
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
            <!-- <p><b>Fecha:</b> {{ partida.target }} {{new Date(timestamp.seconds * 1000)}}</p> -->
            <!-- <p class="mb-0"><b>Accion:</b> {{ partida.accion }}</p>
            <p><b>Blanco:</b> {{ partida.target }}</p>
            <p v-if="partida.resultado" class="mb-0">{{ partida.resultado }}</p>
            <p v-if="partida.observaciones" class="mb-0">
              {{ partida.observaciones }}
            </p> -->
          </div>
        </template>
        <template v-if="!partida.status && !showLogs">
          <button @click="iniciarPartida" type="button" class="btn btn-merp">
            Iniciar Asalto
          </button>
        </template>
        <template v-if="partida.resolveAssault && partida.status && !showLogs">
          <h6 class="pt-0 mt-2" style="font-style: italic;">
            {{ this.currentMap }}
          </h6>
          <p>
            Asalto <b>{{ this.partida.number }}</b>
          </p>
          <div
            class="pb-3 mb-2 card"
            style="background-color: rgba(255,255,255, 0.1)!important; padding: 10px;"
            v-for="(log, i) in getLog()"
            :key="i"
          >
            <div class="row mb-3">
              <div class="mb-0 col-2">
                <img
                  :src="`${pnjs[log.player].min}`"
                  class="mr-3"
                  alt=""
                  style="height:47px; width:47px; cursor: pointer;"
                  :id="pnjs[log.player].min"
                  ref="button"
                  @click="openPopover(pnjs[log.player].min, log.player)"
                />
                <b-progress
                  v-if="!pnjs[log.player].currentPv"
                  :value="pnjs[log.player].habilidades.currentPv"
                  :max="pnjs[log.player].habilidades.totalPv"
                  class="energia"
                  :class="{
                    success:
                      pnjs[log.player].habilidades.currentPv >=
                      (pnjs[log.player].habilidades.totalPv * 2) / 3,
                    warning:
                      pnjs[log.player].habilidades.currentPv >=
                        (pnjs[log.player].habilidades.totalPv * 1) / 3 &&
                      pnjs[log.player].habilidades.currentPv <
                        (pnjs[log.player].habilidades.totalPv * 2) / 3,
                    danger:
                      pnjs[log.player].habilidades.currentPv <=
                      (pnjs[log.player].habilidades.totalPv * 1) / 3
                  }"
                >
                </b-progress>
                <b-progress
                  v-if="pnjs[log.player].currentPv"
                  :value="pnjs[log.player].currentPv"
                  :max="pnjs[log.player].totalPv"
                  class="energia"
                  :class="{
                    success:
                      pnjs[log.player].currentPv >=
                      (pnjs[log.player].totalPv * 2) / 3,
                    warning:
                      pnjs[log.player].currentPv >=
                        (pnjs[log.player].totalPv * 1) / 3 &&
                      pnjs[log.player].currentPv <
                        (pnjs[log.player].totalPv * 2) / 3,
                    danger:
                      pnjs[log.player].currentPv <=
                      (pnjs[log.player].totalPv * 1) / 3
                  }"
                >
                </b-progress>
                <b-popover :target="pnjs[log.player].min">
                  <template #title>
                    <b-button
                      @click="closePopover(pnjs[log.player].min, log.player)"
                      class="close"
                      aria-label="Close"
                    >
                      <span class="d-inline-block" aria-hidden="true"
                        >&times;</span
                      >
                    </b-button>
                    {{ log.player }}
                  </template>

                  <div>
                    <div class="row mt-2 mb-4">
                      <!-- <div class="col-6  py-2"><p>&nbsp;&nbsp;Puntos de vida por asalto</p></div> -->
                      <div v-if="tempInfo" class="col-12 mb-4 py-0">
                        <label v-if="tempInfo.estado.Visible.status"
                          >Visible para los jugadores</label
                        >
                        <label v-else>Invisible para los jugadores</label>
                        <b-form-checkbox
                          v-model="tempInfo.estado.Visible.status"
                          name="check-button"
                          switch
                        >
                        </b-form-checkbox>
                      </div>
                      <div class="col-6  py-0">
                        <div class="form-group py-0 mb-0">
                          <label for="">PV actuales</label>
                          <input
                            name="habilidades"
                            id="currentPv"
                            placeholder="description"
                            type="number"
                            @change="handleEstado($event, log.player)"
                            :value="
                              pnjs[log.player].currentPv
                                ? pnjs[log.player].currentPv
                                : pnjs[log.player].habilidades.currentPv
                            "
                            class="form-control"
                          />
                        </div>
                      </div>
                      <div class="col-6  py-0">
                        <div class="form-group py-0 mb-0">
                          <label for="">PV totales</label>
                          <input
                            name="habilidades"
                            disabled
                            id="totalPv"
                            placeholder="description"
                            type="number"
                            @change="handleEstado($event, log.player)"
                            :value="
                              pnjs[log.player].currentPv
                                ? pnjs[log.player].totalPv
                                : pnjs[log.player].habilidades.totalPv
                            "
                            class="form-control"
                          />
                        </div>
                      </div>
                    </div>
                    <div class="row mt-2">
                      <div v-if="tempInfo" class="col-6  py-0">
                        <label for="">Aturdido</label>
                        <b-form-checkbox
                          v-model="tempInfo.estado.Aturdido.status"
                          name="check-button"
                          switch
                        >
                        </b-form-checkbox>
                      </div>

                      <div class="col-6 py-0">
                        <div class="form-group py-0 mb-0">
                          <label for="">N Asaltos</label>
                          <input
                            name="Aturdido"
                            id="duracion"
                            placeholder="description"
                            min="0"
                            type="number"
                            @change="handleEstado($event, log.player)"
                            :value="pnjs[log.player].estado.Aturdido.duracion"
                            class="form-control"
                          />
                        </div>
                      </div>
                    </div>
                    <div class="row  mt-2">
                      <!-- <div class="col-6  py-2"><p>&nbsp;&nbsp;Bon/Pen a la actividad</p></div> -->
                      <div class="col-6  py-0">
                        <div class="form-group py-0 mb-0">
                          <label for=""> Actividad</label>
                          <input
                            name="Actividad"
                            id="value"
                            placeholder="description"
                            type="number"
                            @change="handleEstado($event, log.player)"
                            :value="pnjs[log.player].estado.Actividad.value"
                            class="form-control"
                          />
                        </div>
                      </div>
                      <div class="col-6  py-0">
                        <div class="form-group py-0 mb-0">
                          <label for="">N asaltos</label>
                          <input
                            name="Actividad"
                            id="duracion"
                            placeholder="description"
                            type="number"
                            @change="handleEstado($event, log.player)"
                            :value="pnjs[log.player].estado.Actividad.duracion"
                            class="form-control"
                          />
                        </div>
                      </div>
                    </div>
                    <div class="row mt-2 mb-4">
                      <!-- <div class="col-6  py-2"><p>&nbsp;&nbsp;Puntos de vida por asalto</p></div> -->
                      <div class="col-6  py-0">
                        <div class="form-group py-0 mb-0">
                          <label for="">PV x Asa.</label>
                          <input
                            name="Puntos por asalto"
                            id="pv"
                            placeholder="description"
                            type="number"
                            @change="handleEstado($event, log.player)"
                            :value="
                              pnjs[log.player].estado['Puntos por asalto'].pv
                            "
                            class="form-control"
                          />
                        </div>
                      </div>
                      <div class="col-6  py-0">
                        <div class="form-group py-0 mb-0">
                          <label for="">N de asaltos</label>
                          <input
                            name="Puntos por asalto"
                            id="duracion"
                            placeholder="description"
                            type="number"
                            @change="handleEstado($event, log.player)"
                            :value="
                              pnjs[log.player].estado['Puntos por asalto']
                                .duracion
                            "
                            class="form-control"
                          />
                        </div>
                      </div>
                    </div>

                    <b-button
                      @click="closePopover(pnjs[log.player].min, log.player)"
                      size="sm"
                      variant="danger"
                      >Cancel</b-button
                    >
                    <b-button
                      @click="aceptPopover(pnjs[log.player].min, log.player)"
                      size="sm"
                      variant="primary"
                      >Ok</b-button
                    >
                  </div>
                </b-popover>
              </div>
              <div class="col-10 pr-0">
                <div class="pb-1">
                  <span style="font-weight: 500; margin-bottom: 5px;">
                    {{ log.player }}
                  </span>
                  <span style="font-style: italic;">
                    {{
                      pnjs[log.player].currentPv
                        ? pnjs[log.player].currentPv +
                          "/" +
                          pnjs[log.player].totalPv
                        : pnjs[log.player].habilidades.currentPv +
                          "/" +
                          pnjs[log.player].habilidades.totalPv
                    }}
                  </span>
                </div>

                <span
                  class="aventura-text"
                  style="line-height: 1.2; font-size: 0.74rem; padding-top:5px;"
                >
                  <span
                    v-if="pnjs[log.player].estado.Aturdido.status"
                    style="font-weight: 600; font-style: normal; line-height: 1.2;  padding-right:8px;"
                  >
                    <i
                      class="ra ra-player-teleport"
                      id="aturdido"
                      aria-hidden="true"
                      style="font-size: 20px; opacity:0.9;"
                    ></i>
                    <span>
                      {{
                        pnjs[log.player].estado.Aturdido.duracion != 0
                          ? " x " + pnjs[log.player].estado.Aturdido.duracion
                          : ""
                      }}
                    </span>
                  </span>

                  <span
                    style="font-weight: 600; font-style: normal; line-height: 1.2;  padding-right:8px; position:relative"
                  >
                    <i
                      v-if="
                        pnjs[log.player].estado['Puntos por asalto'].pv != 0
                      "
                      class="ra ra-droplet"
                      id="actividad"
                      aria-hidden="true"
                      style="font-size: 20px; opacity:0.9;"
                    ></i>
                    <span>
                      {{
                        pnjs[log.player].estado["Puntos por asalto"].pv != 0
                          ? pnjs[log.player].estado["Puntos por asalto"].pv
                          : ""
                      }}
                    </span>
                    <span>
                      {{
                        pnjs[log.player].estado["Puntos por asalto"].duracion !=
                        0
                          ? " x " +
                            pnjs[log.player].estado["Puntos por asalto"]
                              .duracion
                          : ""
                      }}
                    </span>
                  </span>

                  <span
                    style="font-weight: 600; font-style: normal; line-height: 1.2;  padding-right:8px; position:relative"
                  >
                    <i
                      v-if="pnjs[log.player].estado.Actividad.value != 0"
                      class="fa fa-leaf"
                      id="actividad"
                      aria-hidden="true"
                      style=" font-size: 20px; opacity:0.9;"
                    ></i>
                    <span>
                      {{
                        pnjs[log.player].estado.Actividad.value != 0
                          ? pnjs[log.player].estado.Actividad.value
                          : ""
                      }}
                      {{
                        pnjs[log.player].estado.Actividad.duracion != 0
                          ? " x " + pnjs[log.player].estado.Actividad.duracion
                          : ""
                      }}
                    </span>
                  </span>
                </span>
              </div>
            </div>
            <p class="mb-0" style="font-weight: 600;">
              {{ log.accion.split(". ")[1] }}
            </p>
            <p class="mb-0">{{ log.habilidad }}</p>
            <p class="mb-0 mt-2 aventura-text" v-html="log.resultado"></p>
            <p class="mb-0 mt-1 aventura-text">{{ log.observaciones }}</p>
            <!-- <p>{{log}}</p> -->
          </div>

          <!-- <button
            @click="newAsalto"
            type="button btn btn-merp "
            class="btn btn-merp"
          >
            Nuevo Asalto
          </button> -->
          <button
            @click="finPartida"
            type="button btn btn-merp "
            class="btn btn-merp"
          >
            Fin Asalto
          </button>
        </template>
        <template v-if="partida.status && !partida.resolveAssault && !showLogs">
          <div class="row">
            <div class="col-2">
              <img :src="`${pj.min}`" alt="" style="height:45px; width:45px;" />
            </div>
            <div class="col-10">
              <p class="ml-3 my-2">
                {{ this.playerTurn }}:
                <span>(Asalto: {{ this.partida.number }})</span>
              </p>

              <p
                class="aventura-text"
                style="line-height: 1.2; font-size: 0.74rem;"
              >
                <span
                  v-if="pnjs[this.playerTurn].estado.Aturdido.status"
                  style="font-weight: 600; font-style: normal; line-height: 1.2;  padding-right:8px;"
                >
                  <i
                    class="ra ra-player-teleport"
                    id="aturdido"
                    aria-hidden="true"
                    style="font-size: 20px; opacity:0.9;"
                  ></i>
                  <span>
                    {{
                      pnjs[this.playerTurn].estado.Aturdido.duracion != 0
                        ? " x " + pnjs[this.playerTurn].estado.Aturdido.duracion
                        : ""
                    }}
                  </span>
                </span>

                <span
                  style="font-weight: 600; font-style: normal; line-height: 1.2;  padding-right:8px; position:relative"
                >
                  <i
                    v-if="
                      pnjs[this.playerTurn].estado['Puntos por asalto'].pv != 0
                    "
                    class="ra ra-droplet"
                    id="actividad"
                    aria-hidden="true"
                    style="font-size: 20px; opacity:0.9;"
                  ></i>
                  <span>
                    {{
                      pnjs[this.playerTurn].estado["Puntos por asalto"].pv != 0
                        ? pnjs[this.playerTurn].estado["Puntos por asalto"].pv
                        : ""
                    }}
                  </span>
                </span>

                <span
                  style="font-weight: 600; font-style: normal; line-height: 1.2;  padding-right:8px; position:relative"
                >
                  <i
                    v-if="pnjs[this.playerTurn].estado.Actividad.value != 0"
                    class="fa fa-leaf"
                    id="actividad"
                    aria-hidden="true"
                    style=" font-size: 20px; opacity:0.9;"
                  ></i>
                  <span>
                    {{
                      pnjs[this.playerTurn].estado.Actividad.value != 0
                        ? pnjs[this.playerTurn].estado.Actividad.value
                        : ""
                    }}
                    {{
                      pnjs[this.playerTurn].estado.Actividad.duracion != 0
                        ? " x " +
                          pnjs[this.playerTurn].estado.Actividad.duracion
                        : ""
                    }}
                  </span>
                </span>
              </p>
            </div>
          </div>
          <div class="form-group">
            <label for="accion" class="">Accion del turno </label>
            <select
              v-model="accion"
              @change="getHab($event)"
              name="accion"
              id="accion"
              class="form-control"
            >
              <option>F. Ninguna</option>
              <template v-if="!this.pj.criatura">
                <option v-if="this.pj.magia">A. Preparar Hechizo </option>
                <option v-if="this.pj.magia">B. Realizar hechizo </option>
                <option>C. Atacar con proyectiles</option>
                <option>D. Cargar proyectil</option>
                <option>E. Parar ataque con proyectiles</option>
                <option>F. Maniobra movimiento MM</option>
              </template>
              <option>G. Ataque cuerpo a cuerpo</option>
              <option>H. Movimiento</option>
              <template v-if="!this.pj.criatura">
                <option>I. Maniobra Estática ME</option>
                <option>J. Dormir </option>
                <option>K. Comer/Beber </option>
              </template>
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
            </select>
          </div>
          <!-- OBSERVACIONES -->
          <template
            v-if="
              this.accion === 'F. Ninguna' ||
                this.accion === 'D. Cargar proyectil' ||
                this.accion === 'A. Preparar Hechizo'
            "
          >
            <div class="form-group">
              <!-- <label>Podes agregar alguna informacion extra</label> -->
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

            <button
              @click="endTurn"
              type="button"
              class="btn btn-merp pull-right"
            >
              Fin turno
            </button>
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
            <div class="form-group">
              <!-- <label for="accion" class="">Habilidad</label> -->
              <select
                v-model="habilidad"
                @change="getBonsOfHability($event)"
                name="accion"
                id="accion"
                class="form-control"
              >
                <option v-if="this.pj.attackType">{{
                  this.pj.attackType
                }}</option>
                <template v-else>
                  <option>Ninguna</option>
                  <option v-for="(hab, i) in this.filteredHabs" :key="i"
                    >{{ hab }}
                  </option>
                </template>
              </select>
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
                v-if="this.accion === 'F. Maniobra movimiento MM'"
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
            <div
              v-if="
                this.accion != 'H. Movimiento' ||
                  this.accion != 'A. Preparar Hechizo'
              "
              class="form-row"
            >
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
                <div class="form-group">
                  <label for="precio"
                    >Extra
                    <small
                      v-if="this.pj.estado.Actividad.value != 0"
                      style="font-size: 70%;"
                      >({{ this.pj.estado.Actividad.value }}?)</small
                    ></label
                  >
                  <input
                    v-model="valores.extra"
                    name="cantMonedas"
                    id="cantMonedas"
                    placeholder="Extra"
                    type="number"
                    class="form-control input-extra"
                  />
                </div>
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
                    v-model="valores.extra"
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
                <label v-if="this.accion === 'B. Realizar hechizo'" for="precio"
                  >Resistencia
                </label>
                <label v-else for="precio">BD </label>
                <div class="form-group">
                  <input
                    v-if="
                      this.accion === 'C. Atacar con proyectiles' ||
                        this.accion === 'G. Ataque cuerpo a cuerpo'
                    "
                    :value="
                      this.pnjs[this.blanco].criatura
                        ? this.pnjs[this.blanco].bd
                        : getData(
                            this.blanco,
                            'Bonificación Defensiva',
                            'total'
                          )
                    "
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
                    name="cantMonedas"
                    id="cantMonedas"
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
                  this.criticosYpifias === 'Critico' &&
                    this.accion === 'B. Realizar hechizo'
                "
                class="col-md-9"
              >
                <label>Tipo de critico del hechizo</label>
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
                    <option>Desequilibrio</option>
                    <option>PE</option>
                    <option>TA</option>
                    <option>AP</option>
                  </select>
                </div>
              </div>
            </div>
            <!-- BOTONERA -->
            <button @click="resolveAction" type="button" class="btn btn-merp ">
              Calcular
            </button>
            <button @click="reset" type="button" class="btn btn-merp ">
              Limpiar
            </button>
            <button
              @click="endTurn"
              type="button"
              class="btn btn-merp pull-right"
            >
              Fin turno
            </button>
          </div>
          <div class="mt-4">
            <p v-html="this.resultado"></p>
          </div>
        </template>
      </div>
    </div>
  </div>
</template>

<script>
import * as firebase from "firebase/app";
import Acciones from "~/store/acciones.json";
import Habilidades from "~/store/guia-habilidades.json";
import Secundarias from "~/store/habilidadesSecundarias.json";
import CatArmas from "~/store/catArmas.json";
import Game from "~/store/gameData.json";
import TipoHechizos from "~/store/classHechizos.json";
import "firebase/storage";
import "firebase/database";

export default {
  data() {
    return {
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
        resolveAssault: false
      },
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
      blanco: "",
      critico: { letra: false, tipo: false },
      valores: { dados: 0, bon: 0, extra: 0, total: 0 },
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
      modificador: false
    };
  },
  props: ["pjName", "playerTurn"],
  created() {
    console.log("created");
    //Aca hay que hacer el selector
    //debugger;
    let jugadores = ["Soma", "Biriuk", "Lolindir", "Baader", "Icaro"];
    let ref = firebase.database().ref(`/`);
    ref.on("value", tempInfo => {
      const game = tempInfo.val();
      //Traigo los jugadores
      let players = {};
      jugadores.forEach(function(player, index) {
        players[player] = game[player];
      });

      //Traeme la partida solo si esta en curso
      if (game.Aventuras[game.currentGame].partida.status === true) {
        this.partida = game.Aventuras[game.currentGame].partida;
      } else {
        //Solo traeme el numero de partida el resto agarralo del data
        this.partida.number = game.Aventuras[game.currentGame].partida.number;
      }
      //Traigo los PNJS y los mezclo con los jugadores
      let pnjsNames =
        game.Aventuras[game.currentGame].mapas[
          game.Aventuras[game.currentGame].currentMap
        ].pnjs;
      if (!pnjsNames) {
        pnjsNames = [];
      }
      // console.log("pnjsNames", pnjsNames);
      //Traigo solo los pnjs de este mapa
      // debugger;
      if (pnjsNames.length !== 0) {
        this.pnjs = Object.fromEntries(
          Object.entries(
            game.Aventuras[game.currentGame].Pnjs
          ).filter(([key, value]) => pnjsNames.some(j => j === key))
        );
      }
      // console.log("pnjs", this.pnjs);
      this.pnjs = { ...this.pnjs, ...players };
      this.pnjsNames = Object.keys(this.pnjs);
      // console.log("testeo", Object.keys(this.pnjs));
      //Defino el jugador que esta en turno pero solo si sigue existiendo
      if (this.pnjsNames.some(j => j === this.playerTurn)) {
        this.pj = this.pnjs[this.playerTurn];
      } else {
        this.pj = this.pnjs[this.pnjsNames[0]];
      }

      //Traigo la fecha y hora de la partida
      this.totalLogs = Array.isArray(game.Aventuras[game.currentGame].totalLogs)
        ? game.Aventuras[game.currentGame].totalLogs
        : [];
      this.partida.date = game.Clima.startDate;
      if (!game.Aventuras[game.currentGame].partida.status) {
        firebase
          .database()
          .ref(`/Aventuras/playerTurn`)
          .set(this.pnjsNames[0]);
      }
      this.currentMap = game.Aventuras[game.currentGame].currentMap;
    });
    this.valores.extra = 9;
    // console.log("created", this.valores.extra);
  },
  methods: {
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
    openPopover(popoverId, pj) {
      console.log("openPopover");
      let temp = this.pnjs[pj];
      this.tempInfo = JSON.parse(JSON.stringify(temp));
      this.$root.$emit("bv::show::popover", popoverId);
    },
    closePopover(popoverId, pj) {
      console.log("cierro sin guardar");
      this.$root.$emit("bv::hide::popover", popoverId);
    },
    aceptPopover(popoverId, pj) {
      console.log("guardo los cambios");
      if (this.isPj(pj)) {
        firebase
          .database()
          .ref(`${pj}`)
          .set(this.tempInfo);
      } else {
        firebase
          .database()
          .ref(`/Aventuras/${this.$store.getters.getAventura}/Pnjs/${pj}`)
          .set(this.tempInfo);
      }
      this.tempInfo = "";
      this.$root.$emit("bv::hide::popover", popoverId);
    },
    handleEstado(e, pj) {
      //Si es PJ y tocamos los PV
      if (
        (e.target.name === "habilidades" && this.isPj(pj)) ||
        this.pnjs[pj].criatura
      ) {
        console.log("criatura");
        this.tempInfo[e.target.id] = parseInt(e.target.value);
      }
      if (
        e.target.name === "habilidades" &&
        !this.isPj(pj) &&
        !this.pnjs[pj].criatura
      ) {
        this.tempInfo.habilidades[e.target.id] = parseInt(e.target.value);

        //Si es PJ o PNJ y no tocamos los pvs
      }
      if (e.target.name != "habilidades") {
        this.tempInfo.estado[e.target.name][e.target.id] = parseInt(
          e.target.value
        );
      }
    },
    iniciarPartida() {
      //Subo la partida a los logs locales
      let logs = this.totalLogs;
      console.log("coso", logs, this.partida);
      // logs = logs.concat(this.partida);
      logs.unshift(this.partida);
      console.log("dale", logs);
      firebase
        .database()
        .ref(`/Aventuras/${this.$store.getters.getAventura}/totalLogs`)
        .set(logs);

      //Pongo el primer jugador
      firebase
        .database()
        .ref(`/Aventuras/${this.$store.getters.getAventura}/playerTurn`)
        .set(this.pnjsNames[0]);
      this.pjTurnChanges(this.pnjsNames[0]);
      this.partida.map = this.currentMap;
      this.partida.status = true;
      this.partida.number = this.partida.number + 1;
      this.partida.asalto = 1;
      this.partida.log = [];
      this.partida.resolveAssault = false;
      this.partida.id = Math.floor(new Date().getTime() + Math.random());
      firebase
        .database()
        .ref(`/Aventuras/${this.$store.getters.getAventura}/partida`)
        .set(this.partida);
    },
    updateLogs() {
      let logs = this.totalLogs;
      logs[0].log = this.partida.log;
      firebase
        .database()
        .ref(`/Aventuras/${this.$store.getters.getAventura}/totalLogs`)
        .set(logs);
    },
    finPartida() {
      this.partida.status = false;
      console.log(this.partida, "es la partida que subo");
      firebase
        .database()
        .ref(`/Aventuras/${this.$store.getters.getAventura}/partida`)
        .set(this.partida);
      this.updateLogs();
      // let logs = this.totalLogs;
      // console.log("coso", logs, this.partida);
      // // logs = logs.concat(this.partida);
      // logs.unshift(this.partida);
      // console.log("dale", logs);

      // firebase
      //   .database()
      //   .ref(`/Aventuras/${this.$store.getters.getAventura}/totalLogs`)
      //   .set(logs);
    },
    newAsalto() {
      console.log("nuevo asalto");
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
      //this.pjTurnChanges(this.pnjsNames[0]);
      this.updateLogs();
    },
    reset() {
      this.isAbierta = false;
      this.criticosYpifias = false;
      this.critico = { letra: false, tipo: false };
      this.valores.dados = 0;
      this.valores.bon = 0;
      this.valores.extra = 0;
      this.dificultadValue = 0;
      this.resultado = "";
      this.habilidad = "";
      this.observaciones = "";
      this.tiradaAbierta = 0;
      this.dado2 = 0;
      this.hechizo = false;
      this.hechizosAprendidos = false;
      this.currentHechizo = false;
      this.claseHechizo = false;
      this.modificador = false;
    },
    getLog() {
      let log = this.partida.log.filter(
        r => r.asalto == this.partida.asalto && r.partida == this.partida.number
      );
      //Ordeno los logs
      log = log.sort((a, b) => a.accion.localeCompare(b.accion));
      console.log("ordenado", log);
      return log;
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
      console.log(
        Secundarias.filter(r => r.movimiento === "0").map(
          current => current.name
        )
      );
    },
    isPj(pj) {
      return this.jugadores.some(j => j === pj);
    },
    getHab(e) {
      console.log("me repito?");
      let accion = e.target.value;
      if (this.isPj(this.playerTurn) && accion) {
        console.log("aca Pj?");
        let result = Acciones[accion].filter(r =>
          this.pj.habilidades.some(j => j.name === r)
        );
        this.filteredHabs = result;
        return;
      }
      if (!this.isPj(this.playerTurn) && accion) {
        console.log("se repite");
        let result = Acciones[accion].filter(val =>
          Object.keys(this.pj.habilidades).includes(val)
        );
        this.filteredHabs = result;
        return;
      }
      return;
    },
    getData(pj, param, value) {
      console.log("getData", pj, param, value);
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
    getBonsOfHability(e) {
      console.log("cambio habilidad", e.target.value);
      if (this.pj.criatura) {
        this.valores.bon = this.pj.bo;
      } else {
        this.valores.bon = this.getData(
          this.playerTurn,
          e.target.value,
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
    getTableResult(tableType) {
      // debugger;
      //Busca en la tabla y da un resultado
      let result = Game[tableType].filter(
        r => r.min <= this.valores.total && r.max >= this.valores.total
      )[0];
      console.log("result", result);
      //Armadura del blanco
      if (this.blanco != "Sin blanco") {
        result = this.pnjs[this.blanco].criatura
          ? result[this.pnjs[this.blanco].armadura]
          : result[Object.keys(this.pnjs[this.blanco].armadura)];
      } else {
        let armadura = Object.keys(this.pj.armadura)[0];
        console.log("armadura", armadura);
        result = result[armadura];
      }
      console.log("getTableResult", result);
      //Fijarse si es pifia (primero de todo)
      if (result.includes("Pifia")) {
        console.log("pifia");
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
        console.log("critico");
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
      let total = critNumber + this.dado2;
      let result = Game["Criticos"].filter(
        r => r.min <= total && r.max >= total
      )[0];
      result = result[this.critico.tipo];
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
      console.log("tr", tr);
      return tr;
    },
    getPjLevel(pj, pjName) {
      //debugger
      let level;
      console.log(pj);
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
          console.log("hechizos sin criticos ni pifias");
          this.getTableResult(this.claseHechizo.tabla);
        }
        //ATAQUE CON ARMAS
        if (
          this.accion === "G. Ataque cuerpo a cuerpo" ||
          this.accion === "C. Atacar con proyectiles"
        ) {
          //Primera iteracion de ataque
          //Restamos la BD del blanco
          this.total =
            this.total -
            (this.pnjs[this.blanco].criatura
              ? this.pnjs[this.blanco].bd
              : this.getData(this.blanco, "Bonificación Defensiva", "total"));
          //Encontramos el tipo de tabla a consultar
          let tableType = this.pj.criatura
            ? this.pj.tabla
            : CatArmas[this.habilidad].cat;
          //Busca si hay critico, pifia o no y nos da el resultado inicial.
          this.getTableResult(tableType);
        }
      }
      //SI HAY PIFIA, CRITICO O TR
      if (this.criticosYpifias) {
        //Si hay Tirada de Resistencia del blanco del hechizo
        if (this.criticosYpifias === "TR") {
          console.log("criticos y pifias");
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
          console.log(
            "resultado de tr",
            resistencia,
            "valor a superar",
            limite
          );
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
          console.log("estas");
          let result = this.getCritico();
          this.resultado = this.resultado + ". " + result;
          return;
        }
        //Pifia
        if (this.criticosYpifias.includes("Pifia")) {
          //Obtener resultado de la Pifia
          console.log("pifia", this.criticosYpifias);
          let pifiaResult = Game[this.criticosYpifias].filter(
            r => r.min <= this.dado2 && r.max >= this.dado2
          )[0];
          this.resultado = this.criticosYpifias + ": " + pifiaResult.desc;
          return;
        }
      }
      //Movimiento
      if (this.accion === "H. Movimiento") {
        this.resultado =
          this.playerTurn + " se mueve " + this.valores.extra + " metros.";
      }
      //Maniobra estatica ME
      if (this.accion === "I. Maniobra Estática ME") {
        let result = Game[this.accion].filter(
          r => r.min <= this.valores.total && r.max >= this.valores.total
        )[0];
        if (Object.keys(result).some(j => j === this.habilidad)) {
          console.log("especial");
          this.resultado = result[this.habilidad];
        } else {
          this.resultado = result.General;
        }
      }
      //MM Maniobra de movimiento
      if (this.accion === "F. Maniobra movimiento MM") {
        //Si no falla la MM
        if (!this.criticosYpifias) {
          let result = Game[this.accion].filter(
            r => r.min <= this.valores.total && r.max >= this.valores.total
          )[0];
          this.resultado =
            "Tenes un " +
            result[this.dificultad] +
            "% de conseguir la maniobra.";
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
          console.log(result.desc);
          this.criticosYpifias = false;
          this.resultado = result.desc;
        }
      }
    },
    endTurn() {
      let partidaLog;
      !this.partida.log ? (partidaLog = []) : (partidaLog = this.partida.log);
      let turno = {};
      turno.player = this.playerTurn;
      turno.min = this.pnjs[this.playerTurn].min;
      turno.map = this.currentMap;
      turno.partida = this.partida.number;
      turno.idPartida = this.partida.id;
      turno.asalto = this.partida.asalto;
      turno.resultado = this.resultado;
      if (this.blanco && this.blanco != "Sin blanco") {
        turno.target = this.blanco;
      }
      turno.accion = this.accion;
      turno.habilidad = this.habilidad;
      turno.observaciones = this.observaciones;
      partidaLog.push(turno);
      console.log(partidaLog);
      //this.reset()
      firebase
        .database()
        .ref(`/Aventuras/${this.$store.getters.getAventura}/partida/log`)
        .set(partidaLog);

      let nextIndex = this.pnjsNames.indexOf(this.playerTurn) + 1;
      if (nextIndex != this.pnjsNames.length) {
        console.log("length thisplayers", this.pnjsNames.length);
        console.log(this.pnjsNames[nextIndex]);
        let nextPjName = this.pnjsNames[nextIndex];
        this.pjTurnChanges(nextPjName);
        firebase
          .database()
          .ref(`/Aventuras/${this.$store.getters.getAventura}/playerTurn`)
          .set(this.pnjsNames[nextIndex]);
      } else {
        console.log("cambia el turno");
        this.partida.resolveAssault = true;
        firebase
          .database()
          .ref(`/Aventuras/${this.$store.getters.getAventura}/partida`)
          .set(this.partida);
      }
    },
    pjTurnChanges(pj) {
      //Si esta aturdido
      if (
        this.pnjs[pj].estado.Aturdido.status &&
        this.pnjs[pj].estado.Aturdido.duracion != 0
      ) {
        let newValue = this.pnjs[pj].estado.Aturdido.duracion - 1;
        this.pnjs[pj].estado.Aturdido.duracion = newValue;
        console.log("Aturdido", newValue);
        if (this.isPj(pj)) {
          firebase
            .database()
            .ref(`${pj}/estado/Aturdido/duracion`)
            .set(newValue);
          if (newValue <= 0) {
            firebase
              .database()
              .ref(`${pj}/estado/Aturdido/status`)
              .set(false);
          }
        } else {
          firebase
            .database()
            .ref(
              `/Aventuras/${this.$store.getters.getAventura}/Pnjs/${pj}/estado/Aturdido/duracion`
            )
            .set(newValue);
          if (newValue <= 0) {
            firebase
              .database()
              .ref(
                `/Aventuras/${this.$store.getters.getAventura}/Pnjs/${pj}/estado/Aturdido/status`
              )
              .set(false);
          }
        }
      }
      //Si esta con hemorragia
      if (this.pnjs[pj].estado["Puntos por asalto"].pv != 0) {
        //debugger;
        let pvLost = this.pnjs[pj].estado["Puntos por asalto"].pv;
        //Si ya se acabo el tiempo de hemorragia y sigue teniendo value de perdida
        let ptsXasa = "Puntos por asalto";
        let noMoreBlood =
          this.pnjs[pj].estado["Puntos por asalto"].duracion <= 0;
        //Es pj
        if (this.isPj(pj)) {
          console.log("pj", pj, "pierde", pvLost);
          if (noMoreBlood) {
            firebase
              .database()
              .ref(`${pj}/estado/${ptsXasa}/pv`)
              .set(0);
          } else {
            firebase
              .database()
              .ref(`${pj}/currentPv`)
              .set(this.pnjs[pj].currentPv - pvLost);
          }
        }
        //Es criatura
        if (this.pnjs[pj].criatura) {
          console.log("criat", pj, "pierde", pvLost);
          if (noMoreBlood) {
            firebase
              .database()
              .ref(
                `/Aventuras/${this.$store.getters.getAventura}/Pnjs/${pj}/estado/${ptsXasa}/pv`
              )
              .set(0);
          } else {
            firebase
              .database()
              .ref(
                `/Aventuras/${this.$store.getters.getAventura}/Pnjs/${pj}/currentPv`
              )
              .set(this.pnjs[pj].currentPv - pvLost);
          }
        }
        //Es Pnj
        if (!this.isPj(pj) && !this.pnjs[pj].criatura) {
          console.log("pnj", pj, "pierde", pvLost);
          if (noMoreBlood) {
            firebase
              .database()
              .ref(
                `/Aventuras/${this.$store.getters.getAventura}/Pnjs/${pj}/estado/${ptsXasa}/pv`
              )
              .set(0);
          } else {
            firebase
              .database()
              .ref(
                `/Aventuras/${this.$store.getters.getAventura}/Pnjs/${pj}/estado/${ptsXasa}/pv`
              )
              .set(this.pnjs[pj].habilidades.currentPv - pvLost);
          }
        }
      }
      //Si esta con actividad negativa
      if (
        this.pnjs[pj].estado.Actividad.value != 0 &&
        this.pnjs[pj].estado.Actividad.duracion > 0
      ) {
        let newValue = this.pnjs[pj].estado.Actividad.duracion - 1;
        this.pnjs[pj].estado.Actividad.duracion = newValue;
        if (this.isPj(pj)) {
          firebase
            .database()
            .ref(`${pj}/estado/Actividad/duracion`)
            .set(newValue);
          if (newValue <= 0) {
            firebase
              .database()
              .ref(`${pj}/estado/Actividad/value`)
              .set(0);
          }
        } else {
          firebase
            .database()
            .ref(
              `/Aventuras/${this.$store.getters.getAventura}/Pnjs/${pj}/estado/Actividad/duracion`
            )
            .set(newValue);
          if (newValue <= 0) {
            firebase
              .database()
              .ref(
                `/Aventuras/${this.$store.getters.getAventura}/Pnjs/${pj}/estado/Actividad/value`
              )
              .set(0);
          }
        }
      }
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
      this.reset();
    },
    //Cambio el blanco segun se clickea
    pjName: {
      immediate: true,
      handler(val, oldVal) {
        console.log(val);
        this.blanco = val;
      }
    }
    //Agrego los modificadores a la actividad
    // playerTurn: {
    //   immediate: true,
    //   handler (val, oldVal) {
    //     this.valores.extra = this.pnjs[val].estado.Actividad.value;
    //   }
    // }
  }
};
</script>

<style scoped>
/* input[type=number]::-webkit-inner-spin-button, 
input[type=number]::-webkit-outer-spin-button { 
    -webkit-appearance: none;
    -moz-appearance: none;
    appearance: none;
    margin: 0; 
} */
.popover {
  position: fixed !important;
  top: 0px !important;
  left: 340px !important;
}
.popover .arrow {
  display: none !important;
}
.btn-input {
  background-color: rgba(255, 255, 255, 0.2) !important;
  border: 1px solid rgba(0, 0, 0, 0.5) !important;
  color: #d0d0d0 !important;
}
.btn-input:focus {
  outline: 0px dotted;
  outline: 0px auto -webkit-focus-ring-color;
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
