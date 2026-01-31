'use strict';

const vue = require('vue');

// @__NO_SIDE_EFFECTS__
function useArrayEvery(list, fn) {
  return vue.computed(() => vue.toValue(list).every((element, index, array) => fn(vue.toValue(element), index, array)));
}

exports.useArrayEvery = useArrayEvery;
