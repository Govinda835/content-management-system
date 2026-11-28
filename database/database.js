const mongoose = require("mongoose")

const connectionString = "mongodb+srv://chaudharygovinda835-cms:cms835@cluster0.bczggkt.mongodb.net/"

async function connectToDatabase (){
    try {
       await mongoose.connect(`${connectionString}`)
        console.log(`Database connected successfully...`);
        
    } catch (error) {
        console.log(`error = `,error);  
    }
}

module.exports = {
    connectToDatabase
}
