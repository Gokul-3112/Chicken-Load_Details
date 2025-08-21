const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const path = require("path");

const app = express();

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, "public"))); // Serve frontend files

// Connect MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/truckdb", {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
  .then(() => console.log("✅ MongoDB Connected"))
  .catch(err => console.error("❌ MongoDB Connection Error:", err));

// Schema
const truckSchema = new mongoose.Schema({
  date: String,
  driverName: String,
  coDriver: String,
  loadmanCount: Number,
  boxCount: Number,
  formName: String,
  formPlace: String,
  partyName: String,
  partyPlace: String,
  totalWeight: Number,  // Float
  empty: Number,        // Float
  netWeight: Number,    // Float
  createdAt: { type: Date, default: Date.now }
});

const Truck = mongoose.model("Truck", truckSchema);

// POST /submit
app.post('/submit', async (req, res) => {
  try {
    console.log("Incoming data:", req.body);

    const {
      date,
      driverName,
      coDriver,
      loadmanCount,
      boxCount,
      formName,
      formPlace,
      partyName,
      partyPlace,
      totalWeight,
      empty,
      netWeight
    } = req.body;

    const newDoc = new Truck({
      date,
      driverName,
      coDriver,
      loadmanCount: Number(loadmanCount),
      boxCount: Number(boxCount),
      formName,
      formPlace,
      partyName,
      partyPlace,
      totalWeight: parseFloat(totalWeight),
      empty: parseFloat(empty),
      netWeight: parseFloat(netWeight)
    });

    const savedDoc = await newDoc.save();
    console.log("Saved document:", savedDoc);

    res.status(200).json({ message: "✅ Data saved successfully!" });
  } catch (error) {
    console.error("❌ Error saving data:", error);
    res.status(500).json({ error: "❌ Error saving data", details: error.message });
  }
});

// Start server
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
