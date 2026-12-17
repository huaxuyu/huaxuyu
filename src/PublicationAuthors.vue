<script setup>
import { computed, ref } from "vue";
import { piName } from "./publications.js";

const props = defineProps({ paper: { type: Object, required: true } });
const expanded = ref(false);

const authors = computed(() =>
  props.paper.authors.map((name, index) => ({
    name,
    index,
    coFirst: props.paper.coFirst?.includes(name),
    corresponding: props.paper.corresponding?.includes(name),
  }))
);

const abbreviated = computed(() => {
  const list = authors.value;
  if (list.length <= 10) return list;
  return list.filter(({ index, name, coFirst, corresponding }) =>
    index < 3 || index >= list.length - 2 || name === piName || coFirst || corresponding
  );
});

const visible = computed(() => expanded.value ? authors.value : abbreviated.value);
const hiddenCount = computed(() => authors.value.length - abbreviated.value.length);
</script>

<template>
  <p class="authors">
    <template v-for="(author, i) in visible" :key="author.index">
      <span v-if="i">{{ visible[i - 1].index + 1 === author.index ? ", " : ", …, " }}</span>
      <strong v-if="author.name === piName">{{ author.name }}</strong>
      <span v-else>{{ author.name }}</span>
      <sup v-if="author.coFirst" title="Co-first author">†</sup>
      <sup v-if="author.corresponding" title="Corresponding author">*</sup>
    </template>
    <button
      v-if="hiddenCount"
      type="button"
      :aria-expanded="expanded"
      @click="expanded = !expanded"
    >
      {{ expanded ? "Show fewer" : `+ ${hiddenCount} more` }}
    </button>
  </p>
</template>

<style scoped>
.authors {
  font-size: 0.84rem;
  line-height: 1.44;
  text-wrap: pretty;
}

strong {
  color: var(--ink);
  white-space: nowrap;
  font-weight: 800;
}

sup {
  color: var(--blue-strong);
  font-size: 0.8em;
  font-weight: 750;
  line-height: 0;
}

button {
  margin-left: 6px;
  color: var(--blue-strong);
  font-size: 0.9em;
  font-weight: 730;
  white-space: nowrap;
  background: var(--blue-wash);
  border-radius: 5px;
  padding: 1px 7px;
}

button:hover {
  background: #e1ebf4;
}
</style>
