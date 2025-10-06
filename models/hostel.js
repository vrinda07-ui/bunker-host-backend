


import mongoose from "mongoose";

const hostelSchema = new mongoose.Schema({
  owner: {
    fullName: String,
    phone: String,
    email: String,
    address: String,
    password: String
  },
  hostel: {
    name: String,
    address: String,
    city: String,
    country: String,
    totalBeds: Number,
    pricePerNight: Number,
    description: String,
    amenities: [String],
    location: {
      lat: Number,
      lng: Number
    }
  },
  photos: [String]
}, { timestamps: true });

// Export as default
export default mongoose.model("Hostel", hostelSchema);

