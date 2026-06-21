// Seed script to create initial admin user
require("dotenv").config();
const { connectDB, sequelize } = require("./db/database");
const bcrypt = require("bcrypt");

async function seed() {
    await connectDB();
    await sequelize.sync();

    const { User } = require("./model");

    // Check if admin already exists
    const existing = await User.findOne({ where: { email: "admin@campusconnect.com" } });
    if (existing) {
        console.log("Admin user already exists, skipping...");
        process.exit(0);
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash("Admin@123", salt);

    const admin = await User.create({
        username: "admin",
        email: "admin@campusconnect.com",
        password: hashedPassword,
        role: "admin"
    });

    // Also create a sample faculty and student
    const facultyPass = await bcrypt.hash("Faculty@123", salt);
    const faculty = await User.create({
        username: "faculty1",
        email: "faculty@campusconnect.com",
        password: facultyPass,
        role: "faculty"
    });

    const studentPass = await bcrypt.hash("Student@123", salt);
    const student = await User.create({
        username: "student1",
        email: "student@campusconnect.com",
        password: studentPass,
        role: "student"
    });

    console.log("✅ Seed complete!");
    console.log("   Admin:   admin@campusconnect.com / Admin@123");
    console.log("   Faculty: faculty@campusconnect.com / Faculty@123");
    console.log("   Student: student@campusconnect.com / Student@123");
    process.exit(0);
}

seed().catch(err => { console.error(err); process.exit(1); });
