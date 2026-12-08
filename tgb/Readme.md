
# REACT NATIVE PRE-TEST – CYBER MISSION

## 1. Thông tin sinh viên

- Họ và tên: Trần Gia Bảo
- Môn học: Lập trình React Native
- Bài toán: Ghi nhớ nhanh
- Tên ứng dụng: CYBER MISSION
- Môi trường thực hiện: Expo Snack

## 2. Giới thiệu ứng dụng

CYBER MISSION là ứng dụng giúp người dùng nhập và lưu nội dung nhiệm vụ cá nhân. Giao diện được thiết kế theo phong cách Cyberpunk với nền tối, màu xanh neon và bảng điều khiển hiện đại.

## 3. Chức năng ứng dụng

- Nhập nội dung thông qua TextInput.
- Sử dụng useState để quản lý dữ liệu.
- Lưu và hiển thị nội dung đã nhập.
- Sử dụng trim() để loại bỏ khoảng trắng đầu và cuối.
- Không ghi đè kết quả cũ khi nội dung không hợp lệ.
- Xóa nội dung nhập và kết quả đã lưu.
- Đếm số ký tự tự động.
- Hiển thị trạng thái SAVED và EMPTY.

## 4. Hướng dẫn chạy ứng dụng

1. Truy cập https://snack.expo.dev/
2. Mở ứng dụng CYBER MISSION.
3. Chọn môi trường Web hoặc Android.
4. Nhập nội dung vào ô MISSION INPUT.
5. Nhấn Lưu nhiệm vụ để lưu nội dung.
6. Nhấn Xóa dữ liệu để trở về trạng thái ban đầu.

Ứng dụng không cần cài đặt thêm thư viện, API hoặc cơ sở dữ liệu.

## 5. Link Expo Snack

https://snack.expo.dev/@trangiabao/cyber-misson

## 6. Kết quả kiểm thử

| Mã | Nội dung kiểm thử | Kết quả |
|---|---|---|
| T1 | Lưu nội dung hợp lệ | Đạt |
| T2 | Lưu khi ô nhập rỗng | Đạt |
| T3 | Lưu nội dung chỉ có khoảng trắng | Đạt |
| T4 | Xóa nội dung và kết quả | Đạt |

Tổng kết: 4/4 ca kiểm thử đạt.

## 7. Hình ảnh chạy thử

### Ảnh 01 – Kết quả Lưu

Sau khi nhập nội dung và nhấn Lưu nhiệm vụ, ứng dụng hiển thị nội dung đã lưu trong vùng kết quả, trạng thái chuyển sang SAVED.

![Kết quả lưu nội dung](evidence/KetQua_Luu.png)

### Ảnh 02 – Kết quả Xóa

Sau khi nhấn Xóa dữ liệu, ô nhập trở về 0 ký tự, nội dung đã lưu được xóa và trạng thái chuyển sang EMPTY.

![Kết quả xóa nội dung](evidence/KetQua_Xoa.png)

## 8. Cấu trúc repository

```text
react-native-pretest/
├── App.js
├── TRA_LOI.md
├── README.md
└── evidence/
    ├── KetQua_Luu.png
    └── KetQua_Xoa.png
```

Trong đó:

- App.js: Mã nguồn ứng dụng.
- TRA_LOI.md: Nội dung trả lời các phần của bài kiểm tra.
- README.md: Giới thiệu và hướng dẫn chạy ứng dụng.
- evidence: Thư mục chứa hình ảnh minh chứng.

## 9. Kết luận

Ứng dụng thực hiện các chức năng nhập, lưu, xóa và kiểm tra nội dung không hợp lệ. Dữ liệu được quản lý bằng useState trong phiên sử dụng hiện tại.

---

**Trần Gia Bảo | CYBER MISSION | React Native**
