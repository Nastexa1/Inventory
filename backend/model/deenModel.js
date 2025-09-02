const mongoose = require("mongoose");

const deenSchema = new mongoose.Schema({
  name: String,
  phone: String,
  products: [
    {
      name: String,
      quantity: Number,
    },
  ],
  dateBorrowed: Date,
  returnDate: Date,
  status: { type: String, default: "Borrowed" },
  notes: String,
});

module.exports = mongoose.model("Deen", deenSchema);
