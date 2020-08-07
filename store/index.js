export const state = () => ({
    pj: '',
    inventario: {
    edit: false,
    mode: 'none'
    }
})

export const mutations = {
    loadPj (state, pj) {
        state.pj = pj
    },
    editMode (state, data) {
        state.inventario.mode = data
    }
}

export const getters = {
    getPj: (state) => state.pj
}