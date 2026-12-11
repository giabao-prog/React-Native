Link Bai Tap:

https://snack.expo.dev/@trangiabao/bookingapp?platform=web

App.js

Vai trò

App.js là file chính của ứng dụng, dùng để khởi tạo hệ thống điều hướng và kết nối các màn hình với nhau.

Nội dung

App.js sử dụng Stack Navigation để điều hướng qua 4 màn hình:

Home → ServiceDetail → Booking → Confirmation.

Code chính

```
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import HomeScreen from './screens/HomeScreen';
import ServiceDetailScreen from './screens/ServiceDetailScreen';
import BookingScreen from './screens/BookingScreen';
import ConfirmationScreen from './screens/ConfirmationScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{
          headerStyle: {
            backgroundColor: '#2563eb',
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
        }}>
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{
            title: 'BookingApp',
          }}
        />

        <Stack.Screen
          name="ServiceDetail"
          component={ServiceDetailScreen}
          options={{
            title: 'Chi tiết dịch vụ',
          }}
        />

        <Stack.Screen
          name="Booking"
          component={BookingScreen}
          options={{
            title: 'Đặt lịch',
          }}
        />

        <Stack.Screen
          name="Confirmation"
          component={ConfirmationScreen}
          options={{
            title: 'Xác nhận đặt lịch',
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

```

 HomeScreen.js

Vai trò

HomeScreen là màn hình trang chủ của ứng dụng. Màn hình này hiển thị banner giới thiệu và danh sách các dịch vụ để người dùng lựa chọn.

 Nội dung

- Banner BookingApp.
- Nội dung giới thiệu.
- Danh sách dịch vụ.
- Tên dịch vụ.
- Hình ảnh.
- Thời lượng.
- Giá.
- Nhấn vào dịch vụ để xem chi tiết.

```
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView
} from 'react-native';

import ServiceCard from '../components/ServiceCard';

const services = [
  {
    id: '1',
    name: 'Cắt tóc nam',
    image: 'https://images.unsplash.com/photo-1621605815971-fbc98d665033',
    duration: '45 phút',
    price: '80.000đ'
  },
  {
    id: '2',
    name: 'Gội đầu thư giãn',
    image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef',
    duration: '60 phút',
    price: '120.000đ'
  },
  {
    id: '3',
    name: 'Massage thư giãn',
    image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874',
    duration: '90 phút',
    price: '250.000đ'
  },
  {
    id: '4',
    name: 'Chăm sóc da',
    image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881',
    duration: '60 phút',
    price: '180.000đ'
  }
];

export default function HomeScreen({ navigation }) {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.banner}>
        <Text style={styles.bannerTitle}>
          BookingApp
        </Text>

        <Text style={styles.bannerText}>
          Đặt lịch dịch vụ nhanh chóng
        </Text>
      </View>

      <Text style={styles.heading}>
        Dịch vụ
      </Text>

      {services.map((service) => (
        <ServiceCard
          key={service.id}
          service={service}
          onPress={() =>
            navigation.navigate('ServiceDetail', {
              service: service
            })
          }
        />
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5'
  },

  banner: {
    backgroundColor: '#2563eb',
    padding: 25,
    margin: 15,
    borderRadius: 15
  },

  bannerTitle: {
    color: '#fff',
    fontSize: 28,
    fontWeight: 'bold'
  },

  bannerText: {
    color: '#fff',
    fontSize: 16,
    marginTop: 8
  },

  heading: {
    fontSize: 22,
    fontWeight: 'bold',
    marginHorizontal: 15,
    marginBottom: 10
  }
});
```

ServiceCard.js

Vai trò

ServiceCard là component dùng để hiển thị một dịch vụ trên màn hình HomeScreen.

Nội dung

- Hình ảnh dịch vụ.
- Tên dịch vụ.
- Thời lượng.
- Giá.
- Chức năng nhấn để xem chi tiết.

```
import React from 'react';
import {
  View,
  Text,
  Image,
  Pressable,
  StyleSheet
} from 'react-native';

export default function ServiceCard({ service, onPress }) {
  return (
    <Pressable
      style={styles.card}
      onPress={onPress}
    >
      <Image
        source={{ uri: service.image }}
        style={styles.image}
      />

      <View style={styles.info}>
        <Text style={styles.name}>
          {service.name}
        </Text>

        <Text style={styles.duration}>
          Thời lượng: {service.duration}
        </Text>

        <Text style={styles.price}>
          {service.price}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    marginHorizontal: 15,
    marginBottom: 15,
    borderRadius: 15,
    overflow: 'hidden',
    elevation: 3
  },

  image: {
    width: '100%',
    height: 180
  },

  info: {
    padding: 15
  },

  name: {
    fontSize: 20,
    fontWeight: 'bold'
  },

  duration: {
    fontSize: 15,
    color: '#666',
    marginTop: 5
  },

  price: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2563eb',
    marginTop: 5
  }
});
```

ServiceDetailScreen.js

Vai trò

ServiceDetailScreen dùng để hiển thị thông tin chi tiết của dịch vụ mà người dùng đã chọn.

 Nội dung

- Hình ảnh dịch vụ.
- Tên dịch vụ.
- Thời lượng.
- Giá.
- Nút Đặt lịch ngay.

```
  import React from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  Pressable
} from 'react-native';

export default function ServiceDetailScreen({ route, navigation }) {
  const { service } = route.params;

  return (
    <View style={styles.container}>
      <Image
        source={{ uri: service.image }}
        style={styles.image}
      />

      <Text style={styles.name}>
        {service.name}
      </Text>

      <Text style={styles.info}>
        Thời lượng: {service.duration}
      </Text>

      <Text style={styles.price}>
        Giá: {service.price}
      </Text>

      <Pressable
        style={styles.button}
        onPress={() =>
          navigation.navigate('Booking', {
            service: service
          })
        }
      >
        <Text style={styles.buttonText}>
          Đặt lịch ngay
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 20
  },

  image: {
    width: '100%',
    height: 250,
    borderRadius: 15
  },

  name: {
    fontSize: 26,
    fontWeight: 'bold',
    marginTop: 20
  },

  info: {
    fontSize: 17,
    marginTop: 10
  },

  price: {
    fontSize: 20,
    color: '#2563eb',
    fontWeight: 'bold',
    marginTop: 10
  },

  button: {
    backgroundColor: '#2563eb',
    padding: 16,
    borderRadius: 12,
    marginTop: 30,
    alignItems: 'center'
  },

  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold'
  }
});
```

 BookingScreen.js

Vai trò

BookingScreen là màn hình cho phép người dùng nhập thông tin và lựa chọn thời gian đặt lịch.

Nội dung

- Tên dịch vụ.
- Ô nhập tên khách hàng.
- Chọn ngày.
- Chọn giờ.
- Nút Xác nhận.

```
import React, { useState } from 'react';

import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  ScrollView
} from 'react-native';

import DateSelector from '../components/DateSelector';
import TimeSlot from '../components/TimeSlot';

export default function BookingScreen({ route, navigation }) {
  const { service } = route.params;

  const [name, setName] = useState('');
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');

  const handleBooking = () => {
    if (
      name.trim() === '' ||
      selectedDate === '' ||
      selectedTime === ''
    ) {
      alert('Vui lòng nhập đầy đủ thông tin');
      return;
    }

    navigation.navigate('Confirmation', {
      service: service,
      name: name,
      date: selectedDate,
      time: selectedTime
    });
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.serviceName}>
        {service.name}
      </Text>

      <Text style={styles.label}>
        Tên khách hàng
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Nhập tên khách hàng"
        value={name}
        onChangeText={setName}
      />

      <DateSelector
        selectedDate={selectedDate}
        onSelect={setSelectedDate}
      />

      <TimeSlot
        selectedTime={selectedTime}
        onSelect={setSelectedTime}
      />

      <Pressable
        style={styles.button}
        onPress={handleBooking}
      >
        <Text style={styles.buttonText}>
          Xác nhận
        </Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 20
  },

  serviceName: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 25
  },

  label: {
    fontSize: 17,
    fontWeight: 'bold',
    marginBottom: 8
  },

  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 10,
    padding: 14,
    fontSize: 16
  },

  button: {
    backgroundColor: '#2563eb',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 30,
    marginBottom: 30
  },

  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold'
  }
});
```

 DateSelector.js

 Vai trò

DateSelector cho phép người dùng lựa chọn ngày đặt lịch.

 Nội dung

- Danh sách ngày.
- Ngày được chọn.
- Thay đổi ngày khi người dùng nhấn.

```
import React from 'react';
import {
  View,
  Text,
  Pressable,
  StyleSheet
} from 'react-native';

const dates = [
  '24/11',
  '25/11',
  '26/11',
  '27/11',
  '28/11'
];

export default function DateSelector({ selectedDate, onSelect }) {
  return (
    <View>
      <Text style={styles.title}>
        Chọn ngày
      </Text>

      <View style={styles.container}>
        {dates.map((date) => (
          <Pressable
            key={date}
            style={[
              styles.date,
              selectedDate === date && styles.selected
            ]}
            onPress={() => onSelect(date)}
          >
            <Text
              style={[
                styles.text,
                selectedDate === date && styles.selectedText
              ]}
            >
              {date}
            </Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10
  },

  container: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8
  },

  date: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 12,
    borderRadius: 10
  },

  selected: {
    backgroundColor: '#2563eb',
    borderColor: '#2563eb'
  },

  text: {
    fontSize: 15
  },

  selectedText: {
    color: '#fff',
    fontWeight: 'bold'
  }
});
```

TimeSlot.js

 Vai trò

TimeSlot cho phép người dùng lựa chọn khung giờ đặt lịch.

Nội dung

- Danh sách các khung giờ.
- Khung giờ được chọn.
- Thay đổi giờ khi người dùng nhấn.

```
import React from 'react';
import {
  View,
  Text,
  Pressable,
  StyleSheet
} from 'react-native';

const times = [
  '08:00',
  '09:00',
  '10:00',
  '13:00',
  '14:00',
  '15:00',
  '16:00',
  '19:00'
];

export default function TimeSlot({ selectedTime, onSelect }) {
  return (
    <View>
      <Text style={styles.title}>
        Chọn giờ
      </Text>

      <View style={styles.container}>
        {times.map((time) => (
          <Pressable
            key={time}
            style={[
              styles.time,
              selectedTime === time && styles.selected
            ]}
            onPress={() => onSelect(time)}
          >
            <Text
              style={[
                styles.text,
                selectedTime === time && styles.selectedText
              ]}
            >
              {time}
            </Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 25,
    marginBottom: 10
  },

  container: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8
  },

  time: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 12,
    borderRadius: 10
  },

  selected: {
    backgroundColor: '#2563eb',
    borderColor: '#2563eb'
  },

  text: {
    fontSize: 15
  },

  selectedText: {
    color: '#fff',
    fontWeight: 'bold'
  }
});
```

BookingSummary.js

 Vai trò

BookingSummary dùng để hiển thị lại toàn bộ thông tin đặt lịch để người dùng kiểm tra.

 Nội dung

- Tên dịch vụ.
- Tên khách hàng.
- Ngày.
- Giờ.
- Giá.


```
import React from 'react';
import {
  View,
  Text,
  StyleSheet
} from 'react-native';

export default function BookingSummary({
  service,
  name,
  date,
  time
}) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Thông tin đặt lịch
      </Text>

      <Text style={styles.item}>
        Dịch vụ: {service.name}
      </Text>

      <Text style={styles.item}>
        Khách hàng: {name}
      </Text>

      <Text style={styles.item}>
        Ngày: {date}
      </Text>

      <Text style={styles.item}>
        Giờ: {time}
      </Text>

      <Text style={styles.price}>
        Giá: {service.price}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#f3f4f6',
    padding: 20,
    borderRadius: 15
  },

  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 15
  },

  item: {
    fontSize: 17,
    marginBottom: 10
  },

  price: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2563eb',
    marginTop: 5
  }
});
```

 ConfirmationScreen.js

 Vai trò

ConfirmationScreen hiển thị kết quả sau khi người dùng xác nhận đặt lịch.

 Nội dung

- Thông báo đặt lịch thành công.
- Thông tin dịch vụ.
- Tên khách hàng.
- Ngày.
- Giờ.
- Giá.
- Nút thay đổi lịch.
- Nút về trang chủ.

```
import React from 'react';

import {
  View,
  Text,
  Pressable,
  StyleSheet
} from 'react-native';

import BookingSummary from '../components/BookingSummary';

export default function ConfirmationScreen({
  route,
  navigation
}) {
  const {
    service,
    name,
    date,
    time
  } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.success}>
        Đặt lịch thành công
      </Text>

      <BookingSummary
        service={service}
        name={name}
        date={date}
        time={time}
      />

      <Pressable
        style={styles.editButton}
        onPress={() =>
          navigation.navigate('Booking', {
            service: service
          })
        }
      >
        <Text style={styles.editText}>
          Thay đổi lịch hẹn
        </Text>
      </Pressable>

      <Pressable
        style={styles.homeButton}
        onPress={() =>
          navigation.popToTop()
        }
      >
        <Text style={styles.homeText}>
          Về trang chủ
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 20
  },

  success: {
    fontSize: 25,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 25
  },

  editButton: {
    backgroundColor: '#f59e0b',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 25
  },

  editText: {
    color: '#fff',
    fontSize: 17,
    fontWeight: 'bold'
  },

  homeButton: {
    backgroundColor: '#2563eb',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 15
  },

  homeText: {
    color: '#fff',
    fontSize: 17,
    fontWeight: 'bold'
  }
});
```

Kết quả bài làm

<img width="427" height="703" alt="image" src="https://github.com/user-attachments/assets/61ab703d-e011-4eb3-9cac-af99b25378ea" />

<img width="422" height="705" alt="image" src="https://github.com/user-attachments/assets/04504924-23c9-44be-a517-6325b6c16052" />

<img width="419" height="683" alt="image" src="https://github.com/user-attachments/assets/2f0d928c-9d06-4695-a343-ab076d21d41f" />
