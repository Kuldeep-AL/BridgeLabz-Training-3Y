"use strict";

const userWithArrowMethod = {
  name: "Kuldeep",
  showName: () => {
    console.log("Arrow function this.name:", this.name);
  }
};

userWithArrowMethod.showName();
console.log("The arrow function's this.name is undefined because an arrow function "
  + "inherits this from its surrounding scope instead of the user object.");

const userWithRegularMethod = {
  name: "Kuldeep",
  showName: function () {
    console.log("Regular function this.name:", this.name);
  }
};

userWithRegularMethod.showName();
