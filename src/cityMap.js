// src/cityMap.js
import removeAccents from "remove-accents";

// Danh sách đầy đủ các thành phố Việt Nam (có thể mở rộng thêm)
const citiesVI = [
  "Hà Nội",
  "Hồ Chí Minh",
  "Đà Nẵng",
  "Hải Phòng",
  "Cần Thơ",
  "Nha Trang",
  "Huế",
  "Vũng Tàu",
  "Bình Dương",
  "Đồng Nai",
  "Thanh Hóa",
  "Quảng Ninh",
  "Thái Nguyên",
  "Bắc Ninh",
  "Nam Định",
  "Vinh",
  "Buôn Ma Thuột",
  "Phan Thiết",
  "Mỹ Tho",
  "Rạch Giá",
  "Sóc Trăng",
  "Cà Mau",
  "Long Xuyên",
];

const citiesEN = [
  "Hanoi",
  "Ho Chi Minh City",
  "Da Nang",
  "Hai Phong",
  "Can Tho",
  "Nha Trang",
  "Hue",
  "Vung Tau",
  "Binh Duong",
  "Dong Nai",
  "Thanh Hoa",
  "Quang Ninh",
  "Thai Nguyen",
  "Bac Ninh",
  "Nam Dinh",
  "Vinh",
  "Buon Ma Thuot",
  "Phan Thiet",
  "My Tho",
  "Rach Gia",
  "Soc Trang",
  "Ca Mau",
  "Long Xuyen",
];

// Tạo map từ tên đã bỏ dấu và viết thường
export const cityMap = {};
citiesVI.forEach((cityVI, i) => {
  const key = removeAccents(cityVI).toLowerCase();
  cityMap[key] = citiesEN[i];
});
