const jwt = require('jsonwebtoken')
const dotenv = require('dotenv')
const conn = require('../Config/db')

dotenv.config()

const checkApiKey = (req, res, next) => {
  if(req.headers['api-key']==process.env.API_KEY){
    next()
  }else{
    sendResponse(req, res, 401, '-1', 'Invalid API Key', {})
  }
}

const checkToken = async function (req, res, next) {
    try {
        req.loginUser = false;
        const token = req.headers['token'];
        if (!token) {
            return res.status(401).json({ message: "Token missing" });
        }

        const decoded = jwt.verify(token, process.env.JWT_WEB_TOKEN);
        const [device] = await conn.query(`SELECT admin_id FROM tbl_user_device WHERE token = ? AND is_active = 1`, [token]);
        if (device.length === 0) {
            // return res.status(401).json({ message: "Invalid or logged out token" });
            return sendResponse(req, res, 401, '-1', "Invalid or logged out token", {});
        }
          req.loginUser = decoded;
          next();
    
    }
    catch (error) {
      console.log(error)
        sendResponse(req, res, 401, '-1', "Invalid or logged out token", {});
    }
};
 
const validateJoi = (schema, allowEmpty=false) => {
  return (req, res, next) => {
 
    if(!allowEmpty && !req.body) {
      return sendResponse(req, res, 422, 2, 'Body Missing', {})
    }
    const { error } = schema.validate(req.body, {
      abortEarly: false
    });
    if (error) {
 
      const errors = {};
 
      error.details.forEach(err => {
        errors[err.path[0]] = err.message.replace(/"/g, '');
      });
 
      return sendResponse(req, res, 422, 2,  errors,{});
    }
 
    next();
  };
};

const sendResponse = (req, res, statuscode, responsecode, message, responsedata)=>{
  let data = {code: responsecode, message: message, data: responsedata}
  res.status(statuscode)
  res.send(data)
}

module.exports = {checkApiKey, checkToken, sendResponse, validateJoi}