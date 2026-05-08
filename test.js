

const bcrypt = require('bcrypt');
const password = "Kamal@Gad";

async function passwordF (){
const hashedPassword = await bcrypt.hash(password, 10);
console.log(hashedPassword);
}


passwordF();