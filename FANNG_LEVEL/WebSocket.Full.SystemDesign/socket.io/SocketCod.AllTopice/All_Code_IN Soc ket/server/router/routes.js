import express from 'express'
import Testsocket from '../controller/test.socket.js'

const router=express.Router()


router.get('/soocket' , Testsocket)


export default router