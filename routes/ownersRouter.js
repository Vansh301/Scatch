const express = require("express");
const router = express.Router();
const ownerModel = require("../models/owner-model");

if(process.env.NODE_ENV !== "development") {
    router.post("/create", async (req, res) => {
    let { fullname, email, password, gstin } = req.body;
    let owners = await ownerModel.find();
    if (owners.length > 0){

        return res
            .status(503)
            .send("You don't have prmission to create a new owner");
    }
    await ownerModel.create({
        fullname,
        email,
        password 
    })
    res.send("we can create a new owner.");
});
}


// router.get("/admin", (req, res) => {
//     res.render("createproducts");
// });

router.get("/admin",function (req, res)  {
   let success = req.flash("success");
    res.render("createproducts", { success });
});






module.exports = router; 
