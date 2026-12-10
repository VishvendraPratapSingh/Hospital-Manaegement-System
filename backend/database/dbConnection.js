import mongoose from "mongoose";

let cachedPromise = null;

export const dbConnection = async () => {
  if (mongoose.connection.readyState >= 1) {
    return;
  }
  if (!cachedPromise) {
    cachedPromise = mongoose
      .connect(process.env.MONGO_URI, {
        dbName: "HOSPITAL_MANAGEMENT_SYSTEM",
      })
      .then((conn) => {
        console.log("Connected to database!");
        return conn;
      })
      .catch((err) => {
        cachedPromise = null;
        console.log("Some error occured while connecting to database:", err);
        throw err;
      });
  }
  return cachedPromise;
};
