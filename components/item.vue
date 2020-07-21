<template>
    <div
    :id="idItem"
    class="item-wrapper"
    name="item-wrapper"
    draggable="true"
    v-on:dragstart="drag($event)"
    v-on:dragend="noAllowDrop($event)"
    >
        <img 
        :id="idItem"
        :src="`${itemInfo.url}`"  
        alt="prueba"
        class="item-img mx-auto d-block"
        name="imagen"
        > 
    </div>
</template>

<script>

export default {
    props: [ 'idItem', 'itemInfo' ],
    methods: {
    drag(e) {
    e.dataTransfer.setData('transfer', e.target.id)
    },
    noAllowDrop(e) {
    e.stopPropagation()
    }
 },
    }
</script>

<style lang="css" scoped>

</style>