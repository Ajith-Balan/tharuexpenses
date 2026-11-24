import express from "express"
import {  isSiteManager, requireSignIn } from "../middlewares/authmiddleware.js"
import { createstateController, deletestate, getonestate, getStates, searchstateController, updatestate } from "../controllers/statescontroller.js"


const router = express.Router()




router.get('/getstates',getStates)
router.post('/createstate', createstateController)

router.get('/getone-state/:id', getonestate)
router.put('/update-state/:id', updatestate)
router.delete('/delete-state/:id', deletestate)



// router.delete('/delete-site/:id', deletesite)


router.get('/search/:keyword', searchstateController)




export default router
