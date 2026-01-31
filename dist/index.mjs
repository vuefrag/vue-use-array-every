import { computed, toValue } from 'vue';

// @__NO_SIDE_EFFECTS__
function useArrayEvery(list, fn) {
  return computed(() => toValue(list).every((element, index, array) => fn(toValue(element), index, array)));
}

export { useArrayEvery };
