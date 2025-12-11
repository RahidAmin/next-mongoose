import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI || "mongodb-uri";

if (!MONGODB_URI) {
    throw new Error('Please define the MONGODB_URI environment variable');
}

async function connect() {
    if (mongoose.connection.readyState === 1) {
        return mongoose.connection.asPromise();
    }
    return mongoose.connect(MONGODB_URI);
}

export default connect; 