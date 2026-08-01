const common = require("../../Utils/common.js");
const { sendResponse } = require("../../Utils/middleware.js");
const conn = require("../../Config/db");
const md5 = require('md5')

// Sign Up
const signup = async (req, res) => {
  try{
  const user = {
    username: req.body.username,
    email: req.body.email,
    gender: req.body.gender,
    phone: req.body.phone,
    password: md5(req.body.password),
  };

    const result = await conn.query("select * from tbl_user where (email=? or username=? or phone=?) and is_active!=0", [
      user.email,
      user.username,
      user.phone
    ])

    if(result[0].length > 0) {
      
      if(user.username === result[0][0].username){
        return sendResponse(req, res, 200, 0, 'Username is already existed', {})
      }else if(user.email === result[0][0].email){ 
        return sendResponse(req, res, 200, 0, 'Email is already existed', {})
      }else if(user.phone === result[0][0].phone){
        return sendResponse(req, res, 200, 0, 'phone is already existed', {})
      }
    }else{
      const fields = ["username", "email", "gender", "phone", "password"]
      const values = [user.username, user.email, user.gender, user.phone, user.password]
        const [signup] = await conn.query("Insert into tbl_user (?) values (?))", [fields, values])

                if(signup.affectedRows >0){
                  await otp(req, res, 's', user.phone)
                    return sendResponse(req, res, 200, 1, 'OTP Sent, Successfully', {})

                }
                  else{
                    return sendResponse(req, res, 500, 0, 'Unable to insert data', {})
                  }

        // return sendResponse(req, res, 200, '1', 'Sign up, Successfully', {})
    }
}
catch(error){
  console.log(error)
        return sendResponse(req, res, 500, 2, 'Internal Server Error', error)
}
}

// Sign In
const signin = async (req, res)=>{
  try {
    
    const username = req.body.username
    const password = md5(req.body.password)
       const device_token = req.body.device_token
   const device_type = req.body.device_type
   const device_name = req.body.device_name
   const device_model = req.body.device_model
   const os_version = req.body.os_version
   const uuid = req.body.uuid
   const ip = req.body.ip

      // console.log(username, password)
            const [[result]] = await conn.query('select * from tbl_user where username=? and is_active!=2', [username, password])

            if(result){
            if(result.is_active = 0){
              console.log('Yes, i am updated')
              await conn.query('update tbl_user set is_active=1 where user_id=?', result.user_id)
            }
            if(result.password !== password){
              sendResponse(req, res, 200, 2, 'Invalid Password!', {data: result})
            }
            if(result.steps === 1){
              sendResponse(req, res, 200, 4, 'Please, validate your account', {data: result})
            }else if(result.steps === 2){
              sendResponse(req, res, 200, 5, 'Please, Set up your profile.', {data: result})
            }else if(result.steps === 3){
              sendResponse(req, res, 200, 6, 'Please, Set your profile image.', {data: result})
            } else{
          const token = await generateToken(result.user_id, device_token,device_type,device_name,device_model,os_version,uuid,ip)
              sendResponse(req, res, 200, 1, 'Log In, Successfully!', {data: result, token:token})
            }
              }
else{
  return sendResponse(req, res, 200, 3, "Invalid Username!", {})
}
  
  } catch (error) {
    console.log(error)
              return sendResponse(req, res, 500, 0, 'Internal Server Error', error)
  
}
}

// OTP
const otp = async (req, res, message=null, field=null) =>{
  try {
    if(req.body && req.body.message && req.body.field){
      message = req.body.message
      field = req.body.field
    }
    const currentTime = new Date()
    const user = await common.get_user(field)
    if(!user){
      return sendResponse(req, res, 200, 0, "User not found", {})  
    }
    const value = await Math.floor(1000 + Math.random() * 9000);
    const [rows] = await conn.query("select * from tbl_otp where message=? and user_id=?", [message, user.user_id])
    const checkOTP = rows[0]

    if(checkOTP){
      const timeDifference = (currentTime - new Date(checkOTP.updated_at)) / 1000; 
    if(timeDifference > 30){

      const [query] = await conn.query("update tbl_otp set value=? where user_id=? and message=?", [value, user.user_id, message])
      
      console.log(query.affectedRows)
      
      if(query.affectedRows > 0){
          return sendResponse(req, res, 200, 1, 'OTP, Resend Successfully', {})     
      }else{
        return sendResponse(req, res, 200, 0, 'User, not found!', {})      
      }
    }else{
        return sendResponse(req, res, 200, 0, 'Please, hold for 30 seconds to regenerate OTP!', {})      
    }
  }else{
    console.log(user.user_id)
    const [query] = await conn.query("Insert into tbl_otp (user_id, value, message, phone) values (?, ?, ?, ?)", [user.user_id, value, message, user.phone])
    console.log(query)
          if(query.affectedRows > 0){
            if(message==='f'){
              return sendResponse(req, res, 200, 1, 'OTP, Sent Successfully', {})      
            }else{
              return
            }
      }else{
        return sendResponse(req, res, 200, 0, 'User, not found!', {})      
      }
  }

} catch (error) {
  if(error){
    console.log(error)
              return sendResponse(req, res, 500, 0, 'Internal Server Error', error)
  }
  }
}

// Validate OTP
const validateOtp = async (req, res)=>{
try {
    const otp = req.body.otp
    const field = req.body.field
    const message = req.body.message

    const [query] = await conn.query('select * from tbl_otp where phone=? and message = ?', [field, message])
    console.log(query[0])

      if(query[0]){

        if(query[0].value!==otp){
          return sendResponse(req, res, 200, 0, 'Invalid OTP', {})
        }

        const updatedAt = new Date(query[0].updated_at);
        const now = new Date();

        const diffMs = now - updatedAt; 
        const diffMinutes = diffMs / (1000 * 60);
        if (diffMinutes <= 10) {
        
        const user = common.get_user(field)
        if(message === "s"){
          await conn.query('update tbl_user set is_verified=1, steps=2 where (phone=? or email=?)',[field, field])
              await conn.query('delete from tbl_otp where value=? and (phone=? or email=?) and message=?',[otp, field, field, message])

          return sendResponse(req, res, 200, 5, "Profile Setup is Pending", user)
        } else{
              await conn.query('delete from tbl_otp where value=? and (phone=? or email=?) and message=?',[otp, field, field, message])

          return sendResponse(req, res, 200, 1, 'OTP Validate, Successfully!', user)
        }
        } 
        else {
          return sendResponse(req, res, 200, 0, 'OTP is Expired.', {})
}
      } else {
        return sendResponse(req, res, 404, 0, 'OTP Not Found', {})
      }

    } catch (error) {
  return sendResponse(req, res, 404, '0', error, {})
}
}

// Set Profile
const setProfile = async (req, res)=>{
try {
    const firstName = req.body.firstName
    const lastName = req.body.lastName
    const bio = req.body.bio
    const user_id = req.body.user_id

      
    const query = await conn.query('update tbl_user set first_name=?, last_name=?, bio=?, steps=3 where user_id=?', [firstName, lastName, bio, user_id])

    if(query[0].affectedRows > 0){
      const user = common.get_user(user_id)
      return sendResponse(req, res, 200, 6, 'Profile Image Pending', user)
    } 
      else{
        return sendResponse(req, res, 200, 3, 'User not found', {})
      }
  
} catch (error) {
        return sendResponse(req, res, 404, 0, error, {})
}
}

// Set profile Image
const profileImg = async (req, res)=>{
 try {
   const profile_url = req.body.profile_url
   const user_id = req.body.user_id
   const device_token = req.body.device_token
   const device_type = req.body.device_type
   const device_name = req.body.device_name
   const device_model = req.body.device_model
   const os_version = req.body.os_version
   const uuid = req.body.uuid
   const ip = req.body.ip
 
     const query = await conn.query('update tbl_user set profile_url=?, steps=4 where user_id=?', [profile_url, user_id])
         
     if(query[0].affectedRows > 0){
          const token = await generateToken(user_id, device_token,device_type,device_name,device_model,os_version,uuid,ip)

          const user = await common.get_user(user_id)

           return sendResponse(req, res, 200, 1, 'Sign up, Suceessfully', {data: user, token: token})
         }else{
           return sendResponse(req, res, 422, '2', 'Profile not setup', {})
         }

 } catch (error) {
           return sendResponse(req, res, 422, '2', error, {})
 }
}

// Generate Token
const generateToken = async(user_id, device_token, device_type, device_name, device_model, os_version, uuid, ip) =>{
          const user = await common.get_user(user_id)
          const token = await common.jwt_sign({
          'user_id':user_id,
          'username': user.username,
          'phone': user.phone,
          'email': user.email
        })

        await conn.query('insert into tbl_user_device (user_id, device_token, device_type, device_name, device_model, os_version, uuid, ip, token) values (?, ?, ?, ?, ?, ?, ?, ?, ?)', [user_id, device_token, device_type, device_name, device_model, os_version, uuid, ip, token])
        
        return token}

// Update password
const updatePassword = async (req, res)=>{
   try {
   const password = req.body.password
   const user_id = req.body.user_id

    const query = await conn.query('update tbl_user set password=? where user_id=?', [password, user_id])
    if(query[0].affectedRows > 0){
    return sendResponse(req, res, 200, 1, 'Password changed successfully', {})
  }else{
      return sendResponse(req, res, 200, 3, 'User not found', {})
    }

   }catch(error){
    console.log(error)
    return sendResponse(req, res, 500, 0, error, {})
   }
}

// Logut
const logout = async (req, res)=>{
  const token = req.headers['token']
try {
  
        const query = await conn.query('update tbl_user_device set token=null where token=?', [token])
      if(query[0].affectedRows > 0){
             return sendResponse(req, res, 200, 1, 'Logged out', {})
            }else{
        return sendResponse(req, res, 200, 0, 'User not found', {})
      }
      
    } catch (error) {
      console.log(error)
      return sendResponse(req, res, 500, 0, "Internal Server Error", error)
}  console.log(token)
}

module.exports = {signup, signin, validateOtp, setProfile, profileImg, generateToken, otp, updatePassword, logout}