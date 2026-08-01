const md5 = require("md5");
const conn = require("../../Config/db");
const { get_user, getDeal } = require("../../Utils/common");
const { sendResponse } = require("../../Utils/middleware");

// Edit Profile
const editProfile = async (req, res) => {
    try {
        const { username, first_name, last_name, phone, email, bio, profile_url } = req.body;

        const user_id = req.loginUser.user_id
        const user = get_user(user_id)

        if (user.length === 0) {
            return sendResponse(req, res, 200, 3, 'User not found', {});
        }
        const [usernameCheck] = await conn.query(`SELECT user_id FROM tbl_user WHERE username = ? AND user_id != ?`,[username, user_id]);
        if (usernameCheck.length > 0) {
            return sendResponse(req, res, 200, 0, 'Username is already taken', {});
        }
        const [emailCheck] = await conn.query(`SELECT user_id FROM tbl_user WHERE email = ? AND user_id != ?`,[email, user_id]);
        if (emailCheck.length > 0) {
            return sendResponse(req, res, 200, '0', 'Email already is exists', {});
        }
        const [phoneCheck] = await conn.query(`SELECT user_id FROM tbl_user WHERE phone = ? AND user_id != ?`,[phone, user_id]);
 
        if (phoneCheck.length > 0) {
            return sendResponse(req, res, 200, '0', 'Phone number is already exists.', {});
        }
        await conn.query(`UPDATE tbl_user SET username=?, first_name=?, last_name=?, phone=?, email=?, bio=?, profile_url=? WHERE user_id=?`,
             [username, first_name, last_name, phone, email, bio, profile_url, user_id]);

        const userData = await get_user(user_id);

        return sendResponse(req, res, 200, 1, 'Profile updated successfully', { userData });
 
    } catch (error) {
        console.log(error);
        return sendResponse(req, res, 500, 0, 'Internal server error', {});
    }
};

// Change Password
const changePassword = async (req, res) => {
    try {
        const { currentPassword, newPassword } = req.body;
        const hashedNewPassword = md5(newPassword);

        const user_id = req.loginUser.user_id
        const user = await get_user(user_id) 
        if (user.length === 0) {
            return sendResponse(req, res, 200, 3, 'User not found', {});
        }

        if (user.password !== md5(currentPassword)) {
            return sendResponse(req, res, 200, 0, 'Old password is incorrect, Please try again!', {});
        }
        const userData = await get_user(user_id);
        const [result] = await conn.query(`UPDATE tbl_user SET password = ? WHERE user_id = ?`, [hashedNewPassword, user_id]);
        return sendResponse(req, res, 200, '1', 'Password changed successfully', {userData});
    }
    catch (error) {
        console.log(error);
        return sendResponse(req, res, 500, 0, 'Internal Server Error', {});
    }
}

// User Profile
const userProfile = async (req, res) =>{
  try {
    const user_id = req.body.user_id ?? req.loginUser.user_id
      const user = await get_user(user_id)
      const [query] = await conn.query("select * from tbl_posts left join tbl_business on tbl_posts.business_id=tbl_business.business_id left join tbl_user on tbl_user.user_id=tbl_business.user_id where tbl_business.user_id=? order by tbl_posts.created_at", [user_id])

      console.log(query)
      if(query.length > 0){
        return sendResponse(req, res, 200, 1, "User fetched successfully", {user:user, posts:query})
      }else{
        return sendResponse(req, res, 200, 3, "User not found", {user:user, posts:{}})
      }
  
  } catch (error) {
    console.log(error)
    return sendResponse(req, res, 500, 0, "Internal Server Error", {})
  }

}

// Add/Remove Follow
const follow = async (req, res) => {
  try {
    const following_to_user_id = req.body.user_id;
    const logged_user_id = req.loginUser.user_id;

    const [query] = await conn.query("select * from tbl_followers where logged_user_id=? and following_to_user_id=?",[logged_user_id, following_to_user_id]);
  
    if (query.length > 0) {
      const query = await conn.query(
        "delete from tbl_followers where logged_user_id=? and following_to_user_id=?",
        [logged_user_id, following_to_user_id],
      );
      if (query.affectedRows !== 0) {
        return sendResponse(
          req,
          res,
          200,
          1,
          "Follower removed",
          {},
        );
      } else {
        return sendResponse(req, res, 422, 0, "Follower not found", {});
      }
    } else {
      const query = await conn.query(
        "Insert into tbl_followers (logged_user_id, following_to_user_id) values(?,?)",
        [logged_user_id, following_to_user_id],
      );
      if (query.affectedRows !== 0) {
        await sendNotification(logged_user_id, following_to_user_id, 1, 'Followed Successfully')
        return sendResponse(
          req,
          res,
          200,
          1,
          "Followed Successfully",
          {},
        );
      } else {
        return sendResponse(req, res, 200, 3, "User not found", {});
      }
    }
  } catch (error) {
    console.log(error);
    return sendResponse(req, res, 500, 0, "Server Error", error);
  }
};

// Following list
const following = async (req, res) => {
  try {
    const user_id = req.body.user_id;
    const logged_user_id = req.loginUser.user_id;
    const user = get_user(user_id)
    if(!user) return sendResponse(req, res, 200, 0, "User not found", {})

const [query] = await conn.query(`
    SELECT 
        u.user_id,  
        u.profile_url,
        CONCAT(u.first_name, ' ', u.last_name) AS user,
        EXISTS (
            SELECT 1 
            FROM tbl_followers f2
            WHERE f2.logged_user_id = ?
            AND f2.following_to_user_id = tf.following_to_user_id
        ) AS is_follow
    FROM tbl_followers tf
    JOIN tbl_user u 
        ON u.user_id = tf.following_to_user_id
    WHERE tf.logged_user_id = ?
`, [logged_user_id, user_id]);
  
    if (query.length > 0) {
return sendResponse(
          req,
          res,
          200,
          1,
          "Following list fetched",
          {query},
        );
    } else {
return sendResponse(
          req,
          res,
          200,
          3,
          "No Followers found",
          {query},
        );
    }
  } catch (error) {
    console.log(error);
    return sendResponse(req, res, 422, 2, "Server Error", error);
  }
};

// Followers list
const followers = async (req, res) => {
  try {
    const user_id = req.body.user_id;
    const logged_user_id = req.loginUser.user_id;

const [query] = await conn.query(`
SELECT 
    u.user_id,
    u.profile_url,
    CONCAT(u.first_name, ' ', u.last_name) AS user,
    EXISTS (
        SELECT 1 
        FROM tbl_followers f2 
        WHERE f2.logged_user_id = ? 
        AND f2.following_to_user_id = tf.logged_user_id
    ) AS is_follow
FROM tbl_followers tf
JOIN tbl_user u 
    ON u.user_id = tf.logged_user_id
WHERE tf.following_to_user_id = ?
`, [logged_user_id, user_id]);
  
    if (query.length > 0) {
return sendResponse(
          req,
          res,
          200,
          1,
          "Followers list fetched",
          {query},
        );
    } else {
return sendResponse(
          req,
          res,
          200,
          3,
          "No Followers found",
          {query},
        );
    }
  } catch (error) {
    console.log(error);
    return sendResponse(req, res, 422, 2, "Server Error", error);
  }
};
module.exports = {editProfile, changePassword, userProfile, follow, following, followers}