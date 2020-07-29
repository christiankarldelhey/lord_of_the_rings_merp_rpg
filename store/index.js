export const state = () => ({
    pj: '',
    inventario: {
    mode: 'none',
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