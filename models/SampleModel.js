const mongoose = require("mongoose");
const SampleSchema = mongoose.Schema(
  {
    // project title is an example of a data field and how to structure a data field
    projectTitle: {
      type: String,
      required: true,
    },


    
  },

  {
    timestamps: true,
  }
);
module.exports = mongoose.model("TSample", SampleSchemaSchema);