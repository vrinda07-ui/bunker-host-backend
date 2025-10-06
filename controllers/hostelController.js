import Hostel from "../models/hostelModel.js"; // Now default export works

export const fetchHostels = async (req, res) => {
  try {
    const hostels = await Hostel.find();
    res.json(hostels);
  } catch (err) {
    res.status(500).json({ message: "Error fetching hostels", error: err.message });
  }
};

export const addHostel = async (req, res) => {
  try {
    const { name, location, price, rating, amenities, availableBeds } = req.body;

    const newHostel = new Hostel({
      name,
      location,
      price,
      rating,
      amenities,
      availableBeds,
    });

    await newHostel.save();
    res.status(201).json({ message: "Hostel added successfully", hostel: newHostel });
  } catch (err) {
    res.status(500).json({ message: "Error adding hostel", error: err.message });
  }
};
