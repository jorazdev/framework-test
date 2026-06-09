<script setup lang="ts">
import { ref } from "vue";
import Child from "./components/Child.vue";

const count = ref<number>(0);
const countOther = ref<number>(0);

console.log("Parent", "render");

const onClick = () => {
  countOther.value++;
};
</script>

<template>
  <section class="flex flex-col items-center justify-center h-screen">
    <div
      class="w-2xl bg-gray-100 p-5 rounded-2xl flex flex-col items-center gap-2"
    >
      <h1 class="text-3xl font-bold mb-3">
        <span class="text-green-400">VueJS 3</span> RENDER
      </h1>
      <h1 class="text-amber-600 font-bold">Component Parent</h1>
      <h1
        class="bg-amber-500 w-20 h-20 rounded-full flex items-center justify-center font-bold text-2xl text-amber-700"
        :style="{
          border: `${count}px solid #fcd34d`,
        }"
      >
        {{ count }}
      </h1>
      <section
        class="flex flex-col items-center bg-green-200 p-10 rounded-2xl shadow my-5 gap-2"
      >
        <h1 class="text-green-400 font-bold">Component Child</h1>
        <h1
          class="bg-green-500 w-20 h-20 rounded-full flex items-center justify-center font-bold text-2xl text-green-700"
          :style="{
            border: `${countOther}px solid #86efac`,
          }"
        >
          {{ countOther }}
        </h1>

        <Child @onClick="onClick()" />
      </section>

      <button
        type="button"
        class="px-5 py-2 bg-amber-500 rounded-2xl text-white font-bold cursor-pointer hover:bg-amber-700"
        @click="count++"
      >
        Count from parent
      </button>
    </div>
  </section>
</template>
