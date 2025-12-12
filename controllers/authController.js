const userModel = require("../models/users-model");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { generateToken } = require("../utils/generateToken");


module.exports.registerUser = async function (req, res) {
  try {
    let { email, password, fullname } = req.body;

    let user = await userModel.findOne({ email });
    if (user) {
      return res.render("index", { error: "User already exists" });
    }

    bcrypt.genSalt(10, (err, salt) => {
      bcrypt.hash(password, salt, async (err, hash) => {
        if (err) return res.render("index", { error: err.message });

        let newUser = await userModel.create({
          email,
          password: hash,
          fullname
        });

        let token = generateToken(newUser);
        res.cookie("token", token);

        res.redirect("/shop");
      });
    });

  } catch (error) {
    res.render("index", { error: error.message });
  }
};


module.exports.loginUser = async function (req, res)  {
  let {email,password} = req.body;

 let user = await userModel.findOne({email:email});
 
 if(!user) return res.render("index", { error: "Email or Password is incorrect" });

  bcrypt.compare(password, user.password, function(err, result) {
    if(result){
      let token = generateToken(user);
      res.cookie("token", token);
      res.redirect("/shop");
    }
    else return res.render("index", { error: "Email or Password is incorrect" });
  })
}; 


module.exports.logout = function(req, res) {
  res.cookie("token", "");
  res.redirect("/");
};
