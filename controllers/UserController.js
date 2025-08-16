const UserModels = require("../models/UserModels");
const bcrypt =require("bcryptjs")

const RegisterNewUser = async (req, res) => {
  const { password, firstNmae, lastName, email,phone } =
    req.body;
  try {
    //// to check if task exist in our db under task collection
    if (!password|| !firstNmae|| !lastName|| !email || !phone) {
      return res.status(511).json({
        message: "Minimium length of decription should be above 5 letter words",
      });
    }

   
    const userExist = await UserModels.findOne({
      email,
      
    });
    if (userExist) {
      return res.status(405).json({
        message: "Task already Assigned to this user",
      });
    }

    ///// to create a new task
    const createNewUser = new UserModels({
        password,
        firstNmae,
        lastName,
        email,
        phone

  
    });

    /// we are saving the everything thing is the req.body to the db
    const taskResult = await createNewUser.save();

    /////where am returning the data if successful
    // res.status(200).json(taskResult);
    //  or this
    //where am returning the data if successful
    res.status(200).json({
      _id: taskResult._id,
      firstNmae:taskResult.firstNmae,
      lastName:taskResult.lastName,
      email:taskResult.email,
      phone:taskResult.phone,
      

     
    });
  } catch (error) {
    ///where am hangling my server error message
    res.status(404).json({
      message: "Email already in use",
    });
  }
};
const Login = async (req, res) => {
  const { email, password } = req.body;
  try {
    //// to check if task exist in our db under task collection

    const checkUser = await UserModels.findOne({
      email,
    });
    if (!checkUser) {
      return res.status(405).json({
        message: "Invalid User",
      });
    }
    const validPassword = await bcrypt.compare(password, checkUser.password);
    if (!validPassword) {
      return res.json({
        message: "Invalid password",
      });
    }

    /// we are saving the everything thing is the req.body to the db
    const taskResult = checkUser;

    /////where am returning the data if successful
    // res.status(200).json(taskResult);
    //  or this
    //where am returning the data if successful
    res.status(200).json({
      _id: taskResult._id,
      email: taskResult.email,
      assignedTo: taskResult.assignedTo,
      desc: taskResult.desc,
      startDate: taskResult.startDate,
      endDate: taskResult.endDate,
    });
  } catch (error) {
    ///where am hangling my server error message
    res.status(404).json({
      message: "Failed to send data",
    });
  }
};
const GetAllUsers = async (req, res) => {
  try {
    const result = await UserModels.find().sort({ createdAt: -1 });
    res.status(200).json(result);
  } catch (error) {
    res.status(404).json({
      message: "Failed to fetch data",
    });
  }
};
module.exports={
RegisterNewUser,
Login,
GetAllUsers
}