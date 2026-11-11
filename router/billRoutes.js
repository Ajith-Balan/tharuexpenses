import express from "express"
import {  isSiteManager, requireSignIn } from "../middlewares/authmiddleware.js"
import { createbillController, deletebill, getBills, getonebill, getsiteBills, searchbillController, updatebill,deletemanybill } from "../controllers/billcontroller.js"

const router = express.Router()










router.get('/getbills',getBills)
router.get('/getsitebills/:email', getsiteBills)
router.post('/createbill', createbillController)

router.get('/getone-bill/:id', getonebill)
router.put('/update-bill/:id', updatebill)
router.delete('/delete-bill/:id', deletebill)
router.delete('/delete-manybills', deletemanybill)










// router.delete('/delete-site/:id', deletesite)







router.get('/search/:keyword', searchbillController)




export default router
