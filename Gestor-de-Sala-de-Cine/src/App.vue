<script setup lang="ts">
import SalaCine from './components/SalaCine.vue';
</script>

<template>
  <div id="app">
    <SalaCine :filas="8" :columnas="10" :precioPorButaca="8" />
  </div>
</template>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  min-height: 100vh;
}

#app {
  padding: 20px;
  min-height: 100vh;
}
</style>
