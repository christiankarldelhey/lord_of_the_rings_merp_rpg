export default function ({
  isHMR,
  app,
  store,
  route,
  params,
  error,
  redirect
}) {

  // Set pj (default)
  // store.commit('loadPj', pj)
  // app.init.pj = store.state.pj;

  //Get pj cookie
  const pjCookie = app.$cookies.get("pj");
  // console.log('pjCookie', pjCookie)
  const aventuraCookie = app.$cookies.get("aventura");
  // console.log('aventuraCookie', aventuraCookie)
  // Get pj from cookie, or set default
  // const pj = pjCookie;


  //  Set Cookie to remember pj
  // app.$cookies.set("pj", 'Dj', {
  //   path: "/"
  // });

  //subo las cookies a vuex
  store.commit('loadPj', pjCookie),
    store.commit('loadAventura', aventuraCookie)

}
