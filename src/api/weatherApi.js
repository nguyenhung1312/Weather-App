// src/api/weatherApi.js
import removeAccents from "remove-accents";
import { cityMap } from "../cityMap";  // import cityMap
import { API_KEY, BASE_URL } from "../config";

// Hàm bất đồng bộ để gọi API thời tiết
export const fetchWeather = async (cityName) => {
  try {
    // Chuẩn hóa tên thành phố: bỏ dấu, lowercase
    const key = removeAccents(cityName.trim()).toLowerCase();

    // Map sang tên tiếng Anh nếu có
    const city = cityMap[key] || cityName.trim();

    // Gọi API OpenWeatherMap
    const response = await fetch(
      `${BASE_URL}?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric&lang=vi`
    );

    if (!response.ok) throw new Error("Không tìm thấy thành phố!");

    // Chuyển dữ liệu JSON
    const data = await response.json();
    return data;
  } catch (error) {
    throw error;
  }
};
