<template>
  <div class="app">
    <h1>待办事项</h1>
    <todoForm/>
  </div>
</template>

<script setup>
import todoForm from './components/TodoForm.vue'
</script>

<style>
.app {
  max-width: 500px;
  margin: 0 auto;
  padding: 20px;
  font-family: Arial, sans-serif;
}
h1 {
  text-align: center;
  color: #42b983;
}
</style>