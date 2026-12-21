import mongoose from "mongoose";

const billsSchema = new mongoose.Schema(
  {

    date: {
      type: Date,
      required: true,
    },

    type: {
      type: String,
    },
    title: {
      type: String,
      required: true,
    },

    credit: {
      type: Number,
      required: true,
      default: 0,
    },
    debit: {
      type: Number,
      required: true,
      default: 0,
    },
    site: {
      type: String,
    },
    
    fileno: {
      type: String,
    },

    email: {
      type: String,
      required: true, 
  },
},

  
);

export default mongoose.model("bills", billsSchema);