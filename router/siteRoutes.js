import express from "express"
import {createsiteController,managerloginController,requireSignIn,getSites,getonesites,getOnesite,updatesite,deletesite,searchcontractController,} from "../controllers/sitecontroller.js"
import { isSiteManager } from "../middlewares/authmiddleware.js"
const router = express.Router()




router.get('/getsites', getSites)
router.post('/createsite', createsiteController)

router.get('/getone-site/:id', getonesites)
router.get('/get-site-by-email/:email', getOnesite)
router.put('/update-site/:id', updatesite)
router.delete('/delete-site/:email', deletesite)
router.post('/expenseslogin', managerloginController)
// Route to check if a user is authenticated (without admin check)
router.get('/userauth', requireSignIn,isSiteManager, (req, res) => {
  res.status(200).send({ ok: true });
});


// router.delete('/delete-site/:id', deletesite)
// router.delete('/delete-site/:id', deletesite)


 router.get('/search/:keyword', searchcontractController)



export default router
