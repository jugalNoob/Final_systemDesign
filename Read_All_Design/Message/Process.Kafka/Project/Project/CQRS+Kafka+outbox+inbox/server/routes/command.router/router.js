import express from 'express'

// Form System  Post >>>>>>>>>>>> 
// ---Form :::::::::
import {createUser } from 
'../../Command/controller/post.service/post.service.js'

// --- Login :::::::
import {user_get} from 
'../../Command/controller/Login.service/login.user.js'

// ---- ForgetSystem ::::::::::::
import {advance_update } from '../../Command/controller/forget.service/Forget.password.js'
 export const router = express.Router();



router.post('/sigup' , createUser)
router.post('/singin' , user_get)
router.patch('/forget' , advance_update )