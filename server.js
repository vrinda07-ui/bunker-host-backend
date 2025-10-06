import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';

// For ES modules, import routes like this:
import hostelRoutes from './routes/hosteldets.js'; // note the .js extension

dotenv.config();

const app = express();
const port = 5000;

app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("uploads"));

// MongoDB connection
mongoose.connect("mongodb://127.0.0.1:27017/bunkers")
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));

// Routes
app.use("/hostel", hostelRoutes);

app.listen(port, () => console.log(`Backend running at http://localhost:${port}`));
