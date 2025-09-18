const  productType = {
    version: 'digital',
    tax: 'x1',
}

const apiUrl ={
 url: 'www.google.com'
}
async function breakPoint() {
    console.log('\n');
    
}

async function fullName(codeId,productName) {
  console.log("Products:" + codeId + '----' + productName);
  await breakPoint();
}
async function labelProduct(productName) {
  console.log("Products:" + productName);
   
}
module.export = {
    fullName,
    labelProduct,
    productType,
}