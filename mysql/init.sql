CREATE DATABASE IF NOT EXISTS touristdb CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci;
USE touristdb;

CREATE TABLE IF NOT EXISTS places (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(150) NOT NULL,
  province VARCHAR(100) NOT NULL,
  region ENUM('North','Northeast','Central','West','East','South') NOT NULL,
  type VARCHAR(80) NOT NULL,
  description TEXT,
  imageUrl TEXT,
  rating DECIMAL(2,1) DEFAULT 4.5,
  lat DECIMAL(9,6),
  lng DECIMAL(9,6),
  createdAt BIGINT NOT NULL,
  updatedAt BIGINT NOT NULL
);

-- ดัชนีสำหรับค้นหา
CREATE INDEX idx_places_province ON places(province);
CREATE INDEX idx_places_region ON places(region);
CREATE INDEX idx_places_type ON places(type);

-- Seed ข้อมูล
SET @now := UNIX_TIMESTAMP()*1000;

INSERT INTO places
(name, province, region, type, description, imageUrl, rating, lat, lng, createdAt, updatedAt)
VALUES
('ดอยสุเทพ', 'เชียงใหม่', 'North', 'ภูเขา', 'วัดพระธาตุดอยสุเทพ แลนด์มาร์กสำคัญของเชียงใหม่ วิวเมืองมุมสูง', 'https://picsum.photos/seed/doisuthep/800/600', 4.8, 18.804, 98.921, @now, @now),
('ดอยอินทนนท์', 'เชียงใหม่', 'North', 'อุทยาน', 'ยอดดอยสูงสุดของไทย อากาศเย็นตลอดปี น้ำตกหลายแห่ง', 'https://picsum.photos/seed/inthanon/800/600', 4.9, 18.588, 98.487, @now, @now),
('อุทยานประวัติศาสตร์สุโขทัย', 'สุโขทัย', 'North', 'ประวัติศาสตร์', 'นครเก่าสุโขทัย มรดกโลก วัดวาและโบราณสถานมากมาย', 'https://picsum.photos/seed/sukhothai/800/600', 4.7, 17.021, 99.706, @now, @now),
('อยุธยา โบราณสถาน', 'พระนครศรีอยุธยา', 'Central', 'ประวัติศาสตร์', 'อุทยานประวัติศาสตร์ฯ มรดกโลก ใกล้กรุงเทพ เดินทางสะดวก', 'https://picsum.photos/seed/ayutthaya/800/600', 4.7, 14.355, 100.566, @now, @now),
('เกาะช้าง', 'ตราด', 'East', 'ทะเล/เกาะ', 'เกาะใหญ่ น้ำทะเลสวย หาดยาว ดำน้ำ เที่ยวน้ำตก', 'https://picsum.photos/seed/kohchang/800/600', 4.6, 12.048, 102.318, @now, @now),
('เกาะเสม็ด', 'ระยอง', 'East', 'ทะเล/เกาะ', 'หาดทรายขาว น้ำใส ที่พัก ร้านอาหารครบ', 'https://picsum.photos/seed/samet/800/600', 4.5, 12.565, 101.454, @now, @now),
('หัวหิน', 'ประจวบคีรีขันธ์', 'West', 'ทะเล/ชายหาด', 'เมืองท่องเที่ยวชายทะเลครบวงจร ครอบครัวคู่รักไปได้', 'https://picsum.photos/seed/huahin/800/600', 4.4, 12.570, 99.958, @now, @now),
('เขาใหญ่', 'นครราชสีมา', 'Northeast', 'อุทยาน', 'ธรรมชาติป่าเขา สัตว์ป่า เส้นทางเดินป่า น้ำตก', 'https://picsum.photos/seed/khaoyai/800/600', 4.8, 14.438, 101.372, @now, @now),
('หาดพัทยา', 'ชลบุรี', 'East', 'ทะเล/ชายหาด', 'แหล่งท่องเที่ยวติดทะเล กิจกรรมหลากหลาย', 'https://picsum.photos/seed/pattaya/800/600', 4.3, 12.923, 100.883, @now, @now),
('เกาะพีพี', 'กระบี่', 'South', 'ทะเล/เกาะ', 'ชื่อดังระดับโลก น้ำใส ภูเขาหินปูน ดำน้ำงาม', 'https://picsum.photos/seed/phiphi/800/600', 4.9, 7.740, 98.776, @now, @now),
('ภูเขาหญ้าเขาคา', 'ระนอง', 'South', 'ภูเขา', 'เนินหญ้าสีทองตามฤดูกาล ถ่ายรูปสวย', 'https://picsum.photos/seed/ranonghill/800/600', 4.4, 9.959, 98.633, @now, @now),
('สะพานมอญ', 'กาญจนบุรี', 'West', 'วัฒนธรรม', 'สะพานไม้ยาว บรรยากาศชุมชนสังขละบุรี', 'https://picsum.photos/seed/monbridge/800/600', 4.6, 15.151, 98.456, @now, @now);
