import mongoose from "mongoose";


export const connectMongo = async (uri = process.env.MONGO_URI) => {
    if(!uri) throw new Error("Missing MONGO_URI or MongoDB connection string.");

  mongoose.connection.on("connected", () => {
        console.log("Connected to MongoDB");
    });
    
    //Attach event listener ONCE any error occurs
    mongoose.connection.on("error", (err) => {
        console.error("MongoDB connection error:", err);
    });

    //disconnect
    mongoose.connection.on("disconnected", () => {
        console.warn("Disconnected from MongoDB");
    });

    try {
        await mongoose.connect(uri);   
    } catch (err) {
        console.log("Initial MongoDB connection failed.", err);
        
        throw err;
    }
}

export default connectMongo