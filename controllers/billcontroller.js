import billsmodel from "../models/bills.model.js";


export async function createbillController(req, res) {
  try {
    const { ...data } = req.body;

    // Create the bill document
    const bill = await billsmodel.create({ ...data });

    res.status(201).send({
      success: true,
      message: "Bill Created Successfully",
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





export async function getBills(req,res) {
  try {
    const bills= await billsmodel.find()
    res.status(200).send({
      success:true,
      message:"gett bills",
      bills
    })
  } catch (error) {
    res.status(500).send({
      success:false,
      error,
      message: "error in getting bill details"
    })
  
    
  }
}



export async function getsiteBills(req,res) {
  try {
    const {email} = req.params
    const bills= await billsmodel.find({email:email})
    res.status(200).send({
      success:true,
      message:"gett bills",
      bills
    })
  } catch (error) {
    res.status(500).send({
      success:false,
      error,
      message: "error in getting bill details"
    })
  
    
  }
}

export async function getonebill(req,res) {
  try {
      const {id}=req.params;
      const bill = await billsmodel.findOne({_id:id})
      res.status(200).send(bill)
  } catch (error) {
      res.status(400).send(error)
  }
}



export async function updatebill(req,res){
  try{
      const {id}=req.params;

      const{...data}=req.body
      await billsmodel.updateOne({_id:id},{$set:{...data}})
      res.status(201).send({msg:"updated"})
      
  }catch (error){
      res.status(400).send(error)
}
}



export async function deletebill(req,res){
  try{
      const {id}=req.params;
      await billsmodel.deleteOne({_id:id});
      res.status(200).send({msg:"sucessfully deleted"})
  }catch (error){
      console.error(error);
      res.status(400).send({error})
  }
 }

 export async function deletemanybill(req,res){
  try{
      const {id}=req.body;
      await billsmodel.deleteMany({_id:id});
      res.status(200).send({msg:"sucessfully deleted"})
  }catch (error){
      console.error(error);
      res.status(400).send({error})
  }
 }



export const searchbillController = async (req, res) => {
  try {
    const { keyword } = req.params;

    const results = await billsmodel.find({
      $or: [
        { date: { $regex: keyword, $options: "i" } },
        { fileno: { $regex: keyword, $options: "i" } },
        { items: { $regex: keyword, $options: "i" } },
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



//jsfhjsgfjgfjffjdff






