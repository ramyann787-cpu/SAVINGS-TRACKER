const Transaction = require("../models/Transaction");

// Get all
exports.getTransactions = async (req, res) => {
  try {
    const transactions = await Transaction.find();
    res.json(transactions);
  } catch (error) {
    res.status(500).json(error);
  }
};

// Add
exports.addTransaction = async (req, res) => {
  try {

    const { amount, category, status } = req.body;

    const newTransaction = new Transaction({
      amount,
      category,
      status
    });

    const saved = await newTransaction.save();

    res.json(saved);

  } catch (error) {
    res.status(400).json(error);
  }
};

// Delete
exports.deleteTransaction = async (req, res) => {
  try {

    await Transaction.findByIdAndDelete(req.params.id);

    res.json({ message: "Deleted successfully" });

  } catch (error) {
    res.status(500).json(error);
  }
};