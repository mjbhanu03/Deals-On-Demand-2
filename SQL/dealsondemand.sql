-- phpMyAdmin SQL Dump
-- version 5.2.3
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1:3306
-- Generation Time: Mar 17, 2026 at 06:02 AM
-- Server version: 8.4.7
-- PHP Version: 8.3.28

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `dealsondemand`
--

-- --------------------------------------------------------

--
-- Table structure for table `tbl_address`
--

DROP TABLE IF EXISTS `tbl_address`;
CREATE TABLE IF NOT EXISTS `tbl_address` (
  `address_id` bigint NOT NULL AUTO_INCREMENT,
  `user_id` bigint NOT NULL,
  `location_name` varchar(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL,
  `street_address` text CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL,
  `city` varchar(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL,
  `state` varchar(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL,
  `country` varchar(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL,
  `pincode` varchar(16) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL,
  `latitude` varchar(128) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL,
  `longitude` varchar(128) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL,
  `created_at` datetime NOT NULL,
  `updated_at` datetime NOT NULL,
  PRIMARY KEY (`address_id`)
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `tbl_address`
--

INSERT INTO `tbl_address` (`address_id`, `user_id`, `location_name`, `street_address`, `city`, `state`, `country`, `pincode`, `latitude`, `longitude`, `created_at`, `updated_at`) VALUES
(1, 1, 'Home', 'Adajan Gam Road', 'Surat', 'Gujarat', 'India', '395009', '21.1981', '72.7933', '2026-02-05 09:15:00', '2026-02-05 09:15:00'),
(2, 1, 'Office', 'Prahlad Nagar', 'Ahmedabad', 'Gujarat', 'India', '380015', '23.0120', '72.5108', '2026-02-14 11:30:00', '2026-02-16 10:00:00'),
(3, 2, 'Home', 'Andheri West', 'Mumbai', 'Maharashtra', 'India', '400053', '19.1360', '72.8296', '2026-02-03 08:45:00', '2026-02-03 08:45:00'),
(4, 2, 'Warehouse', 'Bhiwandi Industrial Area', 'Thane', 'Maharashtra', 'India', '421302', '19.2969', '73.0631', '2026-02-20 15:20:00', '2026-02-21 09:10:00'),
(5, 3, 'Home', 'Karol Bagh', 'New Delhi', 'Delhi', 'India', '110005', '28.6519', '77.1909', '2026-02-10 18:00:00', '2026-02-10 18:00:00');

-- --------------------------------------------------------

--
-- Table structure for table `tbl_business`
--

DROP TABLE IF EXISTS `tbl_business`;
CREATE TABLE IF NOT EXISTS `tbl_business` (
  `business_id` bigint NOT NULL AUTO_INCREMENT,
  `user_id` bigint NOT NULL,
  `business_name` varchar(128) NOT NULL,
  `category_id` bigint NOT NULL,
  `is_active` tinyint NOT NULL DEFAULT '1',
  `is_deleted` tinyint NOT NULL DEFAULT '0',
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`business_id`),
  UNIQUE KEY `user_id` (`user_id`)
) ENGINE=MyISAM AUTO_INCREMENT=6 DEFAULT CHARSET=utf32;

--
-- Dumping data for table `tbl_business`
--

INSERT INTO `tbl_business` (`business_id`, `user_id`, `business_name`, `category_id`, `is_active`, `is_deleted`, `created_at`, `updated_at`) VALUES
(1, 1, 'MJ Infotech', 2, 1, 0, '2026-02-26 10:54:43', '2026-02-26 15:46:08'),
(2, 2, 'Urban Fashion Hub', 4, 1, 0, '2026-02-26 10:54:43', '2026-02-26 10:54:43'),
(3, 3, 'PowerFit Gym', 6, 1, 0, '2026-02-26 10:54:43', '2026-02-26 10:54:43'),
(4, 4, 'Cafe Mocha House', 2, 1, 0, '2026-02-26 10:54:43', '2026-02-26 10:54:43'),
(5, 5, 'WanderWorld Travels', 9, 1, 0, '2026-02-26 10:54:43', '2026-02-26 10:54:43');

-- --------------------------------------------------------

--
-- Table structure for table `tbl_business_address`
--

DROP TABLE IF EXISTS `tbl_business_address`;
CREATE TABLE IF NOT EXISTS `tbl_business_address` (
  `address_id` bigint NOT NULL AUTO_INCREMENT,
  `business_id` bigint NOT NULL,
  `location_name` varchar(32) NOT NULL,
  `city` varchar(32) NOT NULL,
  `state` varchar(32) NOT NULL,
  `country` varchar(32) NOT NULL,
  `latitude` decimal(16,14) NOT NULL,
  `longitude` decimal(16,14) NOT NULL,
  `is_active` tinyint NOT NULL DEFAULT '1',
  `is_deleted` tinyint NOT NULL DEFAULT '0',
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`address_id`)
) ENGINE=MyISAM AUTO_INCREMENT=6 DEFAULT CHARSET=utf32;

--
-- Dumping data for table `tbl_business_address`
--

INSERT INTO `tbl_business_address` (`address_id`, `business_id`, `location_name`, `city`, `state`, `country`, `latitude`, `longitude`, `is_active`, `is_deleted`, `created_at`, `updated_at`) VALUES
(1, 1, 'Head Office', 'Ahmedabad', 'Gujarat', 'India', 23.02250000000000, 72.57140000000000, 1, 0, '2026-02-26 11:08:41', '2026-02-26 11:08:41'),
(2, 2, 'Main Store', 'Mumbai', 'Maharashtra', 'India', 19.07600000000000, 72.87770000000000, 1, 0, '2026-02-26 11:08:41', '2026-02-26 11:08:41'),
(3, 3, 'Premium Branch', 'Delhi', 'Delhi', 'India', 28.70410000000000, 77.10250000000000, 1, 0, '2026-02-26 11:08:41', '2026-02-26 11:08:41'),
(4, 4, 'City Center Outlet', 'Bangalore', 'Karnataka', 'India', 12.97160000000000, 77.59460000000000, 1, 0, '2026-02-26 11:08:41', '2026-02-26 11:08:41'),
(5, 5, 'Corporate Office', 'Jaipur', 'Rajasthan', 'India', 26.91240000000000, 75.78730000000000, 1, 0, '2026-02-26 11:08:41', '2026-02-26 11:08:41');

-- --------------------------------------------------------

--
-- Table structure for table `tbl_category`
--

DROP TABLE IF EXISTS `tbl_category`;
CREATE TABLE IF NOT EXISTS `tbl_category` (
  `category_id` bigint NOT NULL AUTO_INCREMENT,
  `name` varchar(32) NOT NULL,
  PRIMARY KEY (`category_id`)
) ENGINE=InnoDB AUTO_INCREMENT=11 DEFAULT CHARSET=utf32;

--
-- Dumping data for table `tbl_category`
--

INSERT INTO `tbl_category` (`category_id`, `name`) VALUES
(1, 'Restaurants'),
(2, 'Cafes'),
(3, 'Street Food'),
(4, 'Fashion'),
(5, 'Electronics'),
(6, 'Gym & Fitness'),
(7, 'Salon & Spa'),
(8, 'Grocery'),
(9, 'Travel'),
(10, 'Education');

-- --------------------------------------------------------

--
-- Table structure for table `tbl_comment`
--

DROP TABLE IF EXISTS `tbl_comment`;
CREATE TABLE IF NOT EXISTS `tbl_comment` (
  `comment_id` bigint NOT NULL AUTO_INCREMENT,
  `post_id` bigint NOT NULL,
  `user_id` bigint NOT NULL,
  `comment_description` text CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL,
  `is_active` tinyint NOT NULL DEFAULT '1',
  `is_delete` tinyint NOT NULL DEFAULT '0',
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`comment_id`),
  KEY `post_id` (`post_id`),
  KEY `user_id` (`user_id`)
) ENGINE=InnoDB AUTO_INCREMENT=13 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `tbl_comment`
--

INSERT INTO `tbl_comment` (`comment_id`, `post_id`, `user_id`, `comment_description`, `is_active`, `is_delete`, `created_at`, `updated_at`) VALUES
(1, 1, 2, 'This looks like a solid weekend plan.', 1, 0, '2026-02-13 20:10:00', '2026-02-13 20:10:00'),
(2, 1, 3, 'Is this valid for Saturday night?', 1, 0, '2026-02-14 09:15:00', '2026-02-14 09:15:00'),
(3, 2, 1, 'Nice collection. Pricing seems fair.', 1, 0, '2026-02-19 10:30:00', '2026-02-19 10:45:00'),
(4, 3, 1, 'Coffee offers are always welcome ☕', 1, 0, '2026-02-16 18:05:00', '2026-02-16 18:05:00'),
(5, 3, 3, 'Location looks good too.', 1, 0, '2026-02-16 18:40:00', '2026-02-16 18:40:00'),
(6, 5, 1, 'Annual package is worth it if facilities are good.', 1, 0, '2026-02-23 12:10:00', '2026-03-05 16:00:19'),
(7, 5, 2, 'Travel deal seems reasonable.', 1, 0, '2026-02-26 09:20:00', '2026-02-26 09:20:00'),
(8, 6, 3, 'Food quality matters more than discount.', 1, 0, '2026-02-11 19:30:00', '2026-02-11 19:30:00'),
(9, 7, 2, 'Is exchange available for older models?', 1, 0, '2026-02-18 17:15:00', '2026-02-18 17:15:00'),
(10, 8, 1, 'Dessert festival sounds interesting.', 1, 0, '2026-02-22 20:05:00', '2026-02-22 20:05:00'),
(11, 8, 3, 'Any special for weekdays?', 1, 0, '2026-02-23 08:30:00', '2026-02-23 08:30:00'),
(12, 2, 3, 'Do you have more color options?', 1, 0, '2026-02-20 11:50:00', '2026-02-20 11:50:00');

-- --------------------------------------------------------

--
-- Table structure for table `tbl_contact_us`
--

DROP TABLE IF EXISTS `tbl_contact_us`;
CREATE TABLE IF NOT EXISTS `tbl_contact_us` (
  `cu_id` bigint NOT NULL AUTO_INCREMENT,
  `user_id` bigint NOT NULL,
  `title` varchar(32) NOT NULL,
  `email` varchar(128) NOT NULL,
  `description` text NOT NULL,
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`cu_id`)
) ENGINE=MyISAM AUTO_INCREMENT=5 DEFAULT CHARSET=utf32;

--
-- Dumping data for table `tbl_contact_us`
--

INSERT INTO `tbl_contact_us` (`cu_id`, `user_id`, `title`, `email`, `description`, `created_at`) VALUES
(1, 1, 'Payment Issue', 'jay07@gmail.com', 'Membership payment was deducted but not activated.', '2026-02-18 10:20:00'),
(2, 2, 'App Bug', 'riya@gmail.com', 'Unable to upload post image from mobile device.', '2026-02-22 15:45:00'),
(3, 1, 'Feature Request', 'jay07@gmail.com', 'Please add option to edit post after publishing.', '2026-02-24 09:10:00'),
(4, 3, 'Travel Deal Query', 'amit@gmail.com', 'Is the Goa package refundable if cancelled?', '2026-02-26 07:50:00');

-- --------------------------------------------------------

--
-- Table structure for table `tbl_faq`
--

DROP TABLE IF EXISTS `tbl_faq`;
CREATE TABLE IF NOT EXISTS `tbl_faq` (
  `faq_id` bigint NOT NULL AUTO_INCREMENT,
  `user_id` bigint NOT NULL,
  `question` text NOT NULL,
  `answer` text NOT NULL,
  PRIMARY KEY (`faq_id`)
) ENGINE=MyISAM AUTO_INCREMENT=6 DEFAULT CHARSET=utf32;

--
-- Dumping data for table `tbl_faq`
--

INSERT INTO `tbl_faq` (`faq_id`, `user_id`, `question`, `answer`) VALUES
(1, 1, 'How can I post a new deal?', 'Go to your dashboard and click on \"Create Post\". Fill in the details and publish.'),
(2, 2, 'How do I upgrade to member status?', 'Open profile settings and choose the membership upgrade option.'),
(3, 1, 'Can I edit my post after publishing?', 'Yes, you can edit your post within the first 24 hours.'),
(4, 3, 'How are ratings calculated?', 'Ratings are calculated based on average user reviews.'),
(5, 2, 'How can I report inappropriate content?', 'Use the report button available on each post.');

-- --------------------------------------------------------

--
-- Table structure for table `tbl_followers`
--

DROP TABLE IF EXISTS `tbl_followers`;
CREATE TABLE IF NOT EXISTS `tbl_followers` (
  `logged_user_id` bigint NOT NULL,
  `following_to_user_id` bigint NOT NULL,
  PRIMARY KEY (`logged_user_id`,`following_to_user_id`),
  KEY `following_to_user_id` (`following_to_user_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `tbl_followers`
--

INSERT INTO `tbl_followers` (`logged_user_id`, `following_to_user_id`) VALUES
(2, 1),
(3, 1),
(1, 2),
(1, 3),
(2, 3);

-- --------------------------------------------------------

--
-- Table structure for table `tbl_hashtags`
--

DROP TABLE IF EXISTS `tbl_hashtags`;
CREATE TABLE IF NOT EXISTS `tbl_hashtags` (
  `hashtag_id` bigint NOT NULL AUTO_INCREMENT,
  `hastag_name` varchar(16) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL,
  PRIMARY KEY (`hashtag_id`)
) ENGINE=InnoDB AUTO_INCREMENT=8 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `tbl_hashtags`
--

INSERT INTO `tbl_hashtags` (`hashtag_id`, `hastag_name`) VALUES
(1, 'Food'),
(2, 'Discount'),
(3, 'Fashion'),
(4, 'Travel'),
(5, 'Fitness'),
(6, 'Coffee'),
(7, 'Sale');

-- --------------------------------------------------------

--
-- Table structure for table `tbl_otp`
--

DROP TABLE IF EXISTS `tbl_otp`;
CREATE TABLE IF NOT EXISTS `tbl_otp` (
  `otp_id` bigint NOT NULL AUTO_INCREMENT,
  `user_id` bigint NOT NULL,
  `value` int NOT NULL,
  `message` varchar(128) COLLATE utf8mb4_general_ci NOT NULL,
  `email` varchar(128) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL,
  `phone` varchar(16) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL,
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`otp_id`),
  KEY `tbl_otp_ibfk_1` (`user_id`)
) ENGINE=InnoDB AUTO_INCREMENT=23 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `tbl_otp`
--

INSERT INTO `tbl_otp` (`otp_id`, `user_id`, `value`, `message`, `email`, `phone`, `created_at`, `updated_at`) VALUES
(1, 1, 6002, 'Forgot Password', 'jay@gmail.com', '', '2026-02-05 09:05:00', '2026-03-11 11:13:10'),
(2, 2, 619305, '1', 'riya@gmail.com', '9876501234', '2026-02-10 11:30:00', '2026-02-10 11:31:00'),
(3, 3, 904882, '1', 'amit@gmail.com', '9123456780', '2026-02-12 08:40:00', '2026-02-12 08:41:00'),
(4, 4, 551290, '0', 'karan@gmail.com', '9812345678', '2026-02-22 10:15:00', '2026-02-22 10:15:00'),
(5, 5, 738440, '1', 'pooja@gmail.com', '9898989898', '2026-02-24 14:05:00', '2026-02-24 14:06:00'),
(6, 0, 1339, 'Forgot Password', '', '7788996655', '2026-03-10 16:18:00', '2026-03-11 11:13:33'),
(7, 0, 5444, '', 'darsh@email.com', '77889e96655', '2026-03-10 17:39:58', '2026-03-10 19:28:01'),
(8, 0, 1212, '', '', '7788d9e966w55', '2026-03-12 19:07:11', '2026-03-12 19:07:11'),
(22, 12, 7333, 'Signup', '', '77889e96655', '2026-03-16 14:50:55', '2026-03-16 14:50:55');

-- --------------------------------------------------------

--
-- Table structure for table `tbl_posts`
--

DROP TABLE IF EXISTS `tbl_posts`;
CREATE TABLE IF NOT EXISTS `tbl_posts` (
  `post_id` bigint NOT NULL AUTO_INCREMENT,
  `business_id` bigint NOT NULL,
  `category_id` bigint NOT NULL,
  `title` varchar(128) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL,
  `description` text CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL,
  `link` varchar(128) COLLATE utf8mb4_general_ci NOT NULL,
  `latitude` varchar(128) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL,
  `longitude` varchar(128) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL,
  `is_active` tinyint NOT NULL,
  `is_deleted` tinyint NOT NULL,
  `created_at` datetime NOT NULL,
  `updated_at` datetime NOT NULL,
  PRIMARY KEY (`post_id`),
  KEY `user_id` (`business_id`)
) ENGINE=InnoDB AUTO_INCREMENT=9 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `tbl_posts`
--

INSERT INTO `tbl_posts` (`post_id`, `business_id`, `category_id`, `title`, `description`, `link`, `latitude`, `longitude`, `is_active`, `is_deleted`, `created_at`, `updated_at`) VALUES
(1, 1, 1, 'Flat 40% Off Dinner', 'Weekend special buffet offer', 'www.deal1.com', '23.0225', '72.5714', 1, 0, '2026-02-26 11:14:30', '2026-02-26 11:14:30'),
(2, 1, 4, 'Summer Fashion Sale', 'Up to 50% on new arrivals', 'www.deal2.com', '19.0760', '72.8777', 1, 0, '2026-02-26 11:14:30', '2026-02-26 11:14:30'),
(3, 3, 6, 'Gym Annual Package', 'Special discount for 1 year membership', 'www.deal3.com', '28.7041', '77.1025', 1, 0, '2026-02-26 11:14:30', '2026-02-26 11:14:30'),
(4, 1, 1, 'Dinner Combo Offer', 'Flat 30% off on weekend dinner', 'www.dinnerdeal.com', '23.0225', '72.5714', 1, 0, '2026-02-12 19:15:00', '2026-02-12 19:40:00'),
(5, 1, 4, 'Winter Collection Sale', 'Limited stock fashion sale', 'www.fashiondeal.com', '19.0760', '72.8777', 1, 0, '2026-02-18 14:20:00', '2026-02-19 09:10:00'),
(6, 2, 2, 'Coffee Happy Hours', 'Buy 1 Get 1 till 7 PM', 'www.cafedeal.com', '12.9716', '77.5946', 1, 0, '2026-02-15 17:00:00', '2026-02-15 17:25:00'),
(7, 2, 6, 'Gym Membership Offer', 'Flat 20% off on annual package', 'www.gymdeal.com', '28.7041', '77.1025', 1, 0, '2026-02-22 10:45:00', '2026-02-22 11:00:00'),
(8, 3, 9, 'Goa Travel Package', '3 Nights 4 Days special discount', 'www.traveldeal.com', '26.9124', '75.7873', 1, 0, '2026-02-25 16:30:00', '2026-02-26 09:00:00');

-- --------------------------------------------------------

--
-- Table structure for table `tbl_post_data`
--

DROP TABLE IF EXISTS `tbl_post_data`;
CREATE TABLE IF NOT EXISTS `tbl_post_data` (
  `data_id` bigint NOT NULL AUTO_INCREMENT,
  `post_id` bigint NOT NULL,
  `image_url` varchar(128) NOT NULL,
  PRIMARY KEY (`data_id`)
) ENGINE=MyISAM AUTO_INCREMENT=2 DEFAULT CHARSET=utf32;

--
-- Dumping data for table `tbl_post_data`
--

INSERT INTO `tbl_post_data` (`data_id`, `post_id`, `image_url`) VALUES
(1, 1, 'fit-jpg.com\r\n');

-- --------------------------------------------------------

--
-- Table structure for table `tbl_post_hashtags`
--

DROP TABLE IF EXISTS `tbl_post_hashtags`;
CREATE TABLE IF NOT EXISTS `tbl_post_hashtags` (
  `post_id` bigint NOT NULL,
  `hashtag_id` bigint NOT NULL,
  KEY `hashtag_id` (`hashtag_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `tbl_post_hashtags`
--

INSERT INTO `tbl_post_hashtags` (`post_id`, `hashtag_id`) VALUES
(1, 1),
(1, 2),
(2, 3),
(3, 6),
(3, 2),
(4, 5),
(5, 4),
(5, 7),
(6, 1),
(8, 2);

-- --------------------------------------------------------

--
-- Table structure for table `tbl_post_rating`
--

DROP TABLE IF EXISTS `tbl_post_rating`;
CREATE TABLE IF NOT EXISTS `tbl_post_rating` (
  `rate_id` bigint NOT NULL AUTO_INCREMENT,
  `post_id` bigint NOT NULL,
  `user_id` bigint NOT NULL,
  `rating` decimal(2,1) NOT NULL,
  `is_active` tinyint NOT NULL DEFAULT '1',
  `is_deleted` tinyint NOT NULL DEFAULT '0',
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`rate_id`),
  KEY `restaurant_id` (`post_id`),
  KEY `user_id` (`user_id`)
) ENGINE=InnoDB AUTO_INCREMENT=11 DEFAULT CHARSET=utf32;

--
-- Dumping data for table `tbl_post_rating`
--

INSERT INTO `tbl_post_rating` (`rate_id`, `post_id`, `user_id`, `rating`, `is_active`, `is_deleted`, `created_at`, `updated_at`) VALUES
(1, 1, 2, 4.5, 1, 0, '2026-02-13 20:30:00', '2026-02-13 20:30:00'),
(2, 1, 3, 4.0, 1, 0, '2026-02-14 10:00:00', '2026-02-14 10:00:00'),
(3, 2, 1, 4.8, 1, 0, '2026-02-19 11:00:00', '2026-02-19 11:00:00'),
(4, 3, 1, 4.2, 1, 0, '2026-02-16 18:20:00', '2026-02-16 18:20:00'),
(5, 3, 2, 4.6, 1, 0, '2026-02-16 19:00:00', '2026-02-16 19:00:00'),
(6, 5, 2, 4.7, 1, 0, '2026-02-26 09:40:00', '2026-02-26 09:40:00'),
(7, 6, 3, 3.9, 1, 0, '2026-02-11 20:00:00', '2026-02-11 20:00:00'),
(8, 8, 1, 4.3, 1, 0, '2026-02-23 20:20:00', '2026-02-23 20:20:00'),
(9, 1, 1, 4.0, 1, 0, '2026-02-26 12:36:10', '2026-02-26 12:36:10'),
(10, 1, 1, 4.0, 1, 0, '2026-02-26 14:41:18', '2026-02-26 14:41:18');

-- --------------------------------------------------------

--
-- Table structure for table `tbl_saved_posts`
--

DROP TABLE IF EXISTS `tbl_saved_posts`;
CREATE TABLE IF NOT EXISTS `tbl_saved_posts` (
  `saved_post_id` bigint NOT NULL AUTO_INCREMENT,
  `post_id` bigint NOT NULL,
  `user_id` bigint NOT NULL,
  PRIMARY KEY (`saved_post_id`),
  KEY `tbl_saved_posts_ibfk_1` (`post_id`)
) ENGINE=InnoDB AUTO_INCREMENT=8 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `tbl_saved_posts`
--

INSERT INTO `tbl_saved_posts` (`saved_post_id`, `post_id`, `user_id`) VALUES
(1, 1, 1),
(2, 2, 1),
(3, 3, 1),
(4, 5, 1),
(5, 2, 2),
(6, 6, 2),
(7, 8, 3);

-- --------------------------------------------------------

--
-- Table structure for table `tbl_user`
--

DROP TABLE IF EXISTS `tbl_user`;
CREATE TABLE IF NOT EXISTS `tbl_user` (
  `user_id` bigint NOT NULL AUTO_INCREMENT,
  `username` varchar(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL,
  `first_name` varchar(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL,
  `last_name` varchar(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL,
  `gender` enum('Male','Female','Other') CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL,
  `email` varchar(128) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL,
  `phone` varchar(16) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL,
  `password` varchar(64) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL,
  `profile_url` varchar(128) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL,
  `bio` text CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL,
  `latitude` varchar(128) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci DEFAULT NULL,
  `longitude` varchar(128) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci DEFAULT NULL,
  `short_address` varchar(256) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci DEFAULT NULL,
  `steps` tinyint NOT NULL DEFAULT '1',
  `referal_code` varchar(16) COLLATE utf8mb4_general_ci NOT NULL,
  `is_verified` tinyint(1) NOT NULL DEFAULT '0',
  `is_member` tinyint NOT NULL DEFAULT '0',
  `is_active` tinyint NOT NULL DEFAULT '1',
  `is_deleted` tinyint NOT NULL DEFAULT '0',
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`user_id`)
) ENGINE=InnoDB AUTO_INCREMENT=21 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `tbl_user`
--

INSERT INTO `tbl_user` (`user_id`, `username`, `first_name`, `last_name`, `gender`, `email`, `phone`, `password`, `profile_url`, `bio`, `latitude`, `longitude`, `short_address`, `steps`, `referal_code`, `is_verified`, `is_member`, `is_active`, `is_deleted`, `created_at`, `updated_at`) VALUES
(1, 'jay_07', 'Jay', 'Patel', 'Male', 'jay07@gmail.com', '9876543210', 'jay@', 'profile1.jpg', 'Food explorer from Surat', '21.1981', '72.7933', 'Ahmedabad', 4, 'REFJAY01', 0, 1, 1, 0, '2026-02-26 10:54:29', '2026-02-26 12:12:50'),
(2, 'riya_style', 'Riya', 'Shah', 'Female', 'riya@gmail.com', '9876501234', 'pass123', 'profile2.jpg', 'Fashion & lifestyle blogger', '21.1981', '72.7933', 'Ahmedabad', 1, 'REFRIYA02', 0, 0, 1, 0, '2026-02-26 10:54:29', '2026-02-26 10:54:29'),
(3, 'amit_fit', 'Amit', 'Desai', 'Male', 'amit@gmail.com', '9123456780', 'pass123', 'profile3.jpg', 'Fitness enthusiast', '21.1981', '72.7933', 'Ahmedabad', 1, 'REFAMIT03', 0, 0, 1, 0, '2026-02-26 10:54:29', '2026-02-26 10:54:29'),
(4, 'neha_foodie', 'Neha', 'Mehta', 'Female', 'neha@gmail.com', '9988776655', 'pass123', 'profile4.jpg', 'Cafe hopping is life', '21.1981', '72.7933', 'Ahmedabad', 1, 'REFNEHA04', 0, 0, 1, 0, '2026-02-26 10:54:29', '2026-02-26 10:54:29'),
(5, 'rahul_travels', 'Rahul', 'Joshi', 'Male', 'rahul@gmail.com', '9090909090', 'pass123', 'profile5.jpg', 'Travel & photography', '21.1981', '72.7933', 'Ahmedabad', 1, 'REFRAHUL05', 0, 0, 1, 0, '2026-02-26 10:54:29', '2026-02-26 10:54:29'),
(6, 'mjbhanushali', 'Jay', 'Mange', 'Male', 'jaym.hyperlinkinfosystem@gmail.com', '8855987865', 'jayyyyyyyyyy', 'jay.com', 'I am jay. Happy Holi.\r\n', '21.1981', '72.7933', 'Ahmedabad', 1, '', 0, 0, 1, 0, '2026-03-03 18:15:16', '2026-03-03 18:15:16'),
(7, 'jay0ssss7', 'Mange Jay', 'Doe', 'Male', 'john.doe@example.com', '1234567890', '23ed94b25c374afb', 'https://example.com/profile.jpg', 'Hello! I am John.', '21.1981', '72.7933', 'Ahmedabad', 1, '', 0, 0, 1, 0, '2026-03-10 15:36:30', '2026-03-10 15:36:30'),
(8, 'jay', '', '', 'Male', 'john.dode@example.com', '1234567890', '23ed94b25c374afb', '', '', '21.1981', '72.7933', 'Ahmedabad', 1, '', 0, 0, 1, 0, '2026-03-10 16:03:42', '2026-03-10 16:03:42'),
(9, 'jady', '', '', 'Male', 'john.dode@exadmple.com', '1234567890', '23ed94b25c374afb', '', '', '21.1981', '72.7933', 'Ahmedabad', 1, '', 0, 0, 1, 0, '2026-03-10 16:03:54', '2026-03-10 16:03:54'),
(10, 'jadsy', '', '', 'Male', 'john.dode@exsadmple.com', '12345678d90', '23ed94b25c374afb', '', '', '21.1981', '72.7933', 'Ahmedabad', 1, '', 0, 0, 1, 0, '2026-03-10 16:04:22', '2026-03-10 16:04:22'),
(11, 'MAHIPAL', '', '', 'Male', 'mahi@email.com', '7788996655', '7e12fb765b933126', '', '', '21.1981', '72.7933', 'Ahmedabad', 2, '', 1, 0, 1, 0, '2026-03-10 16:18:00', '2026-03-10 17:25:54'),
(12, 'DARSH', 'Darsh', 'Parikh', 'Male', 'darsh@email.com', '77889e96655', '2070bcecf407830b0c875ecbb9d6fc26', 'darsh.jpg', 'I am travelling the world, enjoying the reality...', '23.107703862846268', '72.54506512793108', NULL, 2, '', 1, 0, 1, 0, '2026-03-10 17:39:58', '2026-03-11 18:04:14'),
(13, 'DARSHddddd', '', '', 'Male', 'darsh@emaiddddddl.com', '77889e966w55', '73b8264d99e52830dbf11df4395a0c24', '', '', NULL, NULL, NULL, 1, '', 0, 0, 1, 0, '2026-03-12 19:06:47', '2026-03-12 19:06:47'),
(14, 'DARSHdddddd', '', '', 'Male', 'darshd@emaiddddddl.com', '7788d9e966w55', '73b8264d99e52830dbf11df4395a0c24', '', '', NULL, NULL, NULL, 1, '', 0, 0, 1, 0, '2026-03-12 19:07:11', '2026-03-12 19:07:11'),
(15, 'DARSadHdddddd', '', '', 'Male', 'darsdahd@emaiddddddl.com', '7788dd9e966w55', '73b8264d99e52830dbf11df4395a0c24', '', '', NULL, NULL, NULL, 1, '', 0, 0, 1, 0, '2026-03-13 10:32:57', '2026-03-13 10:32:57'),
(16, 'DARSwadHdddddd', '', '', 'Male', 'darsddahde@maiddddddl.com', '7788ddd9e966w55', '73b8264d99e52830dbf11df4395a0c24', '', '', NULL, NULL, NULL, 1, '', 0, 0, 1, 0, '2026-03-13 14:52:36', '2026-03-13 14:52:36'),
(17, 'DARdSwadHdddddd', '', '', 'Male', 'darsddsahde@maiddddddl.com', '7788ddds9e966w55', 'darshdarsh', '', '', NULL, NULL, NULL, 1, '', 0, 0, 1, 0, '2026-03-13 14:56:09', '2026-03-16 15:10:47'),
(18, 'Vinit', '', '', 'Male', 'vinit@gmail.com', '8523669452', '73b8264d99e52830dbf11df4395a0c24', '', '', NULL, NULL, NULL, 1, '', 0, 0, 1, 0, '2026-03-13 14:57:51', '2026-03-13 14:57:51'),
(19, 'Vinit01', '', '', 'Male', 'vinit0@gmail.com', '8523679452', '73b8264d99e52830dbf11df4395a0c24', '', '', NULL, NULL, NULL, 1, '', 0, 0, 1, 0, '2026-03-13 15:00:59', '2026-03-13 15:00:59'),
(20, 'Vinit012', 'Darsh', 'Parikh', 'Male', 'vinit02@gmail.com', '85236279452', '73b8264d99e52830dbf11df4395a0c24', 'darsh.jpg', 'I am travelling the world, enjoying the reality...', NULL, NULL, NULL, 4, '', 1, 0, 1, 0, '2026-03-13 15:02:58', '2026-03-13 16:01:49');

-- --------------------------------------------------------

--
-- Table structure for table `tbl_user_device`
--

DROP TABLE IF EXISTS `tbl_user_device`;
CREATE TABLE IF NOT EXISTS `tbl_user_device` (
  `device_id` bigint UNSIGNED NOT NULL AUTO_INCREMENT,
  `user_id` bigint UNSIGNED NOT NULL,
  `token` varchar(512) CHARACTER SET utf32 COLLATE utf32_general_ci NOT NULL,
  `device_token` varchar(256) NOT NULL,
  `device_type` enum('A','I','W') NOT NULL COMMENT 'A->Android, I->iOS, W->Website',
  `device_name` varchar(32) NOT NULL,
  `device_model` varchar(64) NOT NULL,
  `os_version` varchar(32) NOT NULL,
  `uuid` varchar(36) NOT NULL,
  `ip` varchar(16) NOT NULL,
  `is_active` tinyint(1) NOT NULL DEFAULT '1' COMMENT '0->delete,1->active,2->inactive',
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`device_id`)
) ENGINE=MyISAM AUTO_INCREMENT=12 DEFAULT CHARSET=utf32;

-- --------------------------------------------------------

--
-- Table structure for table `tbl_user_report`
--

DROP TABLE IF EXISTS `tbl_user_report`;
CREATE TABLE IF NOT EXISTS `tbl_user_report` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `post_id` bigint NOT NULL,
  `report_user_id` bigint NOT NULL,
  `report_text` varchar(120) NOT NULL,
  `is_active` tinyint(1) NOT NULL DEFAULT '1',
  `is_delete` tinyint(1) NOT NULL DEFAULT '0',
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `report_user_id` (`post_id`),
  KEY `report_other_user_id` (`report_user_id`)
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Dumping data for table `tbl_user_report`
--

INSERT INTO `tbl_user_report` (`id`, `post_id`, `report_user_id`, `report_text`, `is_active`, `is_delete`, `created_at`, `updated_at`) VALUES
(1, 2, 1, 'Misleading discount information', 1, 0, '2026-02-20 06:40:00', '2026-02-20 06:40:00'),
(2, 3, 2, 'Duplicate content posted earlier', 1, 0, '2026-02-21 04:15:00', '2026-02-21 04:15:00'),
(3, 5, 1, 'Link not working properly', 1, 0, '2026-02-25 08:50:00', '2026-02-25 08:50:00'),
(4, 6, 3, 'Offer details not clearly mentioned', 1, 0, '2026-02-26 03:00:00', '2026-02-26 03:00:00'),
(5, 1, 1, 'Fake', 1, 0, '2026-02-26 09:13:35', '2026-02-26 09:13:35');
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
