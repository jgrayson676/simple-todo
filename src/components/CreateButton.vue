<script setup lang="ts">
import { ref } from 'vue'
import { port } from '../../config'

let state = ref({
  editing: false,
  name: '',
  description: '',
  error: ''
})
function toggle() { state.value.editing = !state.value.editing }
function submit() {
  if (state.value.name.length > 0) {
    // TODO: post data to API
    if (true /* successful post */) {
      // reset to default values
      state.value.name = ''
      state.value.description = ''
      state.value.error = ''
      // maybe display some indication of success and/or update page with new data
    } else {
      state.value.error = 'something went wrong'
    }
  }
}
</script>

<template>
  <div v-if="state.editing">
    <input type="text" v-model="state.name" placeholder="Name" required>
    <input type="text" v-model="state.description" placeholder="Description">
    <button @click="submit()">Submit</button>
    <button @click="toggle()">Cancel</button>
  </div>
  <div v-else>
    <button @click="toggle()">Create</button>
  </div>
</template>