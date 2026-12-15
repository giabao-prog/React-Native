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

## FavoriteScreen.js

**Nội dung:**

Màn hình hiển thị danh sách những địa điểm du lịch được yêu thích.

**Vai trò:**

- Quản lý khu vực địa điểm yêu thích.
- Hiển thị danh sách bằng `FlatList`.
- Sử dụng `FavoriteCard`.
- Cho phép người dùng chọn địa điểm để xem chi tiết.

```
import React from 'react';

import {
  View,
  Text,
  StyleSheet,
  FlatList,
} from 'react-native';

import TravelHeader from '../components/TravelHeader';
import FavoriteCard from '../components/FavoriteCard';

const favorites = [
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
    name: 'Hội An',
    location: 'Quảng Nam',
    category: 'Văn hóa',
    image:
      'https://images.unsplash.com/photo-1528181304800-259b08848526?w=800',
  },
];

export default function FavoriteScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <TravelHeader
        title="Yêu thích"
        subtitle="Địa điểm đã lưu"
        onMenu={() => navigation.getParent()?.getParent()?.openDrawer()}
      />

      <FlatList
        data={favorites}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <FavoriteCard
            destination={item}
            onPress={() =>
              navigation
                .getParent()
                ?.getParent()
                ?.navigate('Chi tiết', {
                  destination: item,
                })
            }
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FB',
  },

  list: {
    padding: 16,
  },
});
```

---

## ProfileScreen.js

**Nội dung:**

Màn hình thông tin cá nhân của người dùng.

**Vai trò:**

- Hiển thị avatar.
- Hiển thị họ tên.
- Hiển thị ngành học.
- Hiển thị lớp.
- Hiển thị thông tin ứng dụng.

```
import React from 'react';

import {
  View,
  Text,
  StyleSheet,
  ScrollView,
} from 'react-native';

import TravelHeader from '../components/TravelHeader';
import ProfileInfo from '../components/ProfileInfo';

export default function ProfileScreen({ navigation }) {
  return (
    <ScrollView style={styles.container}>
      <TravelHeader
        title="Cá nhân"
        subtitle="Thông tin người dùng"
        onMenu={() => navigation.getParent()?.getParent()?.openDrawer()}
      />

      <ProfileInfo
        name="Trần Gia Bảo"
        major="Công nghệ thông tin"
        className="CĐ-CNTT18A06"
      />

      <View style={styles.card}>
        <Text style={styles.title}>
          Thông tin ứng dụng
        </Text>

        <Text style={styles.text}>
          Tên ứng dụng: TravellingApp
        </Text>

        <Text style={styles.text}>
          Phiên bản: 1.0
        </Text>

        <Text style={styles.text}>
          Chủ đề: Du lịch Việt Nam
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FB',
  },

  card: {
    backgroundColor: '#FFFFFF',
    margin: 16,
    padding: 20,
    borderRadius: 18,
  },

  title: {
    fontSize: 19,
    fontWeight: 'bold',
    marginBottom: 12,
  },

  text: {
    fontSize: 15,
    color: '#555',
    marginVertical: 7,
  },
});
```

---

## DetailScreen.js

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

```
import React from 'react';

import {
  View,
  Text,
  Image,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';

export default function DetailScreen({
  route,
  navigation,
}) {
  const { destination } = route.params;

  return (
    <ScrollView style={styles.container}>
      <Image
        source={{ uri: destination.image }}
        style={styles.image}
      />

      <View style={styles.content}>
        <Text style={styles.name}>
          {destination.name}
        </Text>

        <Text style={styles.location}>
          📍 {destination.location}
        </Text>

        <View style={styles.category}>
          <Text style={styles.categoryText}>
            {destination.category}
          </Text>
        </View>

        <Text style={styles.heading}>
          Giới thiệu
        </Text>

        <Text style={styles.description}>
          {destination.name} là một địa điểm du lịch nổi
          tiếng tại Việt Nam. Đây là nơi phù hợp để tham
          quan, nghỉ dưỡng và khám phá những nét đẹp đặc
          trưng của địa phương.
        </Text>

        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.buttonText}>
            Quay lại
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },

  image: {
    width: '100%',
    height: 300,
  },

  content: {
    padding: 20,
  },

  name: {
    fontSize: 30,
    fontWeight: 'bold',
  },

  location: {
    color: '#777',
    marginTop: 8,
  },

  category: {
    alignSelf: 'flex-start',
    backgroundColor: '#E5F0FF',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    marginTop: 15,
  },

  categoryText: {
    color: '#2563EB',
    fontWeight: 'bold',
  },

  heading: {
    fontSize: 21,
    fontWeight: 'bold',
    marginTop: 25,
  },

  description: {
    fontSize: 16,
    lineHeight: 26,
    color: '#555',
    marginTop: 10,
  },

  button: {
    backgroundColor: '#2563EB',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 25,
  },

  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
```

Dữ liệu được truyền từ màn hình danh sách sang màn hình chi tiết.

---

## AboutScreen.js

**Nội dung:**

Màn hình giới thiệu về ứng dụng TravellingApp.

**Vai trò:**

- Giới thiệu mục đích của ứng dụng.
- Giới thiệu các chức năng chính.
- Hiển thị thông tin bài thực hành.

Màn hình được mở thông qua `Drawer Navigation`.

```
import React from 'react';

import {
  View,
  Text,
  StyleSheet,
} from 'react-native';

export default function AboutScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.icon}>🌏</Text>

      <Text style={styles.title}>
        TravellingApp
      </Text>

      <Text style={styles.text}>
        Ứng dụng hỗ trợ khám phá các địa điểm du lịch
        nổi tiếng tại Việt Nam.
      </Text>

      <Text style={styles.text}>
        Ứng dụng được xây dựng bằng React Native.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 25,
    backgroundColor: '#F5F7FB',
  },

  icon: {
    fontSize: 60,
  },

  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginVertical: 15,
  },

  text: {
    textAlign: 'center',
    fontSize: 16,
    lineHeight: 25,
    color: '#555',
    marginBottom: 12,
  },
});
```

---

## SettingsScreen.js

**Nội dung:**

Màn hình cài đặt ứng dụng.

**Vai trò:**

- Hiển thị các tùy chọn cài đặt.
- Tạo khu vực chức năng phụ cho ứng dụng.
- Được truy cập thông qua Drawer.

```
import React from 'react';

import {
  View,
  Text,
  StyleSheet,
} from 'react-native';

export default function SettingsScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Cài đặt
      </Text>

      <View style={styles.item}>
        <Text>🔔 Thông báo</Text>
        <Text style={styles.blue}>Bật</Text>
      </View>

      <View style={styles.item}>
        <Text>🌐 Ngôn ngữ</Text>
        <Text>Tiếng Việt</Text>
      </View>

      <View style={styles.item}>
        <Text>🌙 Chế độ tối</Text>
        <Text style={styles.gray}>Tắt</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#F5F7FB',
  },

  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20,
  },

  item: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    marginBottom: 10,
    borderRadius: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  blue: {
    color: '#2563EB',
  },

  gray: {
    color: '#777',
  },
});
```

---

## ContactScreen.js

**Nội dung:**

Màn hình thông tin liên hệ.

**Vai trò:**

- Hiển thị thông tin liên hệ.
- Hiển thị thông tin người thực hiện ứng dụng.
- Tạo chức năng liên hệ trong Drawer Navigation.

```
import React from 'react';

import {
  View,
  Text,
  StyleSheet,
} from 'react-native';

export default function ContactScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.icon}>
        📞
      </Text>

      <Text style={styles.title}>
        Liên hệ
      </Text>

      <Text style={styles.text}>
        Email: travellingapp@gmail.com
      </Text>

      <Text style={styles.text}>
        Điện thoại: 0123 456 789
      </Text>

      <Text style={styles.text}>
        Địa chỉ: Nha Trang, Khánh Hòa
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F5F7FB',
    padding: 20,
  },

  icon: {
    fontSize: 55,
  },

  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginVertical: 15,
  },

  text: {
    fontSize: 16,
    color: '#555',
    marginVertical: 7,
  },
});
```

---

## TravelHeader.js

**Nội dung:**

Tạo phần Header ở đầu trang.

**Vai trò:**

- Hiển thị tên ứng dụng.
- Hiển thị tiêu đề phụ.
- Có nút mở Drawer.
- Giúp giao diện các màn hình thống nhất.

```
import React from 'react';

import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

export default function TravelHeader({
  title,
  subtitle,
  onMenu,
}) {
  return (
    <View style={styles.header}>
      <TouchableOpacity
        style={styles.menu}
        onPress={onMenu}
      >
        <Text style={styles.menuText}>☰</Text>
      </TouchableOpacity>

      <View style={styles.middle}>
        <Text style={styles.title}>
          {title}
        </Text>

        <Text style={styles.subtitle}>
          {subtitle}
        </Text>
      </View>

      <View style={styles.logo}>
        <Text style={styles.logoText}>
          T
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 13,
    backgroundColor: '#FFFFFF',
  },

  menu: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: '#EAF2FF',
    alignItems: 'center',
    justifyContent: 'center',
  },

  menuText: {
    fontSize: 23,
    color: '#0B63F6',
  },

  middle: {
    flex: 1,
    marginLeft: 12,
  },

  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#172033',
  },

  subtitle: {
    color: '#8A93A2',
    fontSize: 12,
    marginTop: 2,
  },

  logo: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#0B63F6',
    alignItems: 'center',
    justifyContent: 'center',
  },

  logoText: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
  },
});
```

---

## DestinationCard.js

**Nội dung:**

Tạo một thẻ hiển thị thông tin của một địa điểm du lịch.

**Vai trò:**

- Hiển thị hình ảnh.
- Hiển thị tên địa điểm.
- Hiển thị vị trí.
- Hiển thị danh mục.
- Cho phép nhấn vào địa điểm.
- Nhận dữ liệu thông qua `props`.

```
import React from 'react';

import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

export default function DestinationCard({ destination, onPress }) {
  if (!destination) {
    return null;
  }

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <Image
        source={{ uri: destination.image }}
        style={styles.image}
      />

      <View style={styles.content}>
        <Text style={styles.name}>
          {destination.name}
        </Text>

        <Text style={styles.location}>
          📍 {destination.location}
        </Text>

        <View style={styles.bottom}>
          <View style={styles.category}>
            <Text style={styles.categoryText}>
              {destination.category}
            </Text>
          </View>

          <Text style={styles.detail}>
            Xem chi tiết →
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    overflow: 'hidden',
    marginBottom: 16,
    elevation: 3,
  },

  image: {
    width: '100%',
    height: 180,
  },

  content: {
    padding: 15,
  },

  name: {
    fontSize: 21,
    fontWeight: 'bold',
    color: '#172033',
  },

  location: {
    fontSize: 14,
    color: '#777777',
    marginTop: 6,
  },

  bottom: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 12,
  },

  category: {
    backgroundColor: '#E8F0FF',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
  },

  categoryText: {
    color: '#1769FF',
    fontWeight: 'bold',
    fontSize: 12,
  },

  detail: {
    color: '#1769FF',
    fontWeight: 'bold',
    fontSize: 13,
  },
});
```

---

## CategoryList.js

**Nội dung:**

Hiển thị danh sách các danh mục du lịch.

```
import React from 'react';

import {
  ScrollView,
  TouchableOpacity,
  Text,
  StyleSheet,
} from 'react-native';

const items = [
  'Tat ca',
  'Bien',
  'Nui',
  'Van hoa',
];

export default function CategoryList({
  current,
  onChange,
}) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.container}
    >
      {items.map(item => {
        const active = current === item;

        return (
          <TouchableOpacity
            key={item}
            onPress={() => onChange(item)}
            style={[
              styles.button,
              active && styles.active,
            ]}
          >
            <Text
              style={[
                styles.text,
                active && styles.activeText,
              ]}
            >
              {item}
            </Text>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingBottom: 12,
  },

  button: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E0E4EA',
    paddingHorizontal: 17,
    paddingVertical: 9,
    borderRadius: 22,
    marginRight: 9,
  },

  active: {
    backgroundColor: '#0B63F6',
    borderColor: '#0B63F6',
  },

  text: {
    color: '#555',
    fontWeight: '600',
  },

  activeText: {
    color: '#FFFFFF',
  },
});
```

**Vai trò:**

- Phân loại các địa điểm du lịch.
- Giúp giao diện trang chủ sinh động hơn.
- Tạo khu vực danh mục riêng.

---

## FavoriteCard.js

**Nội dung:**

Tạo thẻ hiển thị một địa điểm trong danh sách yêu thích.

**Vai trò:**

- Hiển thị hình ảnh địa điểm yêu thích.
- Hiển thị tên địa điểm.
- Hiển thị vị trí.
- Hiển thị danh mục.
- Cho phép nhấn để xem chi tiết.

```
import React from 'react';

import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

export default function FavoriteCard({ destination, onPress }) {
  if (!destination) {
    return null;
  }

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <Image
        source={{ uri: destination.image }}
        style={styles.image}
      />

      <View style={styles.content}>
        <Text style={styles.name}>
          {destination.name}
        </Text>

        <Text style={styles.location}>
          📍 {destination.location}
        </Text>

        <Text style={styles.category}>
          {destination.category}
        </Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    marginBottom: 14,
    overflow: 'hidden',
    elevation: 3,
  },

  image: {
    width: 120,
    height: 120,
  },

  content: {
    flex: 1,
    padding: 14,
    justifyContent: 'center',
  },

  name: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#172033',
  },

  location: {
    fontSize: 14,
    color: '#777777',
    marginTop: 7,
  },

  category: {
    color: '#1769FF',
    fontWeight: 'bold',
    marginTop: 8,
  },
});
```

---

## ProfileInfo.js

**Nội dung:**

Tạo khu vực hiển thị thông tin cá nhân.

**Vai trò:**

- Hiển thị avatar.
- Hiển thị họ tên.
- Hiển thị ngành học.
- Hiển thị lớp.
- Tách phần thông tin cá nhân thành một component riêng.

```
import React from 'react';

import {
  View,
  Text,
  StyleSheet,
} from 'react-native';

export default function ProfileInfo({
  name,
  major,
  className,
}) {
  return (
    <View style={styles.box}>
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>
          B
        </Text>
      </View>

      <Text style={styles.name}>
        {name}
      </Text>

      <Text style={styles.major}>
        {major}
      </Text>

      <View style={styles.classBox}>
        <Text style={styles.classText}>
          {className}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    backgroundColor: '#FFFFFF',
    margin: 16,
    borderRadius: 20,
    padding: 25,
    alignItems: 'center',
  },

  avatar: {
    width: 95,
    height: 95,
    borderRadius: 48,
    backgroundColor: '#0B63F6',
    alignItems: 'center',
    justifyContent: 'center',
  },

  avatarText: {
    color: '#FFFFFF',
    fontSize: 42,
    fontWeight: 'bold',
  },

  name: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#172033',
    marginTop: 14,
  },

  major: {
    color: '#777',
    marginTop: 5,
  },

  classBox: {
    backgroundColor: '#EAF2FF',
    borderRadius: 20,
    paddingHorizontal: 15,
    paddingVertical: 8,
    marginTop: 12,
  },

  classText: {
    color: '#0B63F6',
    fontWeight: 'bold',
  },
});
```

---

Kết quả hiển thị:

<img width="418" height="774" alt="image" src="https://github.com/user-attachments/assets/ebdb22ed-a162-4106-aa03-1ab50b1c3a5d" />

<img width="414" height="722" alt="image" src="https://github.com/user-attachments/assets/9f637fc9-6a13-46c6-8095-a5aefdf8d4d1" />

<img width="431" height="724" alt="image" src="https://github.com/user-attachments/assets/5f407524-2d9a-4ad7-9a98-4f831f9ae82b" />
