import mongoose from "mongoose"
const sitesSchema = new mongoose.Schema({
    email:{
        type:String,
        required:true

},  
sitename:{
        type:String,
        required:true
},
  name:{
        type:String,
        required:true

},
phone:{
        type:Number,
        required:true

},
password:{
        type:String,
        required:true
},

district:{
        type:String,
        required:true

},
state:{
        type:String,
        required:true

},
statecode:{
        type:String,
        required:true

},
fileno:{
        type:String,
        required:true

},
role:{
        type:Number,
        default:2
},

},
{timestamps:true}
)

export default mongoose.model("sites",sitesSchema)