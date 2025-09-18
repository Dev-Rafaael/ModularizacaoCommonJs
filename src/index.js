// const p = require("./services/product.js")
const {fullName,labelProduct}= require("./services/product.js") // Destructuring
const config = require("./services/login.js")
const dataBase = require("./services/database.js")

async function main() {
console.log('Ola meu nome é System');

fullName('404','Mouse')
//  p.fullName('408','Teclado')

labelProduct('MousePad')

 console.log(config.client);
 dataBase.connectToDatabase('Mongoo')
}

main()