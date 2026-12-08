# CYBER MISSION – ỨNG DỤNG QUẢN LÝ NHIỆM VỤ CÁ NHÂN

## 1. Thông tin sinh viên

- Họ và tên: Trần Gia Bảo
- Môn học: Lập trình React Native
- Tên ứng dụng: CYBER MISSION
- Môi trường phát triển: Expo Snack

## 2. Giới thiệu ứng dụng

CYBER MISSION là ứng dụng quản lý nhiệm vụ cá nhân được xây dựng bằng React Native. Ứng dụng cho phép người dùng nhập, lưu và xóa nhiệm vụ hoặc mục tiêu học tập hằng ngày.

Giao diện được thiết kế theo phong cách Cyberpunk, sử dụng nền tối kết hợp màu xanh neon và vàng, tạo nên không gian làm việc hiện đại và mang dấu ấn cá nhân.

## 3. Các chức năng chính

- Nhập nội dung nhiệm vụ cá nhân.
- Lưu và hiển thị nội dung nhiệm vụ.
- Xóa nội dung đã nhập và đã lưu.
- Đếm số ký tự đang nhập.
- Hiển thị số lượng nhiệm vụ hiện tại.
- Kiểm tra nội dung rỗng và khoảng trắng.
- Không ghi đè dữ liệu cũ khi nội dung nhập không hợp lệ.
- Tự động ẩn bàn phím sau khi lưu thành công hoặc xóa dữ liệu.
- Hiển thị trạng thái lưu dữ liệu.

## 4. Công nghệ sử dụng

- React Native.
- JavaScript.
- Expo Snack.
- React Hooks – useState.
- StyleSheet.

Ứng dụng không yêu cầu cài đặt thêm thư viện bên ngoài.

## 5. Các component sử dụng

| Component | Chức năng |
|---|---|
| View | Tổ chức bố cục giao diện |
| Text | Hiển thị văn bản và trạng thái |
| TextInput | Nhập nội dung nhiệm vụ |
| TouchableOpacity | Tạo nút Lưu và Xóa |
| ScrollView | Cuộn nội dung màn hình |
| StyleSheet | Định dạng giao diện |
| StatusBar | Điều chỉnh thanh trạng thái |
| Keyboard | Điều khiển bàn phím |

## 6. Mã nguồn chức năng chính

### 6.1. Khai báo state

```jsx
const [noidung, setNoidung] = useState('');
const [ketqua, setKetqua] = useState('');
```

Hai state được sử dụng để quản lý nội dung đang nhập và nội dung đã lưu.

### 6.2. Chức năng lưu nhiệm vụ

```jsx
const luuNoiDung = () => {
  const text = noidung.trim();

  if (text !== '') {
    setKetqua(text);
    Keyboard.dismiss();
  }
};
```

Sử dụng trim() để loại bỏ khoảng trắng ở đầu và cuối nội dung. Chỉ lưu khi nội dung hợp lệ.

### 6.3. Chức năng xóa dữ liệu

```jsx
const xoaNoiDung = () => {
  setNoidung('');
  setKetqua('');
  Keyboard.dismiss();
};
```

Đưa ô nhập và kết quả về trạng thái ban đầu.

### 6.4. Đếm số ký tự

```jsx
<Text>{noidung.length} ký tự</Text>
```

Số ký tự được cập nhật tự động khi người dùng nhập nội dung.

### 6.5. Kiểm tra trạng thái lưu

```jsx
const daLuu = ketqua !== '';
```

Biến daLuu được sử dụng để thay đổi nội dung, màu sắc và trạng thái hiển thị trên giao diện.

## 7. Hình ảnh minh họa

### Ảnh 01 – Giao diện ban đầu



### Ảnh 02 – Nhập nhiệm vụ cá nhân



### Ảnh 03 – Lưu nhiệm vụ thành công



### Ảnh 04 – Kiểm tra nội dung rỗng



### Ảnh 05 – Kiểm tra nội dung chứa khoảng trắng



### Ảnh 06 – Xóa dữ liệu



## 8. Kiểm thử ứng dụng

| STT | Trường hợp kiểm thử | Kết quả mong đợi |
|---|---|---|
| 1 | Nhập nội dung hợp lệ và nhấn Lưu | Hiển thị nội dung đã lưu |
| 2 | Nhấn Lưu khi ô nhập rỗng | Không ghi đè nội dung cũ |
| 3 | Nhập toàn dấu cách | Không lưu nội dung |
| 4 | Nhấn Xóa dữ liệu | Xóa nội dung nhập và kết quả |
| 5 | Thay đổi nội dung nhập | Cập nhật số ký tự |
| 6 | Lưu nội dung hợp lệ | Hiển thị trạng thái SAVED |

## 9. Hướng dẫn chạy ứng dụng

1. Truy cập Expo Snack.
2. Mở mã nguồn ứng dụng.
3. Chọn Web, Android hoặc iOS.
4. Nhập nội dung nhiệm vụ.
5. Thực hiện các chức năng Lưu và Xóa.

## 10. Link ứng dụng

- Expo Snack: (https://snack.expo.dev/@trangiabao/tgb?utm_source=chatgpt.com)

## 11. Kết luận

CYBER MISSION vận dụng kiến thức React Native, useState, xử lý sự kiện và thiết kế giao diện để xây dựng ứng dụng quản lý nhiệm vụ cá nhân.

Ứng dụng có giao diện hiện đại, dễ sử dụng và đáp ứng các chức năng nhập, lưu, xóa và kiểm tra nội dung.

Dữ liệu hiện được quản lý bằng useState và chưa được lưu lâu dài khi khởi động lại ứng dụng.

---

**CYBER MISSION | Trần Gia Bảo | React Native**
