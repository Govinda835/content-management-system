const mongoose = require("mongoose")

const connectionString = "mongodb+srv://chaudharygovinda835_db_user:clG7jrme8lR3gUPE@cluster0.kcvwmxg.mongodb.net/"

async function connectToDatabase (){
    try {
       await mongoose.connect(`${connectionString}`)
        console.log(`Database connected successfully...`);
        
    } catch (error) {
        console.log(`Database Connection Fail!!!`)
        console.log(`Error = `,error);  
    }
}

module.exports = {
    connectToDatabase
}
