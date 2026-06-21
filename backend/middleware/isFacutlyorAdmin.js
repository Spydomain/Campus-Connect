const isFacultyorAdmin = (req, res, next) => {
    if(req.user && (req.user.role === "faculty" || req.user.role === "admin")){
        return next();
    }

    return res.status(403).json({success: false, 
        message: "Only access to faculty or Admin"
    });
}

module.exports= isFacultyorAdmin; 

