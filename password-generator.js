var generator = require("generate-password");

var motsDePasse = generator.generateMultiple(3, {
  length: 10,
  uppercase: false
});

console.log(motsDePasse);
