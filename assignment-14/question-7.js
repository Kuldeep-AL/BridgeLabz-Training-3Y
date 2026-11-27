"use strict";

function makeMultiplier(multiplier) {
  return function (number) {
    return number * multiplier;
  };
}

const triple = makeMultiplier(3);
console.log(triple(5));
console.log(
  "Closure: the returned function retains access to multiplier from "
  + "makeMultiplier even after makeMultiplier has returned."
);
