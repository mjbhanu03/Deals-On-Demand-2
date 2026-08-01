const conn = require("../../Config/db");
const { get_user, getDeal } = require("../../Utils/common");
const { sendResponse } = require("../../Utils/middleware");

// Get All Categories
const getAllCategories = async (req, res) => {
  try {
    let queryString = ""
    let params = []

    if(req.body && req.body.latitude && req.body.longitude){
      queryString=
      `
SELECT
tbl_category.category_id,
tbl_category.name,
COUNT(tbl_posts.post_id) AS deals_count
FROM tbl_posts
JOIN tbl_business 
  ON tbl_posts.business_id = tbl_business.business_id
JOIN tbl_business_address 
  ON tbl_business_address.business_id = tbl_business.business_id
JOIN tbl_user 
  ON tbl_user.user_id = tbl_business.user_id
JOIN tbl_category 
  ON tbl_category.category_id = tbl_posts.category_id
WHERE
tbl_posts.is_active = 1
AND tbl_posts.is_deleted = 0
AND tbl_user.is_member = 1
AND ROUND(
(
6371 * ACOS(
COS(RADIANS(?)) *
COS(RADIANS(tbl_posts.latitude)) *
COS(RADIANS(tbl_posts.longitude) - RADIANS(?)) +
SIN(RADIANS(?)) *
SIN(RADIANS(tbl_posts.latitude))
)
),1) < 15
GROUP BY tbl_category.category_id`
params.push(req.body.latitude, req.body.longitude, req.body.latitude)
    } else{
      queryString =
            `
SELECT
tbl_category.category_id,
tbl_category.name,
COUNT(tbl_posts.post_id) AS deals_count
FROM tbl_posts
JOIN tbl_business 
  ON tbl_posts.business_id = tbl_business.business_id
JOIN tbl_business_address 
  ON tbl_business_address.business_id = tbl_business.business_id
JOIN tbl_user 
  ON tbl_user.user_id = tbl_business.user_id
JOIN tbl_category 
  ON tbl_category.category_id = tbl_posts.category_id
WHERE
tbl_posts.is_active = 1
AND tbl_posts.is_deleted = 0
AND tbl_user.is_member = 1
GROUP BY tbl_category.category_id`
    }


    const [query] = await conn.query(queryString,params);
    if (query.length > 0) {
      return sendResponse(req, res, 200, 1, "Categories Found", query);
    } else {
      return sendResponse(req, res, 200, 3, "No Categories Found", query);
    }
  } catch (error) {
    console.log(error);
    return sendResponse(req, res, 500, 0, "Internal Server Error", { error: error });
  }
};

// fetch all deals
const fetchDeals = async (req, res) => {
  try {
    const minimumDistance = req.body?.minimumDistance ?? 0;
    const maximumDistance = req.body?.maximumDistance ?? 50;
    const category = req.body?.category ?? null;
    const page = req.body?.page ?? 1;
    const size = req.body?.size ?? 10;
    const latitude = req.body?.latitude ?? null;
    const longitude = req.body?.longitude ?? null;

    const params = [];
console.log(latitude, longitude)
    let mainQuery = "";
    if (latitude && longitude) {
      mainQuery = `SELECT
    CONCAT(
        tbl_user.first_name,
        tbl_user.last_name
    ) AS post_owner,
    tbl_posts.title,
    tbl_post_data.image_url,
    tbl_posts.latitude,
    tbl_posts.longitude,
    CONCAT(
        DATE(tbl_posts.created_at),
        ' at ',
        TIME(tbl_posts.created_at)
    ) posted_at,
    (
    SELECT
        COUNT(*)
    FROM
        tbl_comment
    WHERE
        tbl_comment.post_id = tbl_posts.post_id
) comments_count,
CASE WHEN EXISTS(
    SELECT
        1
    FROM
        tbl_saved_posts
    WHERE
        tbl_saved_posts.post_id = tbl_posts.post_id AND tbl_saved_posts.user_id = ?
) THEN 1 ELSE 0
END AS is_saved,
CASE WHEN EXISTS(
    SELECT
        1
    FROM
        tbl_post_rating
    WHERE
        tbl_post_rating.post_id = tbl_posts.post_id AND tbl_post_rating.user_id = ? AND tbl_post_rating.is_active = 1 AND tbl_post_rating.is_deleted = 0
) THEN 1 ELSE 0
END AS is_rated,
ROUND(
  (
    6371 * ACOS(
      COS(RADIANS(?))
      * COS(RADIANS(tbl_posts.latitude))
      * COS(
          RADIANS(tbl_posts.longitude) 
          - RADIANS(?)
        )
      + SIN(RADIANS(?))
      * SIN(RADIANS(tbl_posts.latitude))
    )
  ),
  1) kms
FROM
    tbl_posts
left JOIN tbl_post_data ON tbl_posts.post_id = tbl_post_data.post_id
JOIN tbl_business ON tbl_posts.business_id = tbl_business.business_id
JOIN tbl_business_address ON tbl_business_address.business_id = tbl_business.business_id
JOIN tbl_user ON tbl_user.user_id = tbl_business.user_id
WHERE
    tbl_posts.is_active = 1 AND tbl_posts.is_deleted = 0 AND tbl_user.is_member = 1 `;
      params.push(
        req.loginUser.user_id,
        req.loginUser.user_id,
        latitude,
        longitude,
        latitude,
      );
    } else {
      mainQuery = `SELECT
    CONCAT(
        tbl_user.first_name,
        tbl_user.last_name
    ) AS post_owner,
    tbl_posts.title,
    tbl_post_data.image_url,
    tbl_posts.latitude,
    tbl_posts.longitude,
    CONCAT(
        DATE(tbl_posts.created_at),
        ' at ',
        TIME(tbl_posts.created_at)
    ) posted_at,
    (
    SELECT
        COUNT(*)
    FROM
        tbl_comment
    WHERE
        tbl_comment.post_id = tbl_posts.post_id
) comments_count,
CASE WHEN EXISTS(
    SELECT
        1
    FROM
        tbl_saved_posts
    WHERE
        tbl_saved_posts.post_id = tbl_posts.post_id AND tbl_saved_posts.user_id = ?
) THEN 1 ELSE 0
END AS is_saved,
CASE WHEN EXISTS(
    SELECT
        1
    FROM
        tbl_post_rating
    WHERE
        tbl_post_rating.post_id = tbl_posts.post_id AND tbl_post_rating.user_id = ? AND tbl_post_rating.is_active = 1 AND tbl_post_rating.is_deleted = 0
) THEN 1 ELSE 0
END AS is_rated
FROM
    tbl_posts
left JOIN tbl_post_data ON tbl_posts.post_id = tbl_post_data.post_id
left JOIN tbl_business ON tbl_posts.business_id = tbl_business.business_id
left JOIN tbl_business_address ON tbl_business_address.business_id = tbl_business.business_id
left JOIN tbl_user ON tbl_user.user_id = tbl_business.user_id
WHERE
    tbl_posts.is_active = 1 AND tbl_posts.is_deleted = 0 AND tbl_user.is_member = 1 `;
      params.push(req.loginUser.user_id, req.loginUser.user_id);
    }

    if (category) {
      mainQuery += ` AND tbl_posts.category_id=?`;
      params.push(category);
    }
if (
  latitude &&
  longitude &&
  minimumDistance !== undefined &&
  maximumDistance !== undefined &&
  minimumDistance !== null &&
  maximumDistance !== null
) {
  mainQuery +=
    " Having kms > " +
    Number(minimumDistance) +
    " and kms < " +
    Number(maximumDistance);
} else if (latitude && longitude) {
  mainQuery += " Having kms < 20";
}
    let offset = (page - 1) * size;

    mainQuery += ` limit ${size} offset ${offset} `;

    const [query] = await conn.query(mainQuery, params);
    if (query.length > 0) {
      return sendResponse(req, res, 200, 1, "Deals Found", query);
    } else {
      return sendResponse(req, res, 200, 3, "No Deals Found", query);
    }
  } catch (error) {
    console.log(error);
    return sendResponse(req, res, 500, 0, "Server Error", error);
  }
};

// fetch particular deal
const fetchSingleDeal = async (req, res) => {
  try {
      const user_id = req.loginUser.user_id;
      const post_id = req.body.post_id;
      
      if(!post_id){
        return sendResponse(req, res, 400, 0, "Post id missing", {})
      }
      const [query] = await conn.query(
        `SELECT
      tbl_category.name,
      CONCAT(
          tbl_user.first_name,
          ' ',
          tbl_user.last_name
      ) AS post_owner,
      tbl_posts.title,
      tbl_posts.description,
      tbl_posts.link,
      GROUP_CONCAT(tbl_hashtags.hastag_name) hashtags,
      tbl_post_data.image_url,
      tbl_posts.latitude,
      tbl_posts.longitude,
      CONCAT(
          DATE(tbl_posts.created_at),
          ' at ',
          TIME(tbl_posts.created_at)
      ) posted_at,
      (
      SELECT
          COUNT(*)
      FROM
          tbl_comment
      WHERE
          tbl_comment.post_id = tbl_posts.post_id
  ) comments_count,
  CASE WHEN EXISTS(
      SELECT
          1
      FROM
          tbl_saved_posts
      WHERE
          tbl_saved_posts.post_id = tbl_posts.post_id AND tbl_saved_posts.user_id = ?
  ) THEN 1 ELSE 0
  END AS is_saved,
  CASE WHEN EXISTS(
      SELECT
          1
      FROM
          tbl_post_rating
      WHERE
          tbl_post_rating.post_id = tbl_posts.post_id AND tbl_post_rating.user_id = ? AND tbl_post_rating.is_active = 1 AND tbl_post_rating.is_deleted = 0
  ) THEN 1 ELSE 0
  END AS is_rated
  
  FROM
      tbl_posts
  LEFT JOIN tbl_post_data ON tbl_posts.post_id = tbl_post_data.post_id
  LEFT JOIN tbl_post_hashtags ON tbl_post_hashtags.post_id = tbl_posts.post_id
  JOIN tbl_hashtags ON tbl_hashtags.hashtag_id = tbl_post_hashtags.hashtag_id
  JOIN tbl_category ON tbl_category.category_id = tbl_posts.category_id
  JOIN tbl_business ON tbl_posts.business_id = tbl_business.business_id
  JOIN tbl_business_address ON tbl_business_address.business_id = tbl_business.business_id
  JOIN tbl_user ON tbl_user.user_id = tbl_business.user_id
  WHERE tbl_posts.post_id = ?
   `,
        [user_id, user_id, post_id],
      );
      
      if (Object.values(query[0])[0]) {
        return sendResponse(req, res, 200, 1, "Deals Found", query);
      } else {
        return sendResponse(req, res, 200, 3, "No Deals Found",{});
      }
  } catch (error) {
    console.log(error);
    return sendResponse(req, res, 500, 0, "Internal Server Error", error);
  }
};

// Get Comments
const getComments = async (req, res) => {
  try {
    
      const post_id = req.body.post_id;
      if(!post_id) return sendResponse(req, res, 400, 0, "Post id missing", {})
    const deal = await getDeal(post_id)
    if(!deal) return sendResponse(req, res, 400, 3, "Post not found", {})
      const [query] = await conn.query(
        `SELECT
      tbl_user.profile_url,
      CONCAT(
          tbl_user.first_name,
          ' ',
          tbl_user.last_name
      ) user,
      CONCAT(
          DATE(tbl_comment.created_at),
          ' at ',
          tbl_comment.created_at
      ) commented_at,
      tbl_comment.comment_description
  FROM
      tbl_comment
  JOIN tbl_user ON tbl_user.user_id = tbl_comment.user_id
  WHERE
      tbl_comment.post_id = ? AND tbl_comment.is_active = 1 AND tbl_comment.is_delete = 0
   `,
        [post_id],
      );

      if (query.length > 0) {
        return sendResponse(req, res, 200, 1, "Comments fetched, successfully", query);
      } else {
        return sendResponse(req, res, 200, 3, "No comments Found", query);
      }
    
  } catch (error) {
    console.log(error);
    return sendResponse(req, res, 400, 0, "Server Error", error);
  }
};

// Add / Remove Bookmark
const bookmark = async (req, res) => {
  try {
    const post_id = req.body.post_id;
    const user_id = req.loginUser.user_id;

    const deal = await getDeal(post_id)
    if(!deal) return sendResponse(req, res, 400, 3, "Post not found", {})
    console.log(deal)
    const [query] = await conn.query(
      "select * from tbl_saved_posts where post_id=? and user_id=?",
      [post_id, user_id],
    );
    console.log(query);
    if (query.length > 0) {
      const query = await conn.query(
        "delete from tbl_saved_posts where post_id=? and user_id=?",
        [post_id, user_id],
      );
      if (query.affectedRows !== 0) {
        return sendResponse(
          req,
          res,
          200,
          1,
          "Bookmark deleted successfully",
          {},
        );
      } else {
        return sendResponse(req, res, 422, 0, "Internal server error", {});
      }
    } else {
      const query = await conn.query(
        "Insert into tbl_saved_posts(post_id, user_id) values(?,?)",
        [post_id, user_id],
      );
      if (query.affectedRows !== 0) {
        return sendResponse(
          req,
          res,
          200,
          1,
          "Bookmark updated successfully",
          {}
        );
      } else {
        return sendResponse(req, res, 422, 0, "Internal server error", {});
      }
    }
  } catch (error) {
    console.log(error);
    return sendResponse(req, res, 422, 2, "Server Error", error);
  }
};

// Get All Bookmark Posts
const bookmarkPosts = async (req, res) => {
  try {
    const user_id = req.loginUser.user_id;

    if(!user_id) return sendResponse(req, res, 400, 0, "User not found", {})

    const [query] = await conn.query(
      "select tbl_posts.post_id, tbl_category.name, tbl_posts.title, tbl_posts.description, tbl_posts.link, tbl_posts.latitude, tbl_posts.longitude, tbl_posts.created_at , tbl_post_data.media_type, tbl_post_data.image_url from tbl_saved_posts left join tbl_posts on tbl_saved_posts.post_id=tbl_posts.post_id left join tbl_post_data on tbl_posts.post_id=tbl_post_data.post_id left join tbl_category on tbl_category.category_id=tbl_posts.category_id where user_id=?",
      [user_id],
    );
    console.log(query);
    if (query.length > 0) {
      return sendResponse(req, res, 200, 1, "Deals fetched", query);
    } else {
      return sendResponse(req, res, 200, 3, "No deals found", {});
    }
  } catch (error) {
    console.log(error);
    return sendResponse(req, res, 422, 0, "Internal Server Error", error);
  }
};

// Insert Rating
const rating = async (req, res) => {
  try {
    const post_id = req.body.post_id;
    const user_id = req.loginUser.user_id;
    const rating = req.body.rating;
    const deal = await getDeal(post_id)
    
    // If post not found
    if(!deal) return sendResponse(req, res, 400, 0, "Post not found", {})
    
    if(rating <= 0 || rating > 5) return sendResponse(req, res, 200, 0, "Please, enter valid rating!", {})

    const query = await conn.query(
      "Insert into tbl_post_rating(post_id, user_id, rating) values(?,?,?)",
      [post_id, user_id, rating],
    );
    if (query.affectedRows !== 0) {
      await sendNotification(user_id, deal.user_id, 1, 'Rating added successfully')
      return sendResponse(req, res, 200, 1, "Rating inserted successfully", {});
    } else {
      return sendResponse(req, res, 200, 3, "Post not found", {});
    }
  } catch (error) {
    console.log(error);
    return sendResponse(req, res, 422, 0, "Internal Server Error", error);
  }
};

// Insert Comments
const addComment = async (req, res) => {
  try {
    const post_id = req.body.post_id;
    const user_id = req.loginUser.user_id;
    const comment_description = req.body.comment_description;
    const deal = await getDeal(post_id)

    // If post not found
    if(!deal) return sendResponse(req, res, 400, 0, "Post not found", {})

    const query = await conn.query(
      "Insert into tbl_comment(post_id, user_id, comment_description) values(?,?,?)", [post_id, user_id, comment_description]);

    if (query.affectedRows !== 0) {
      await sendNotification(user_id, deal.user_id, 1, 'Comment added successfully')
      return sendResponse(req, res, 200, 1, "Comment added successfully", {});

    } else {
      return sendResponse(req, res, 200, 3, "Post not found", {});
    }
  } catch (error) {
    console.log(error);
    return sendResponse(req, res, 500, 0, "Internal Server Error", error);
  }
};

// Delete Comments
const deleteComment = async (req, res) => {
  try {
    const comment_id = req.body.comment_id;

    const query = await conn.query(
      "Delete from tbl_comment where comment_id=?",
      [comment_id],
    );
console.log(query)
    if (query[0].affectedRows > 0) {
      return sendResponse(req, res, 200, 1, "Comment deleted successfully", {});
    } else {
      return sendResponse(req, res, 200, 3, "Comment not found", {});
    }
  } catch (error) {
    console.log(error);
    return sendResponse(req, res, 500, 0, "Internal Server Error", error);
  }
};

// Notification List
const notification = async (req, res) => {
  try {
    const user_id = req.loginUser.user_id

      const [query] = await conn.query(
      "select * from tbl_notifications where receiver_id=? and is_active=1 order by created_at desc", [user_id]
    );
    console.log(query)
    if (query.length >0) {
      await conn.query("update tbl_notifications set is_read=1 where receiver_id=? and is_read=0", [user_id],
    );
    return sendResponse( req, res, 200, 1, "Notifications fetched successfully",query);

    } else {
      return sendResponse( req, res, 200, 3, "Notificaitons not Found",{});
  } }catch (error) {
    console.log(error);
    return sendResponse(req, res, 500, 0, "Internal Server Error", error);
  }
  }

// Send Notification 
const sendNotification = async (sender_id, receiver_id, notification_type_id, message) => {
  try {
    // const {sender_id, receiver_id, notification_type_id, message} = req.body || {}

        const query = await conn.query(
      "Insert into tbl_notifications(sender_id, receiver_id, notification_type_id, message) values(?,?,?,?)",
      [sender_id, receiver_id, notification_type_id, message],
    );
    if (query.affectedRows !== 0) {
    console.log(sender_id, receiver_id, notification_type_id, message)
     return true;
    } else {
      return false;
    }

  } catch (error) {
    console.log(error);
    return false
  }
};

// Delete Notification
const deleteNotification = async (req, res) => {
  try {
    const notification = req.body.notification_id;

    const [query] = await conn.query(
      "update tbl_notifications set is_active = 0 where notification_id=?",
      [notification],
    );
    console.log(query)
    if (query.changedRows !== 0) {
      return sendResponse(req, res, 200, 1, "Notification deleted successfully", {});
    } else {
      return sendResponse(req, res, 200, 3, "Notification not found", {});
    }
  } catch (error) {
    console.log(error);
    return sendResponse(req, res, 422, 0, "Internal Server Error", error);
  }
};

// Report Post
const reportPost = async (req, res) =>{
  try {
    const user_id = req.loginUser.user_id
    const post_id = req.body.post_id
    const report_text = req.body.report_text
  
    if(!post_id) return sendResponse(req, res, 200, 0, 'Post Id Missing', {})

    const deal = await getDeal(post_id)
    if(!deal) return sendResponse(req, res, 400, 3, "Post not found", {})
    
    const [reportData] = await conn.query(
      "select * from tbl_user_report where report_user_id=? and post_id=?",
      [user_id, post_id]
    )

    if(reportData.length > 0){
      const [query] = await conn.query(
        "update tbl_user_report set report_text=? where post_id=? and report_user_id=?",
        [report_text, post_id, user_id]
      )

      console.log('update', query)

      if(query.affectedRows > 0){
        return sendResponse(req, res, 200, 1, "Report updated successfully", {})
      }else{
        return sendResponse(req, res, 422, 0, "Internal Server Error", {})
      }
    }
    else{
      const [query] = await conn.query(
        "insert into tbl_user_report(post_id, report_user_id, report_text) values (?,?,?)",
        [post_id, user_id, report_text]
      )

      console.log('insert', query)

      if(query.insertId > 0){
        return sendResponse(req, res, 200, 1, "User reported successfully", {})
      }else{
        return sendResponse(req, res, 422, 0, "Internal Server Error", {})
      }
    }
  } catch (error) {
    console.log(error)
    return sendResponse(req, res, 422, 0, "Internal Server Error", {})
  }
}

// Create Post
const createPost = async (req, res) => {
  try {
    const { post_data, post_details, hashtags } = req.body;

    const {
      business_id,
      category_id,
      title,
      description,
      link,
      latitude,
      longitude
    } = post_details;

    // Insert into tbl_posts
    const [post_result] = await conn.query(
      `INSERT INTO tbl_posts 
      (
        business_id,
        category_id,
        title,
        description,
        link,
        latitude,
        longitude
      )
      VALUES ( ?, ?, ?, ?, ?, ?, ?)`,
      [
        business_id,
        category_id,
        title,
        description,
        link,
        latitude,
        longitude
      ]
    );

    const post_id = post_result.insertId;

    if (post_data && post_data.length > 0) {
      for (const media of post_data) {
        await conn.query(
          `INSERT INTO tbl_post_data (post_id, media_type, image_url) VALUES (?, ?, ?)`,
          [post_id, media.type, media.url]
        );
      }
    }

    if (hashtags && hashtags.length > 0) {
      for (const tag of hashtags) {
        await conn.query(
          `INSERT INTO tbl_post_hashtags (post_id, hashtag_id) VALUES (?, ?)`,
          [post_id, tag]
        );
      }
    }


    return sendResponse(req, res, 200, 1, "Post created successfully", {});

  } catch (error) {
    console.log(error)
    return sendResponse(req, res, 500, 0, "Server Error", error);
  }
};

// Delete Post 
const deletePost = async (req, res) => {
  try {
    const user_id = req.loginUser.user_id; 
    const { post_id } = req.body;
    if (!post_id) {
      return sendResponse(req, res, 400, 0, "post_id is required");
    }
    
    const [postCheck] = await conn.query(
      `SELECT * FROM tbl_posts WHERE post_id = ? AND business_id IN 
        (SELECT business_id FROM tbl_business WHERE user_id = ?)`,
      [post_id, user_id]
    );
    
    if (!postCheck.length) {
      return sendResponse(req, res, 403, 0, "You are not allowed to delete this post");
    }

    await conn.query(
      `DELETE FROM tbl_post_data WHERE post_id = ?`,
      [post_id]
    );

    await conn.query(
      `DELETE FROM tbl_post_hashtags WHERE post_id = ?`,
      [post_id]
    );

    await conn.query(
      `DELETE FROM tbl_posts WHERE post_id = ?`,
      [post_id]
    );

    return sendResponse(req, res, 200, 1, "Post deleted successfully");

  } catch (error) {
    console.log(error)
    return sendResponse(req, res, 500, 0, "Internal Server Error", error);
  }
};

module.exports = {
  getAllCategories,
  fetchDeals,
  fetchSingleDeal,
  getComments,
  bookmark,
  bookmarkPosts,
  rating,
  addComment,
  deleteComment,
  notification,
  deleteNotification,
  reportPost,
  createPost,
  deletePost
};
