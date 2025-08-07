import mongoose from "mongoose";

export async function connect() {
    try {
        mongoose.connect(process.env.MONGO_URL!)

        const connection = mongoose.connection;
        
        connection.on('connected', ()=>{
            console.log('Mongo DB connected');
        })

        connection.on('error', (err)=>{
            console.log('Mongo DB connection error, please make sure db is up and running' + err);
            process.exit();
        })

        
    } catch (error) {
        console.log('Something went wrong in connecting db');
        console.log(error);
    }
}