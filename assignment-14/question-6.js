"use strict";

function Person(name) {
  this.name = name;
}

Person.prototype.introduce = function () {
  console.log(`Person: ${this.name}`);
};

function Faculty(name, subject) {
  Person.call(this, name);
  this.subject = subject;
}

Faculty.prototype = Object.create(Person.prototype);
Faculty.prototype.constructor = Faculty;

Faculty.prototype.teach = function () {
  console.log(`Faculty teaches: ${this.subject}`);
};

function Professor(name, subject, title) {
  Faculty.call(this, name, subject);
  this.title = title;
}

Professor.prototype = Object.create(Faculty.prototype);
Professor.prototype.constructor = Professor;

Professor.prototype.research = function () {
  console.log(`Professor ${this.title} conducts research.`);
};

const professor = new Professor("Dr. Rao", "Computer Science", "Senior");
professor.introduce();
professor.teach();
professor.research();
console.log(
  "Professor inherits from Faculty and Person:",
  Faculty.prototype.isPrototypeOf(professor),
  Person.prototype.isPrototypeOf(professor)
);
