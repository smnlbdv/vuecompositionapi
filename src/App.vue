<script setup>
  let title = 'My site!'
  const person = {
    name: 'Semen',
    age: 22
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
  </div>

</template>

<style scoped>

</style>
