
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
require("dotenv").config();

const Customer = require("./models/Customer");

const createAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    const name = "Admin";
    const email = "admin@example.com";
    const password = "Admin@123"; 

    const existingAdmin = await Customer.findOne({ role: "admin" });

    const hashedPassword = await bcrypt.hash(password, 10);
    if (existingAdmin) {
  existingAdmin.name = name;
  existingAdmin.email = email;
  existingAdmin.password = hashedPassword;

  await existingAdmin.save();

  console.log("Admin account updated successfully!");
  return;
}

    await Customer.create({
      name,
      email,
      password: hashedPassword,
      role: "admin"
    });

    console.log("Admin account created successfully!");
  } catch (error) {
    console.error("Admin creation failed:", error.message);
  } finally {
    await mongoose.disconnect();
  }
};

createAdmin();
