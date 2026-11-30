// import mongoose from "mongoose";
// // import { retryConnect } from '../../Utils/Retry/mongodb.retry.js';

// // mongoose.set('bufferCommands', false);

// export const connectMongo = async () => {

//   const MONGO_URI = 'mongodb+srv://jugal786:jugal786@cluster0.sgg8t.mongodb.net/ones?retryWrites=true&w=majority';

//   try {

//     // await retryConnect(() =>
//       mongoose.connect(MONGO_URI, {
//         maxPoolSize: 50,
//         minPoolSize: 5,
//         connectTimeoutMS: 10000,
//         socketTimeoutMS: 30000,
//         serverSelectionTimeoutMS: 5000,
//         timeout: 10000
//       })
//     // );

//     console.log("✅ MongoDB Connected");

//   } catch (err) {

//     console.error("💥 DB connection failed:", err);

//     process.exit(1);

//   }
// };


// import mongoose from "mongoose";

// export const connectMongo = async () => {

//   const uri ='mongodb+srv://jugal786:jugal786@cluster0.sgg8t.mongodb.net/ones?retryWrites=true&w=majority';

//   if (!uri) {
//     throw new Error("MONGO_URI missing");
//   }

//   await mongoose.connect(uri, {
//     maxPoolSize: 50,
//     minPoolSize: 5,
//     connectTimeoutMS: 10000,
//     socketTimeoutMS: 30000,
//     serverSelectionTimeoutMS: 5000
//   });

//   console.log("✅ Mongo Connected");
// };


let ui='mongodb+srv://jugal786:jugal786@cluster0.sgg8t.mongodb.net/ones?retryWrites=true&w=majority';


import mongoose from "mongoose";
import  { retryConnect } from '../../Utils/Retry/connect.mongodb.js'
export const connectMongo = async () => {

  const uri =ui


  try {

     await retryConnect(() =>
mongoose.connect(uri, {
      maxPoolSize: 50,
      minPoolSize: 5,
      connectTimeoutMS: 10000,
      socketTimeoutMS: 30000,
      serverSelectionTimeoutMS: 5000
    })

        );
    console.log("✅ Mongo Connected");

  } catch (err) {

    console.error("Mongo connection failed:", err);

    process.exit(1);

  }

};



mongoose.connection.on("connected", () => {
  console.log("Mongo connected");
});

mongoose.connection.on("disconnected", () => {
  console.log("Mongo disconnected");
});

mongoose.connection.on("error", (err) => {
  console.log("Mongo error", err);
});