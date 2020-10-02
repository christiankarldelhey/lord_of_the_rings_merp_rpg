export const state = () => ({
    pj: '',
    valor: 'Dj'
})

export const mutations = {
    loadPj (state, pj) {
        state.pj = pj
    }
}


export const getters = {
    getPj: (state) => state.pj
}