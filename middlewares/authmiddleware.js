import JWT from "jsonwebtoken";
import siteModel from "../models/site.model.js";


//Protected Routes token base
export const isManager = async (req, res, next) => {
  try {
    const res = await siteModel.findById(req.user._id);
    if (res.role !== 1) {
      return res.status(401).send({
        success: false,
        message: "UnAuthorized Access",
      });
    } else {
      next();
    }
  } catch (error) {
    console.log(error);
    res.status(401).send({
      success: false,
      error,
      message: "Error in admin middelware",

    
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



// admin acceess
export const isAdmin = async (req, res, next) => {
  try {
    
    const user = await siteModel.findById(req.user._id);
    if (user.role !== 2) {
      return res.status(401).send({
        success: false,
        message: "UnAuthorized Access",
      });
    } else {
      next();
    }
  } catch (error) {
    console.log(error);
    res.status(401).send({
      success: false,
      error,
      message: "Error in admin middelware",
    });
  }
};





// Admin access
export const isSuperAdmin = async (req, res, next) => {
  try {
    const user = await siteModel.findById(req.user._id);
    if (user.role !== 4) {
      return res.status(401).send({
        success: false,
        message: "UnAuthorized Access",
      });
    } else {
      next();
    }
  } catch (error) {
    console.log(error);
    res.status(401).send({
      success: false,
      error,
      message: "Error in admin middelware",

    
    });
  }
};




export const isSiteManager = async (req, res, next) => {
  try {
    const user = await siteModel.findById(req.user._id);
    if (user.role !== 2) {
      return res.status(401).send({
        success: false,
        message: "UnAuthorized Access",
      });
    } else {
      next();
    }
  } catch (error) {
    console.log(error);
    res.status(401).send({
      success: false,
      error,
      message: "Error in admin middelware",

    });
  }
};