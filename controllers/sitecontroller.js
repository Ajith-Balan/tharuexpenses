import siteModel from "../models/site.model.js";
import billModel from "../models/bills.model.js";
import JWT from "jsonwebtoken"
import dotenv from 'dotenv'

export  async function createsiteController(req, res) {
  try {
    const {
      email,
      name,
     sitename,
      phone,
      state,
      district,
      statecode,
      fileno,
      password,
      
    } = req.body;


       const exisitingUser = await siteModel.findOne({ email });
    //exisiting user
    if (exisitingUser) {
      return res.status(200).send({
        success: false,
        msg: "Already Register please login",
      });
    }


    // Create contract
    const contract = await siteModel.create({
      email,
     name,
     sitename,
      phone,
      state,
      district,
      statecode,
      fileno,
      password,
    });

    return res.status(201).send({
      success: true,
      message: "Site expense Created Successfully",
      contract
    });

  } catch (error) {
    console.error("CREATE Expense ERROR:", error);

    return res.status(500).send({
      success: false,
      message: "Error in creating expenses",
      error: error.message
    });
  }
}








export const managerloginController = async (req, res) => {
    try {
      const { email, password } = req.body;
      //validation
      if (!email || !password) {
        return res.status(404).send({
          success: false,
          msg: "Invalid email or password",
        });
      }
      //check user
      const user = await siteModel.findOne({ email: email });
      if (!user) {
        return res.status(405).send({
          success: false,
          msg: "Email is not registered",
        });
      }
const match = password === user.password;
      if (!match) {
        return res.status(404).send({
          success: false,
          msg: "Invalid Password",
        });
      }
      //token
      const token = await JWT.sign({ _id: user._id }, process.env.JWTSECRET, {
        expiresIn: "7d",
      });
      res.status(200).send({
        success: true,
        msg: "login successfully",
        user: {
          _id: user._id,
          name: user.name,
          fileno: user.fileno,
          phone: user.phone,
          email: user.email,
          statecode:user.statecode,
          state:user.state,
          district:user.district,
          role: user.role,
          sitename:user.sitename

        },
        token,
      });
    } catch (error) {
      console.log(error);
      res.status(500).send({
        success: false,
        msg: "Error in login",
        error,
      });
    }
  };


  
  export const requireSignIn = async (req, res, next) => {
    try {
      const decode = JWT.verify(
        req.headers.authorization,
        process.env.JWTSECRET
      );
      req.user = decode;
      next();
    } catch (error) {
      console.log(error);
    }
  };
  


export async function getSites(req,res) {
  try {
    const sites= await siteModel.find()
    res.status(200).send({
      success:true,
      message:"gett contracts",
      sites
    })
  } catch (error) {
    res.status(500).send({
      success:false,
      error,
      message: "error in getting contract details"
    })
  
    
  }
}


export async function getonesites(req,res) {
  try {
      const {id}=req.params;
      const site = await siteModel.findOne({_id:id})
      res.status(200).send(site)
  } catch (error) {
      res.status(400).send(error)
  }
}


export async function getOnesite(req,res) {
  try {
      const {phone}=req.params;
      const site = await siteModel.findOne({phone:phone})
      res.status(200).send(site)
  } catch (error) {
      res.status(400).send(error)
  }
}


export async function updatesite(req,res){
  try{
      const {id}=req.params;

      const{...data}=req.body
      await siteModel.updateOne({_id:id},{$set:{...data}})
      res.status(201).send({msg:"updated"})
      
  }catch (error){
      res.status(400).send(error)
}
}



export async function deletesite(req,res){
  try{
      const {email}=req.params;
      await siteModel.deleteOne({email:email});
       await billModel.deleteMany({email:email});

      res.status(200).send({msg:"successfully deleted"})

  }catch (error){
      console.error(error);
      res.status(400).send({error})
  }
 }




// export async function deletesite(req,res){
//   try{
//       const {id}=req.params;
//       await siteModel.deleteOne({_id:id});
//       res.status(200).send({msg:"sucessfully deleted"})
//   }catch (error){
//       console.error(error);
//       res.status(400).send({error})
//   }
// }










export const searchcontractController = async (req, res) => {
  try {
    const { keyword } = req.params;

    const results = await siteModel.find({
      $or: [
        { name: { $regex: keyword, $options: "i" } },
        { state: { $regex: keyword, $options: "i" } },
        { statecode: { $regex: keyword, $options: "i" } },
        { fileno: { $regex: keyword, $options: "i" } },
        { district: { $regex: keyword, $options: "i" } },
        { phone: { $regex: keyword, $options: "i" } },
      ],
    });

    res.status(200).send(results);
  } catch (error) {
    console.log(error);
    res.status(400).send({
      success: false,
      error,
      message: "Error while searching contracts",
    });
  }
};

