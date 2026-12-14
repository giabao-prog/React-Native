Link ứng dụng Expo

https://snack.expo.dev/@trangiabao/-travellingapp
# Nội dung và vai trò của từng phần

## 1. App.js

**Nội dung:**

`App.js` là file chính của ứng dụng, chứa hệ thống điều hướng và kết nối các màn hình.

**Vai trò:**

- Khởi tạo `NavigationContainer`.
- Tạo `Stack Navigation`.
- Tạo `Tab Navigation`.
- Tạo `Drawer Navigation`.
- Kết nối các Screen với nhau.
- Quản lý cấu trúc điều hướng của toàn bộ ứng dụng.

---

# 2. Screens

## 2.1. HomeScreen.js

**Nội dung:**

Trang chủ của TravellingApp, hiển thị banner du lịch, danh mục và danh sách các địa điểm nổi bật.

**Vai trò:**

- Là màn hình chính của ứng dụng.
- Hiển thị banner du lịch.
- Hiển thị ít nhất 6 địa điểm.
- Sử dụng `FlatList` để hiển thị danh sách.
- Sử dụng `DestinationCard` để hiển thị từng địa điểm.
- Cho phép người dùng nhấn vào địa điểm để xem chi tiết.

**Component sử dụng:**

```text
TravelHeader
CategoryList
DestinationCard
FlatList
```

---

## 2.2. FavoriteScreen.js

**Nội dung:**

Màn hình hiển thị danh sách những địa điểm du lịch được yêu thích.

**Vai trò:**

- Quản lý khu vực địa điểm yêu thích.
- Hiển thị danh sách bằng `FlatList`.
- Sử dụng `FavoriteCard`.
- Cho phép người dùng chọn địa điểm để xem chi tiết.

**Component sử dụng:**

```text
FavoriteCard
FlatList
```

---

## 2.3. ProfileScreen.js

**Nội dung:**

Màn hình thông tin cá nhân của người dùng.

**Vai trò:**

- Hiển thị avatar.
- Hiển thị họ tên.
- Hiển thị ngành học.
- Hiển thị lớp.
- Hiển thị thông tin ứng dụng.

**Component sử dụng:**

```text
ProfileInfo
```

---

## 2.4. DetailScreen.js

**Nội dung:**

Màn hình hiển thị thông tin chi tiết của địa điểm được chọn.

**Vai trò:**

- Hiển thị hình ảnh địa điểm.
- Hiển thị tên địa điểm.
- Hiển thị vị trí.
- Hiển thị danh mục.
- Hiển thị thông tin mô tả.
- Nhận dữ liệu từ `HomeScreen`.
- Sử dụng Stack Navigation để chuyển màn hình.

**Navigation Params:**

```js
navigation.navigate('Detail', {
  destination: item,
});
```

Dữ liệu được truyền từ màn hình danh sách sang màn hình chi tiết.

---

## 2.5. AboutScreen.js

**Nội dung:**

Màn hình giới thiệu về ứng dụng TravellingApp.

**Vai trò:**

- Giới thiệu mục đích của ứng dụng.
- Giới thiệu các chức năng chính.
- Hiển thị thông tin bài thực hành.

Màn hình được mở thông qua `Drawer Navigation`.

---

## 2.6. SettingsScreen.js

**Nội dung:**

Màn hình cài đặt ứng dụng.

**Vai trò:**

- Hiển thị các tùy chọn cài đặt.
- Tạo khu vực chức năng phụ cho ứng dụng.
- Được truy cập thông qua Drawer.

---

## 2.7. ContactScreen.js

**Nội dung:**

Màn hình thông tin liên hệ.

**Vai trò:**

- Hiển thị thông tin liên hệ.
- Hiển thị thông tin người thực hiện ứng dụng.
- Tạo chức năng liên hệ trong Drawer Navigation.

---

# 3. Components

## 3.1. TravelHeader.js

**Nội dung:**

Tạo phần Header ở đầu trang.

**Vai trò:**

- Hiển thị tên ứng dụng.
- Hiển thị tiêu đề phụ.
- Có nút mở Drawer.
- Giúp giao diện các màn hình thống nhất.

Ví dụ:

```js
<TravelHeader
  title="TravellingApp"
  subtitle="Khám phá Việt Nam"
  onMenu={openDrawer}
/>
```

---

## 3.2. DestinationCard.js

**Nội dung:**

Tạo một thẻ hiển thị thông tin của một địa điểm du lịch.

**Vai trò:**

- Hiển thị hình ảnh.
- Hiển thị tên địa điểm.
- Hiển thị vị trí.
- Hiển thị danh mục.
- Cho phép nhấn vào địa điểm.
- Nhận dữ liệu thông qua `props`.

Ví dụ:

```js
<DestinationCard
  destination={item}
  onPress={() => openDetail(item)}
/>
```

---

## 3.3. CategoryList.js

**Nội dung:**

Hiển thị danh sách các danh mục du lịch.

Ví dụ:

```text
Biển
Núi
Văn hóa
Thành phố
```

**Vai trò:**

- Phân loại các địa điểm du lịch.
- Giúp giao diện trang chủ sinh động hơn.
- Tạo khu vực danh mục riêng.

---

## 3.4. FavoriteCard.js

**Nội dung:**

Tạo thẻ hiển thị một địa điểm trong danh sách yêu thích.

**Vai trò:**

- Hiển thị hình ảnh địa điểm yêu thích.
- Hiển thị tên địa điểm.
- Hiển thị vị trí.
- Hiển thị danh mục.
- Cho phép nhấn để xem chi tiết.

Ví dụ:

```js
<FavoriteCard
  destination={item}
  onPress={() => openDetail(item)}
/>
```

---

## 3.5. ProfileInfo.js

**Nội dung:**

Tạo khu vực hiển thị thông tin cá nhân.

**Vai trò:**

- Hiển thị avatar.
- Hiển thị họ tên.
- Hiển thị ngành học.
- Hiển thị lớp.
- Tách phần thông tin cá nhân thành một component riêng.

---

# 4. Navigation

## 4.1. NavigationContainer

**Nội dung:**

```js
<NavigationContainer>
```

**Vai trò:**

Là thành phần bao bọc toàn bộ hệ thống Navigation của ứng dụng.

---

## 4.2. Tab Navigation

**Nội dung:**

```js
const Tab = createBottomTabNavigator();
```

**Vai trò:**

Tạo thanh điều hướng phía dưới để chuyển giữa 3 màn hình chính:

```text
Trang chủ
Yêu thích
Cá nhân
```

---

## 4.3. Drawer Navigation

**Nội dung:**

```js
const Drawer = createDrawerNavigator();
```

**Vai trò:**

Tạo menu bên cạnh ứng dụng.

Các chức năng:

```text
Giới thiệu
Cài đặt
Liên hệ
```

---

## 4.4. Stack Navigation

**Nội dung:**

```js
const Stack = createNativeStackNavigator();
```

**Vai trò:**

Quản lý việc chuyển đến màn hình chi tiết.

Ví dụ:

```text
Trang chủ
   ↓
Nhấn địa điểm
   ↓
Chi tiết địa điểm
```

---

# 5. Dữ liệu địa điểm

**Nội dung:**

Dữ liệu các địa điểm được lưu trong một mảng.

Ví dụ:

```js
const destinations = [
  {
    id: '1',
    name: 'Nha Trang',
    location: 'Khánh Hòa',
    category: 'Biển',
    image: 'URL hình ảnh',
  },
];
```

**Vai trò:**

- Lưu thông tin các địa điểm.
- Cung cấp dữ liệu cho `FlatList`.
- Truyền dữ liệu cho `DestinationCard`.
- Truyền dữ liệu sang `DetailScreen`.

Ứng dụng có ít nhất 6 địa điểm:

```text
Nha Trang
Đà Lạt
Đà Nẵng
Hội An
Hạ Long
Sa Pa
```

---

# 6. FlatList

**Nội dung:**

```js
<FlatList
  data={destinations}
  renderItem={({ item }) => (
    <DestinationCard destination={item} />
  )}
/>
```

**Vai trò:**

- Hiển thị danh sách địa điểm.
- Tự động lặp qua dữ liệu.
- Tạo giao diện danh sách dễ quản lý.
- Phù hợp với ứng dụng có nhiều dữ liệu.

---

# 7. Props

**Nội dung:**

Props được sử dụng để truyền dữ liệu từ component cha xuống component con.

Ví dụ:

```js
<DestinationCard
  destination={item}
  onPress={() => openDetail(item)}
/>
```

**Vai trò:**

- Truyền thông tin địa điểm.
- Truyền sự kiện nhấn.
- Giúp component có thể tái sử dụng.

---

# 8. Navigation Params

**Nội dung:**

```js
navigation.navigate('Detail', {
  destination: item,
});
```

**Vai trò:**

Truyền thông tin của địa điểm được chọn từ `HomeScreen` sang `DetailScreen`.

---

# 9. Image

**Nội dung:**

```js
<Image
  source={{ uri: destination.image }}
  style={styles.image}
/>
```

**Vai trò:**

Hiển thị hình ảnh của các địa điểm du lịch và banner.

---

# 10. TouchableOpacity

**Nội dung:**

```js
<TouchableOpacity
  onPress={onPress}
>
```

**Vai trò:**

- Tạo nút hoặc khu vực có thể nhấn.
- Xử lý sự kiện khi người dùng chọn địa điểm.
- Chuyển sang màn hình chi tiết.

---

# 11. Flexbox

**Nội dung:**

```js
bottom: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'center',
}
```

**Vai trò:**

- Sắp xếp các thành phần giao diện.
- Căn chỉnh nội dung theo hàng hoặc cột.
- Tạo bố cục responsive.
- Được sử dụng nhiều trong các Card và Header.

---

# 12. ScrollView

**Nội dung:**

```js
<ScrollView>
  ...
</ScrollView>
```

**Vai trò:**

Cho phép người dùng cuộn nội dung trên màn hình khi nội dung dài hơn kích thước thiết bị.

---

# 13. StyleSheet

**Nội dung:**

```js
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F7FB',
  },
});
```

**Vai trò:**

- Tạo giao diện cho ứng dụng.
- Quản lý màu sắc.
- Quản lý kích thước.
- Quản lý khoảng cách.
- Tạo giao diện thống nhất cho các component.

---

# 14. Tổng kết vai trò

| Thành phần | Vai trò |
|---|---|
| `App.js` | Quản lý hệ thống Navigation |
| `HomeScreen` | Trang chủ và danh sách địa điểm |
| `FavoriteScreen` | Danh sách yêu thích |
| `ProfileScreen` | Thông tin cá nhân |
| `DetailScreen` | Chi tiết địa điểm |
| `AboutScreen` | Giới thiệu ứng dụng |
| `SettingsScreen` | Cài đặt |
| `ContactScreen` | Liên hệ |
| `TravelHeader` | Header ứng dụng |
| `DestinationCard` | Hiển thị địa điểm |
| `CategoryList` | Hiển thị danh mục |
| `FavoriteCard` | Hiển thị địa điểm yêu thích |
| `ProfileInfo` | Hiển thị thông tin cá nhân |
| `FlatList` | Hiển thị danh sách |
| `Props` | Truyền dữ liệu giữa component |
| `Tab Navigation` | Chuyển 3 màn hình chính |
| `Drawer Navigation` | Mở chức năng phụ |
| `Stack Navigation` | Chuyển sang trang chi tiết |
| `Flexbox` | Bố trí giao diện |
| `StyleSheet` | Thiết kế giao diện |
| `Navigation Params` | Truyền dữ liệu giữa màn hình |

Kết quả hiển thị:

<img width="418" height="774" alt="image" src="https://github.com/user-attachments/assets/ebdb22ed-a162-4106-aa03-1ab50b1c3a5d" />

<img width="414" height="722" alt="image" src="https://github.com/user-attachments/assets/9f637fc9-6a13-46c6-8095-a5aefdf8d4d1" />

<img width="431" height="724" alt="image" src="https://github.com/user-attachments/assets/5f407524-2d9a-4ad7-9a98-4f831f9ae82b" />
