<template>
  <div>
    <button
      @click="emit('onClick')"
      class="px-5 py-2 bg-green-400 rounded-2xl text-white font-bold cursor-pointer hover:bg-green-600"
    >
      Count from child
    </button>
  </div>
</template>
<script setup lang="ts">
const emit = defineEmits(["onClick"]);

console.log("Child", "render");
</script>
<style lang=""></style>
