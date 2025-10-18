// ======= Ô nhập tên thành phố =======

import { useState } from "react";

function SearchBox({ onSearch }) {
  // useState để lưu tên thành phố người dùng nhập vào
  const [city, setCity] = useState("");

  // Hàm xử lý khi người dùng nhấn Enter hoặc nút "Tìm kiếm"
  const handleSubmit = (e) => {
    e.preventDefault(); // Ngăn load lại trang mặc định của form
    if (city.trim()) {
      // Gọi hàm onSearch được truyền từ App.jsx để tìm thời tiết
      onSearch(city);
      setCity(""); // Reset lại ô input sau khi tìm
    }
  };

  return (
    <form onSubmit={handleSubmit} className="search-box">
      <input
        type="text"
        placeholder="Nhập tên thành phố..."
        value={city}
        onChange={(e) => setCity(e.target.value)} // Cập nhật giá trị city theo input
      />
      <button type="submit">Tìm kiếm</button>
    </form>
  );
}

export default SearchBox;
