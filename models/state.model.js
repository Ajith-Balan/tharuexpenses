import mongoose from "mongoose"
const statesSchema = new mongoose.Schema({

name:{
        type:String,
        required:true

},
},
)

export default mongoose.model("states",statesSchema)