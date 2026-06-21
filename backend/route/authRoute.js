
const router = require("express").Router();
const {createuser, getAlluser, findUserbyId, updateUser, deleteUser} = require("../controller/authController");
const authGuard = require("../middleware/authGuard");
const isAdmin = require("../middleware/isAdmin");

// Only admin can register new users (BUG-01 fix: added authGuard + isAdmin)
router.post("/register", authGuard, isAdmin, createuser);
router.get("/getuser",authGuard,isAdmin,getAlluser);
router.put("/update/:id", authGuard,isAdmin,updateUser);
router.delete("/deleteUser/:id", authGuard,isAdmin,deleteUser);
router.get("/searchuser/:id", authGuard,isAdmin,findUserbyId);

module.exports= router; 
