<script setup>
import { computed, ref } from 'vue';

  let title = ref('My site!')
  const person = {
    name: 'Semen',
    age: 22
  }

  // say hello
  const sayHello = function() {
    title.value = 'Helllllooooooooo!'
  }

</script>

<template>

  <div class="w-1/2 mx-auto p-4 flex flex-col">
    <div>
      {{ title }}
    </div>
    <div>
      {{ person.name }}
    </div>
    <div>
      {{ person.age }}
    </div>
    <div>
      <button type="button" @click="sayHello">Поздороваться</button>
    </div>
  </div>

</template>

<style scoped>

</style>
