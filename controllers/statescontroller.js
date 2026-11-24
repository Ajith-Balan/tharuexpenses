import stateModel from "../models/state.model.js";


export async function createstateController(req, res) {
  try {
    const { ...data } = req.body;

    // Create the bill document
    const bill = await stateModel.create({ ...data });

    res.status(201).send({
      success: true,
      message: "State Created Successfully",
      bill,
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      error: error.message,
      message: "Error in creating bill",
    });
  }
}





export async function getStates(req,res) {
  try {
    const states= await stateModel.find()
    res.status(200).send({
      success:true,
      message:"gett bills",
      states
    })
  } catch (error) {
    res.status(500).send({
      success:false,
      error,
      message: "error in getting bill details"
    })
  
    
  }
}




export async function getonestate(req,res) {
  try {
      const {id}=req.params;
      const state = await stateModel.findOne({_id:id})
      res.status(200).send(state)
  } catch (error) {
      res.status(400).send(error)
  }
}



export async function updatestate(req,res){
  try{
      const {id}=req.params;

      const{...data}=req.body
      await stateModel.updateOne({_id:id},{$set:{...data}})
      res.status(201).send({msg:"updated"})
      
  }catch (error){
      res.status(400).send(error)
}
}



export async function deletestate(req,res){
  try{
      const {id}=req.params;
      await stateModel.deleteOne({_id:id});
      res.status(200).send({msg:"sucessfully deleted"})
  }catch (error){
      console.error(error);
      res.status(400).send({error})
  }
 }




export const searchstateController = async (req, res) => {
  try {
    const { keyword } = req.params;

    const results = await stateModel.find({
      $or: [
        { state: { $regex: keyword, $options: "i" } },
    
      ],
    });

    res.status(200).send(results);
  } catch (error) {
    console.log(error);
    res.status(400).send({
      success: false,
      error,
      message: "Error while searching bills",
    });
  }
};









