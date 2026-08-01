const jwt = require('jsonwebtoken');
const conn = require('../Config/db');
const common = {

    jwt_sign:(data, expiresIn='365days') => {
    
    const token = jwt.sign(data, process.env.JWT_WEB_TOKEN, {expiresIn});

    return token
  },

  get_user:async (field)=>{
    const [[user]] = await conn.query('select * from tbl_user where tbl_user.user_id=? or tbl_user.email=? or tbl_user.username=? or tbl_user.phone=?', [field, field, field, field])
    console.log("field",field, "user", user)
    return user
  },

  getDeal:async(field)=>{
        const [[deal]] = await conn.query('select * from tbl_posts left join tbl_business on tbl_posts.business_id=tbl_business.business_id left join tbl_user on tbl_user.user_id=tbl_business.user_id where tbl_posts.post_id=?', [field])
    return deal
  }
}

module.exports = common