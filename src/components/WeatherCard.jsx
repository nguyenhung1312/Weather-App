// src/components/WeatherCard.jsx

import dayjs from "dayjs";         // thư viện xử lý ngày tháng
import "dayjs/locale/vi";          // thiết lập locale Việt
dayjs.locale("vi");

/**
 * Component hiển thị thông tin thời tiết
 * @param {Object} weather - dữ liệu weather trả về từ OpenWeatherMap
 */
function WeatherCard({ weather }) {
  if (!weather) return null; // Nếu chưa có dữ liệu, không render gì

  // Destructure dữ liệu cần thiết
  const { name, main, weather: info, wind, visibility } = weather;

  // Link icon thời tiết từ OpenWeatherMap
  const icon = `https://openweathermap.org/img/wn/${info[0].icon}@2x.png`;

  // Các thông số cơ bản
  const temp = Math.round(main.temp);                  // nhiệt độ hiện tại
  const feels_like = Math.round(main.feels_like);     // nhiệt độ cảm nhận
  const humidity = main.humidity;                     // độ ẩm %
  const pressure = main.pressure;                     // áp suất hPa
  const dew_point = Math.round(main.temp - ((100 - humidity)/5)); // điểm sương approx
  const windSpeed = wind.speed;                       // vận tốc gió
  const windDeg = wind.deg;                           // hướng gió

  // ======= Ngày + giờ hiện tại =======
  const dateTimeString = dayjs().format("dddd, DD/MM/YYYY - HH:mm");

  /**
   * Chuyển độ gió sang hướng gió
   */
  const getWindDirection = (deg) => {
    const directions = ["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSW","SW","WSW","W","WNW","NW","NNW"];
    const index = Math.round(deg / 22.5) % 16;
    return directions[index];
  };

  return (
    <div className="weather-card">
      
      {/* Tên thành phố và ngày giờ */}
     <div className="city-header">
        <h2>{name}</h2>
        <p>{dateTimeString}</p> {/* Hiển thị: Thứ Sáu, 18/10/2025 - 22:35 */}
    </div>

      {/* Icon thời tiết + Nhiệt độ lớn */}
      <div className="temp-section">
        <img src={icon} alt={info[0].description} />  
        <span className="temperature">{temp}°C</span>  
      </div>

      {/* Thông tin chi tiết thời tiết */}
      <div className="details">
        <p>Cảm giác như: {feels_like}°C. {info[0].description.charAt(0).toUpperCase() + info[0].description.slice(1)}.</p>
        <p>Gió: {windSpeed} m/s {getWindDirection(windDeg)}</p>
        <p>Áp suất: {pressure} hPa</p>
        <p>Độ ẩm: {humidity}%</p>
        <p>Tia UV: 0</p>
        <p>Điểm sương: {dew_point}°C</p>
        <p>Tầm nhìn: {(visibility/1000).toFixed(1)} km</p>
      </div>
    </div>
  );
}

export default WeatherCard;
