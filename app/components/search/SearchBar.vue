<script setup>
const props = defineProps({
  modelValue: { type: String, default: '' }
})

const emit = defineEmits(['update:modelValue', 'search'])

function updateValue(event) {
  emit('update:modelValue', event.target.value)
}
</script>

<template>
  <form class="search-bar" @submit.prevent="emit('search')">
    <input
      :value="props.modelValue"
      type="search"
      placeholder="Buscar un manga..."
      @input="updateValue"
    >
    <button type="submit">Buscar</button>
  </form>
</template>
