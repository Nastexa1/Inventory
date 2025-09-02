const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bcrypt = require("bcryptjs");


const app = express();
app.use(cors());
app.use(express.json());

// Connect to MongoDB
mongoose
  .connect("mongodb://localhost:27017/inventory")
  .then(() => {
    console.log("✅ MongoDB Connected");
  })
  .catch((error) => {
    console.error("❌ MongoDB connection error:", error);
  });

// Product Model
const productModel = require("./model/productModel");

// POST endpoint to create product
app.post("/createproduct", async (req, res) => {
  try {
    const newProduct = new productModel(req.body);
    const savedProduct = await newProduct.save();
    res.status(201).send("✅ Product has been saved successfully!");
  } catch (error) {
    console.error("❌ Error saving product:", error);
    res.status(500).send("❌ Failed to save product");
  }
});
//get product
app.get("/getproduct",async (req,res)=>{
    const getdata=await productModel.find()
    res.send(getdata)
})
app.delete("/deleteproduct/:id", async (req, res) => {
  try {
    const deleted = await productModel.findByIdAndDelete(req.params.id);
    if (deleted) {
      res.status(200).send("✅ Product deleted successfully");
    } else {
      res.status(404).send("❌ Product not found");
    }
  } catch (err) {
    res.status(500).send("❌ Server error deleting product");
  }
});
app.put("/updateproduct/:id", async (req, res) => {
  try {
    const updated = await productModel.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (updated) {
      res.status(200).send("✅ Product updated successfully");
    } else {
      res.status(404).send("❌ Product not found");
    }
  } catch (err) {
    res.status(500).send("❌ Server error updating product");
  }
});

const salesModel = require("./model/salesModel");
const deenModel = require("./model/deenModel");
const users = require("./model/users");


//
app.post("/createsale", async (req, res) => {
  try {
    const { productId, quantitySold } = req.body;

    // hel product
    const product = await productModel.findById(productId);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    // hubi in stock-ku filan yahay
    if (product.stock < quantitySold) {
      return res.status(400).json({ message: "Stock kuma filna" });
    }

    // ka jar stock
    product.stock -= quantitySold;
    await product.save();

    // xisaabi total
    const totalPrice = product.price * quantitySold;

    // keydi sale
    const sale = new salesModel({
      productId,
      quantitySold,
      totalPrice,
      dateSold: new Date(),
    });

    await sale.save();

    res.json({ message: "✅ Wax iib ah oo guuleystay & stock la jaray!" });
  } catch (err) {
    console.error("❌ Error creating sale:", err);
    res.status(500).json({ message: "Server error" });
  }
});
app.get("/getsales", async (req, res) => {
  try {
    const sales = await salesModel.find().populate("productId");
    res.status(200).json(sales);
  } catch (error) {
    console.error("❌ Error fetching sales:", error);
    res.status(500).send("Failed to fetch sales");
  }
});
app.delete("/deletesale/:id", async (req, res) => {
  try {
    const deleted = await salesModel.findByIdAndDelete(req.params.id);
    if (deleted) {
      res.status(200).send("✅ sales deleted successfully");
    } else {
      res.status(404).send("❌ sales not found");
    }
  } catch (err) {
    res.status(500).send("❌ Server error deleting product");
  }
});




// GET recent 5 sales with populated product info
app.get("/recentsales", async (req, res) => {
  try {
    const sales = await salesModel.find()
      .populate("productId")
      .sort({ dateSold: -1 })
      .limit(5);

    res.json(sales);
  } catch (err) {
    console.error("❌ Error fetching recent sales:", err);
    res.status(500).send("Server Error");
  }
});

// Monthly report (current month sales)
app.get("/monthlyreport", async (req, res) => {
  try {
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0);

    const sales = await salesModel.find({
      dateSold: { $gte: startOfMonth, $lte: endOfMonth },
    });

    const totalRevenue = sales.reduce((sum, sale) => sum + sale.totalPrice, 0);

    res.json({
      month: now.toLocaleString('default', { month: 'long' }),
      totalSales: sales.length,
      totalRevenue: totalRevenue.toFixed(2),
    });
  } catch (err) {
    console.error("❌ Error getting monthly report:", err);
    res.status(500).json({ message: "Server error" });
  }
});
// Monthly report chart - grouped by month
app.get("/monthlyreportchart", async (req, res) => {
  try {
    const year = parseInt(req.query.year) || new Date().getFullYear();

    const result = await salesModel.aggregate([
      {
        $match: {
          dateSold: {
            $gte: new Date(`${year}-01-01`),
            $lte: new Date(`${year}-12-31`)
          }
        }
      },
      {
        $group: {
          _id: { $month: "$dateSold" },
          totalSales: { $sum: "$quantitySold" },
          totalRevenue: { $sum: "$totalPrice" }
        }
      },
      {
        $sort: { _id: 1 }
      }
    ]);

    const fullYearData = Array.from({ length: 12 }, (_, i) => {
      const monthData = result.find(r => r._id === i + 1);
      return {
        month: new Date(0, i).toLocaleString("default", { month: "long" }),
        totalSales: monthData ? monthData.totalSales : 0,
        totalRevenue: monthData ? monthData.totalRevenue : 0
      };
    });

    res.json(fullYearData);
  } catch (err) {
    console.error("❌ Error generating monthly report chart", err);
    res.status(500).send("Server Error");
  }
});

//deen
app.post("/deencreate",async (req,res)=>{
  try{
    const Newdata=deenModel(req.body)
    const savedata=await Newdata.save()
    res.send("deen created successfull")
  }catch (error) {
    console.error("❌ Error saving deen:", error);
    res.status(500).send("❌ Failed to save deen");
  }
})
app.get("/deen", async (req, res) => {
  try {
    const allDeen = await deenModel.find();
    res.json(allDeen);
  } catch (error) {
    console.error("❌ Error fetching deen:", error);
    res.status(500).send("❌ Failed to fetch deen");
  }
});

app.get("/deen/:id", async (req, res) => {
  try {
    const singleDeen = await deenModel.findById(req.params.id);
    if (!singleDeen) return res.status(404).send("❌ Deen not found");
    res.json(singleDeen);
  } catch (error) {
    console.error("❌ Error fetching single deen:", error);
    res.status(500).send("❌ Failed to fetch deen");
  }
});
app.put("/deen/:id", async (req, res) => {
  try {
    const updatedDeen = await deenModel.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!updatedDeen) return res.status(404).send("❌ Deen not found");
    res.send("✅ Deen updated successfully");
  } catch (error) {
    console.error("❌ Error updating deen:", error);
    res.status(500).send("❌ Failed to update deen");
  }
});
app.delete("/deen/:id", async (req, res) => {
  try {
    const deletedDeen = await deenModel.findByIdAndDelete(req.params.id);
    if (!deletedDeen) return res.status(404).send("❌ Deen not found");
    res.send("🗑️ Deen deleted successfully");
  } catch (error) {
    console.error("❌ Error deleting deen:", error);
    res.status(500).send("❌ Failed to delete deen");
  }
});

app.post("/register", async (req, res) => {
  const { email, password, role } = req.body;

  const existingUser = await users.findOne({ email });
  if (existingUser) {
    return res.status(400).json({ message: "Email already exists" });
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const newUser = new users({
    email,
    password: hashedPassword,
    role: role || "Admin"
  });

  await newUser.save();

  res.status(201).json({ message: "User registered successfully" });
});



app.post("/login", async (req, res) => {
  const { email, password } = req.body;

  const user = await users.findOne({ email });

  if (!user) return res.status(404).json({ message: "Email not found" });

  const isMatch = await bcrypt.compare(String(password), user.password);
  if (!isMatch) return res.status(401).json({ message: "Incorrect password" });

  res.json({
    message: "Login successful",
    user: {
      _id: user._id,
      email: user.email,
      role: user.role
    }
  });
});




// Start the server
app.listen(3000, () => {
  console.log("✅ Server running on http://localhost:3000");
});
