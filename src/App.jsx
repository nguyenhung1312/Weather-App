// ======= Thành phần chính của ứng dụng =======

import { useState } from "react";
import "./styles/App.css";
import SearchBox from "./components/SearchBox";
import WeatherCard from "./components/WeatherCard";
import { fetchWeather } from "./api/weatherApi";

function App() {
  // useState để lưu thông tin thời tiết sau khi gọi API
  const [weather, setWeather] = useState(null);

  // useState để lưu thông báo lỗi (nếu có)
  const [error, setError] = useState("");

  // Hàm xử lý khi người dùng nhập thành phố và tìm kiếm
  const handleSearch = async (city) => {
    try {
      setError(""); // Xóa lỗi cũ
      const data = await fetchWeather(city); // Gọi hàm lấy dữ liệu API
      setWeather(data); // Lưu dữ liệu để hiển thị
    } catch (err) {
      setWeather(null); // Xóa dữ liệu cũ nếu lỗi
      setError(err.message); // Hiển thị lỗi ra màn hình
    }
  };

  return (
    <div className="app-container">
      <h1>🌦 Weather App by Hưng</h1>

      {/* Ô nhập tên thành phố */}
      <SearchBox onSearch={handleSearch} />

      {/* Hiển thị thông báo lỗi nếu có */}
      {error && <p className="error">{error}</p>}

      {/* Hiển thị thẻ thời tiết nếu có dữ liệu */}
      <WeatherCard weather={weather} />
    </div>
  );
}

export default App;
