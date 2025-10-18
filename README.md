# 🌦 Weather App

**Weather App** là ứng dụng web React hiển thị **thời tiết hiện tại** cho các thành phố Việt Nam.  
Ứng dụng hỗ trợ nhập **tên thành phố bằng tiếng Việt**, tự động map sang tiếng Anh để gọi API.

---

## ⚡ Tính năng chính

- Nhập tên thành phố bằng tiếng Việt (Ví dụ: "Hà Nội", "Hồ Chí Minh") → tự động map sang tiếng Anh.  
- Hiển thị **thời tiết hiện tại** với:
  - Nhiệt độ hiện tại (làm điểm nhấn lớn trên UI)  
  - Cảm giác như (feels like), mô tả thời tiết  
  - Gió (tốc độ + hướng), áp suất, độ ẩm, điểm sương, tầm nhìn, UV  
- Hiển thị **icon thời tiết** đẹp mắt, trực quan.  
- Hiển thị **ngày + giờ hiện tại**.  
- Giao diện responsive, dễ nhìn và thân thiện với người dùng.

---

## 🛠 Công nghệ sử dụng

- **React** (function component + hooks)  
- **JavaScript (ES6)**  
- **OpenWeatherMap API**  
- **dayjs**: xử lý ngày giờ, locale Việt  
- **remove-accents**: loại bỏ dấu tiếng Việt để map tên thành phố  
- **CSS**: layout trái/phải, card thời tiết đẹp, highlight nhiệt độ  

---

## 🔧 Hướng dẫn cài đặt & chạy

1. Clone project:

```bash
git clone https://github.com/<username>/weather-app.git
cd weather-app 
```

2. Cài đặt dependencies:
```bash
npm install
```

3. Cấu hình API key:
Tạo file src/config.js với nội dung:
```bash
export const API_KEY = "YOUR_OPENWEATHERMAP_API_KEY";
export const BASE_URL = "https://api.openweathermap.org/data/2.5/weather";
```

4. Chạy project:
```bash
npm start
```
Mở trình duyệt tại http://localhost:3000.

---

📸 Giao diện demo

WeatherCard (Thời tiết hiện tại)
```bash
Hà Nội
Wed, 18/10/2025 - 14:35
[icon thời tiết]
25°C
Cảm giác như 24°C. Trời có mây.
Gió: 4.1 m/s SE
Áp suất: 1020 hPa
Độ ẩm: 62%
Điểm sương: 19°C
Tầm nhìn: 10.0 km
```

---

💻 Cấu trúc project
```bash
weather-app/
├─ src/
│  ├─ api/
│  │  └─ weatherApi.js       # logic gọi OpenWeatherMap API
│  ├─ components/
│  │  ├─ SearchBox.jsx       # ô nhập tên thành phố
│  │  ├─ WeatherCard.jsx     # hiển thị weather hiện tại
│  ├─ styles/
│  │  └─ App.css             # CSS layout + style
│  ├─ App.jsx                 # component chính
│  └─ config.js               # chứa API_KEY + BASE_URL
├─ package.json
└─ README.md
```

---

📝 Ghi chú

Đây là project demo React app, dùng để portfolio / CV.

Có thể mở rộng: hiển thị forecast nhiều ngày, background thay đổi theo thời tiết, theme sáng/tối, v.v.