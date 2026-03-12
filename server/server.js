import express from "express";
import mongoose from "mongoose";
import cors from "cors";

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect("mongodb://127.0.0.1:27017/savingsDB")
.then(() => console.log("MongoDB Connected"))
.catch((err) => console.log(err));

// Schema
const savingSchema = new mongoose.Schema({
  title: String,
  amount: Number,
  date: String
});

const Saving = mongoose.model("Saving", savingSchema);


// ================= GET SAVINGS =================
app.get("/api/savings", async (req, res) => {
  try {
    const savings = await Saving.find();
    res.json(savings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});


// ================= ADD SAVING =================
app.post("/api/savings", async (req, res) => {
  try {
    const saving = new Saving(req.body);
    const saved = await saving.save();
    res.json(saved);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});


// ================= DELETE SAVING =================
app.delete("/api/savings/:id", async (req, res) => {
  try {
    await Saving.findByIdAndDelete(req.params.id);
    res.json({ message: "Saving deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});


// ================= SERVER =================
const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});