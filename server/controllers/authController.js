const User = require("../models/User");

const generateToken = require(
  "../utils/generateToken"
);



// REGISTER

const registerUser = async (
  req,
  res
) => {

  try {

    console.log(req.body);

    const {

      name,
      email,
      password,
      hostelName,
      roomNumber

    } = req.body;

    if(
      !name ||
      !email ||
      !password
    ){

      return res.status(400).json({
        message:"Please fill all fields"
      });
    }

    const userExists =
    await User.findOne({ email });

    if(userExists){

      return res.status(400).json({
        message:"User already exists"
      });
    }

    const user =
    await User.create({

      name,
      email,
      password,
      hostelName,
      roomNumber

    });

    res.status(201).json({

      _id:user._id,

      name:user.name,

      email:user.email,

      token:generateToken(user._id)

    });

  } catch (error) {

    console.log(error);

    res.status(500).json({

      message:error.message

    });
  }
};



// LOGIN

const loginUser = async (
  req,
  res
) => {

  try {

    const {
      email,
      password
    } = req.body;

    const user =
    await User.findOne({ email });

    if(
      user &&
      await user.matchPassword(password)
    ){

      res.json({

        _id:user._id,

        name:user.name,

        email:user.email,

        token:generateToken(user._id)

      });

    } else {

      res.status(401).json({

        message:"Invalid credentials"

      });
    }

  } catch (error) {

    console.log(error);

    res.status(500).json({

      message:error.message

    });
  }
};

module.exports = {

  registerUser,

  loginUser

};