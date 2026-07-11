require("dotenv").config();
const { connectDB, sequelize } = require("./db/database");
const bcrypt = require("bcrypt");

async function seed() {
    await connectDB();
    require("./model");
    await sequelize.sync();

    const { User } = require("./model");

    const salt = await bcrypt.genSalt(10);

    const users = [
        { username: "admin", email: "admin@campusconnect.com", password: "Admin@123", role: "admin" },
        { username: "faculty1", email: "faculty@campusconnect.com", password: "Faculty@123", role: "faculty" },
        { username: "student1", email: "student@campusconnect.com", password: "Student@123", role: "student" },
        { username: "guard1", email: "guard@campusconnect.com", password: "Guard@123", role: "guard" },
        { username: "canteen1", email: "canteen@campusconnect.com", password: "Canteen@123", role: "cafeteria_staff" },
    ];

    for (const u of users) {
        const hashed = await bcrypt.hash(u.password, salt);
        await User.create({ ...u, password: hashed });
    }

    console.log("✅ Seed complete!");
    console.log("   Admin:           admin@campusconnect.com / Admin@123");
    console.log("   Faculty:         faculty@campusconnect.com / Faculty@123");
    console.log("   Student:         student@campusconnect.com / Student@123");
    console.log("   Guard:           guard@campusconnect.com / Guard@123");
    console.log("   Cafeteria Staff: canteen@campusconnect.com / Canteen@123");
    process.exit(0);
}

seed().catch(err => { console.error(err); process.exit(1); });
