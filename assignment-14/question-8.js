"use strict";

Object.defineProperty(Array.prototype, "myMap", {
  configurable: true,
  writable: true,
  value: function (callback, thisArg) {
    if (this == null) {
      throw new TypeError("myMap called on null or undefined");
    }
    if (typeof callback !== "function") {
      throw new TypeError("myMap callback must be a function");
    }

    const array = Object(this);
    const length = array.length >>> 0;
    const result = new Array(length);

    for (let index = 0; index < length; index += 1) {
      if (index in array) {
        result[index] = callback.call(thisArg, array[index], index, array);
      }
    }

    return result;
  }
});

const doubledNumbers = [1, 2, 3].myMap((number) => number * 2);
console.log(doubledNumbers);
