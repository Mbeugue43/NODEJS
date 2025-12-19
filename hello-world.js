console.log("HELLO WORLD");
const http = require("http");

http.createServer(function (request, response) {
   // Envoi de l'en-tête HTTP
   // Statut HTTP : 200 : OK
   // Type de contenu : text/plain
   response.writeHead(200, {'Content-Type' : 'text/plain'}) ;
   
   // Envoi du corps de la réponse sous la forme  ;
   response.end('<h1>Hello Node !!!!</h1>') ;
}).listen(3000) ;

// La console imprimera le message
console.log('Server running at http://127.0.0.1:3000/') ;
var fs = require("fs");

// Création du fichier welcome.txt avec le contenu "Hello Node"
fs.writeFileSync("welcome.txt", "Hello Node");

console.log("Le fichier welcome.txt a été créé avec succès");