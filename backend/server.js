const express = require("express"); 
const { connectDB, sequelize } = require("./db/database");
const cors= require("cors");
const path = require("path");
require("dotenv").config();


const app = express();
app.use(express.json());
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

app.use(cors({
    credentials: true,
    origin: 'http://localhost:5173'
}));

const PORT = process.env.PORT || 5000; 

app.get('/', (req, res) => {
res.send("Welcome to CampusConnect");
});

app.use('/api/auth', require("./route/authRoute")); 
app.use('/api/user', require("./route/loginRoute")); 
app.use('/api/user', require("./route/userRoute"));
app.use('/api/course', require("./route/courseRoute"));
app.use('/api/enrollment', require("./route/enrollmentRoute"));
app.use('/api/announcement', require("./route/announcementRoute"));
app.use('/api/event/', require("./route/eventRoute"));
app.use('/api/activity-log', require("./route/activitylogRoute"));
app.use('/api/notes', require("./route/notesRoute"));
app.use('/api/demo', require("./route/demoRoute"));
app.use('/api/parking', require("./route/parkingRoute"));
app.use('/api/cafeteria', require("./route/cafeteriaRoute"));


const startServer = async () => {
    await connectDB();
    await sequelize.sync()
    app.listen(PORT, () =>{
        console.log(`Server is running on port ${PORT}`);
    });
    
};
module.exports = app; // Export the app for testing

if (require.main === module) {
    startServer();
}
