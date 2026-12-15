Link ứng dụng Expo

https://snack.expo.dev/@trangiabao/-travellingapp

App.js

Nội dung:

`App.js` là file chính của ứng dụng, chứa hệ thống điều hướng và kết nối các màn hình.

**Vai trò:**

- Khởi tạo `NavigationContainer`.
- Tạo `Stack Navigation`.
- Tạo `Tab Navigation`.
- Tạo `Drawer Navigation`.
- Kết nối các Screen với nhau.
- Quản lý cấu trúc điều hướng của toàn bộ ứng dụng.

```
import React from 'react';
import { Text } from 'react-native';

import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createDrawerNavigator } from '@react-navigation/drawer';

import HomeScreen from './screens/HomeScreen';
import FavoriteScreen from './screens/FavoriteScreen';
import ProfileScreen from './screens/ProfileScreen';
import DetailScreen from './screens/DetailScreen';
import AboutScreen from './screens/AboutScreen';
import SettingsScreen from './screens/SettingsScreen';
import ContactScreen from './screens/ContactScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();
const Drawer = createDrawerNavigator();

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#2563EB',
        tabBarInactiveTintColor: '#777',
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '600',
        },
        tabBarStyle: {
          height: 65,
          paddingBottom: 8,
          paddingTop: 5,
        },
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          title: 'Trang chủ',
          tabBarIcon: () => <Text>🏠</Text>,
        }}
      />

      <Tab.Screen
        name="Favorites"
        component={FavoriteScreen}
        options={{
          title: 'Yêu thích',
          tabBarIcon: () => <Text>❤️</Text>,
        }}
      />

      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          title: 'Cá nhân',
          tabBarIcon: () => <Text>👤</Text>,
        }}
      />
    </Tab.Navigator>
  );
}

function MainDrawer() {
  return (
    <Drawer.Navigator
      initialRouteName="Trang chủ"
      screenOptions={{
        headerShown: false,
        drawerActiveTintColor: '#2563EB',
        drawerLabelStyle: {
          fontSize: 15,
        },
      }}
    >
      <Drawer.Screen
        name="Trang chủ"
        component={MainTabs}
        options={{
          drawerIcon: () => <Text>🏠</Text>,
        }}
      />

      <Drawer.Screen
        name="Giới thiệu"
        component={AboutScreen}
        options={{
          drawerIcon: () => <Text>ℹ️</Text>,
        }}
      />

      <Drawer.Screen
        name="Cài đặt"
        component={SettingsScreen}
        options={{
          drawerIcon: () => <Text>⚙️</Text>,
        }}
      />

      <Drawer.Screen
        name="Liên hệ"
        component={ContactScreen}
        options={{
          drawerIcon: () => <Text>📞</Text>,
        }}
      />
    </Drawer.Navigator>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Main"
        screenOptions={{
          headerShown: false,
        }}
      >
        <Stack.Screen
          name="Main"
          component={MainDrawer}
        />

        <Stack.Screen
          name="Chi tiết"
          component={DetailScreen}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
```

---

## HomeScreen.js

**Nội dung:**

Trang chủ của TravellingApp, hiển thị banner du lịch, danh mục và danh sách các địa điểm nổi bật.

**Vai trò:**

- Là màn hình chính của ứng dụng.
- Hiển thị banner du lịch.
- Hiển thị ít nhất 6 địa điểm.
- Sử dụng `FlatList` để hiển thị danh sách.
- Sử dụng `DestinationCard` để hiển thị từng địa điểm.
- Cho phép người dùng nhấn vào địa điểm để xem chi tiết.

```
import React from 'react';

import {
  View,
  Text,
  Image,
  FlatList,
  ScrollView,
  StyleSheet,
} from 'react-native';

import TravelHeader from '../components/TravelHeader';
import DestinationCard from '../components/DestinationCard';
import CategoryList from '../components/CategoryList';

const destinations = [
  {
    id: '1',
    name: 'Nha Trang',
    location: 'Khánh Hòa',
    category: 'Biển',
    image:
      'https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?w=800',
  },

  {
    id: '2',
    name: 'Đà Lạt',
    location: 'Lâm Đồng',
    category: 'Núi',
    image:
      'https://images.unsplash.com/photo-1577717903315-1691ae25ab3f?w=800',
  },

  {
    id: '3',
    name: 'Đà Nẵng',
    location: 'Đà Nẵng',
    category: 'Biển',
    image:
      'https://images.unsplash.com/photo-1528127269322-539801943592?w=800',
  },

  {
    id: '4',
    name: 'Hội An',
    location: 'Quảng Nam',
    category: 'Văn hóa',
    image:
      'https://images.unsplash.com/photo-1528181304800-259b08848526?w=800',
  },

  {
    id: '5',
    name: 'Hạ Long',
    location: 'Quảng Ninh',
    category: 'Biển',
    image:
      'https://images.unsplash.com/photo-1528127269322-539801943592?w=800',
  },

  {
    id: '6',
    name: 'Sa Pa',
    location: 'Lào Cai',
    category: 'Núi',
    image:
      'https://images.unsplash.com/photo-1577717903315-1691ae25ab3f?w=800',
  },
];

export default function HomeScreen({ navigation }) {
  const openDetail = (item) => {
    navigation
      .getParent()
      ?.getParent()
      ?.navigate('Detail', {
        destination: item,
      });
  };

  const openDrawer = () => {
    navigation.getParent()?.getParent()?.openDrawer();
  };

  return (
    <ScrollView style={styles.container}>
      <TravelHeader
        title="TravellingApp"
        subtitle="Khám phá Việt Nam"
        onMenu={openDrawer}
      />

      <View style={styles.banner}>
        <Image
          source={{
            uri: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=1000',
          }}
          style={styles.bannerImage}
        />

        <View style={styles.overlay}>
          <Text style={styles.bannerTitle}>
            Khám phá Việt Nam
          </Text>

          <Text style={styles.bannerText}>
            Những hành trình tuyệt vời đang chờ bạn
          </Text>
        </View>
      </View>

      <Text style={styles.heading}>
        Danh mục
      </Text>

      <CategoryList />

      <Text style={styles.heading}>
        Địa điểm nổi bật
      </Text>

      <FlatList
        data={destinations}
        keyExtractor={(item) => item.id}
        scrollEnabled={false}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <DestinationCard
            destination={item}
            onPress={() => openDetail(item)}
          />
        )}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F7FB',
  },

  banner: {
    height: 220,
    margin: 16,
    borderRadius: 20,
    overflow: 'hidden',
  },

  bannerImage: {
    width: '100%',
    height: '100%',
  },

  overlay: {
    position: 'absolute',
    left: 20,
    right: 20,
    bottom: 20,
  },

  bannerTitle: {
    color: '#FFFFFF',
    fontSize: 28,
    fontWeight: 'bold',
  },

  bannerText: {
    color: '#FFFFFF',
    fontSize: 14,
    marginTop: 6,
  },

  heading: {
    fontSize: 21,
    fontWeight: 'bold',
    color: '#172033',
    marginHorizontal: 16,
    marginTop: 8,
    marginBottom: 12,
  },

  list: {
    paddingHorizontal: 16,
    paddingBottom: 30,
  },
});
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


Kết quả hiển thị:

<img width="418" height="774" alt="image" src="https://github.com/user-attachments/assets/ebdb22ed-a162-4106-aa03-1ab50b1c3a5d" />

<img width="414" height="722" alt="image" src="https://github.com/user-attachments/assets/9f637fc9-6a13-46c6-8095-a5aefdf8d4d1" />

<img width="431" height="724" alt="image" src="https://github.com/user-attachments/assets/5f407524-2d9a-4ad7-9a98-4f831f9ae82b" />
