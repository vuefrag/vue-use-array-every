<p align="center">
  <img src="https://raw.githubusercontent.com/vuefrag/vue-use-array-every/main/banner.svg" alt="vue-use-array-every" width="100%" />
</p>

<h1 align="center">vue-use-array-every</h1>

<p align="center">A Vue 3 composition API utility providing a reactive wrapper around Array.every(), returning a computed ref that updates when the array or predicate dependencies change.</p>

<p align="center">
  <a href="https://www.npmjs.com/package/vue-use-array-every"><img src="https://img.shields.io/npm/v/vue-use-array-every.svg" alt="npm version" /></a>
  <a href="https://www.npmjs.com/package/vue-use-array-every"><img src="https://img.shields.io/npm/dm/vue-use-array-every.svg" alt="npm downloads" /></a>
</p>

## Installation

```bash
npm install vue-use-array-every
```

## Usage

```ts
import { useArrayEvery } from 'vue-use-array-every'
import { ref } from 'vue'

const list = ref([1, 2, 3, 4])
const allPositive = useArrayEvery(list, (val) => val > 0)

console.log(allPositive.value) // true

list.value.push(-1)
console.log(allPositive.value) // false
```

## License

MIT

Extracted from [VueUse](https://vueuse.org/) for standalone use.
