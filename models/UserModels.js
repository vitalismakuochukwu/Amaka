const mongoose = require("mongoose");
const bcrypt =require("bcryptjs")
const UserSchema = mongoose.Schema(
  {
    // project title is an example of a data field and how to structure a data field
    password: {
      type: String,
      required: true,
    },
    firstNmae:{
        type:String,
        required: true,
        
    },
    lastName:{
          type:String,
        required: true,
        
    },
    email:{
         type:String,
        required: false,

    },
    phone:{
        type:String,
        required:true,

    }










    
  },

  {
    timestamps: true,
  }
);
UserSchema.pre("save", async function (next) {
  try {
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(this.password, salt);
    this.password = hashedPassword;
    next();
  } catch (error) {
    next(error);
  }
});
module.exports = mongoose.model("TUser", UserSchema);