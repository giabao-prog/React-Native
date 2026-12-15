Link Expo:

https://snack.expo.dev/@trangiabao/gpsapp

1. App.js
- Là thành phần chính, quản lý toàn bộ hoạt động của ứng dụng GPSApp.
- Yêu cầu quyền truy cập vị trí thiết bị.
- Theo dõi vị trí và trạng thái hoạt động của ứng dụng.
- Quản lý quá trình bắt đầu và kết thúc hành trình.
- Tính tổng quãng đường di chuyển.
- Lưu lịch sử hành trình bằng AsyncStorage.
- Xử lý sao chép thông tin và hiển thị thông báo.
(code)

```

import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  StatusBar,
  AppState,
  Alert,
} from 'react-native';

import * as Location from 'expo-location';
import * as Clipboard from 'expo-clipboard';
import AsyncStorage from '@react-native-async-storage/async-storage';

import LocationCard from './components/LocationCard';
import JourneyControl from './components/JourneyControl';
import HistoryCard from './components/HistoryCard';
import { calculateDistance } from './components/distance';

const STORAGE_KEY = 'GPS_JOURNEYS';

export default function App() {
  const [location, setLocation] = useState(null);
  const [permission, setPermission] = useState(false);
  const [tracking, setTracking] = useState(false);
  const [distance, setDistance] = useState(0);
  const [history, setHistory] = useState([]);
  const [appState, setAppState] = useState(AppState.currentState);

  const trackingRef = useRef(false);
  const previousLocation = useRef(null);
  const distanceRef = useRef(0);
  const startTime = useRef(null);
  const pointCount = useRef(0);
  const historyRef = useRef([]);
  const savingRef = useRef(false);

  useEffect(() => {
    loadHistory();
    requestPermission();

    const listener = AppState.addEventListener(
      'change',
      (nextState) => {
        previousLocation.current = null;
        setAppState(nextState);
      }
    );

    return () => listener.remove();
  }, []);

  useEffect(() => {
    if (!permission || appState !== 'active') return;

    let subscription;
    let cancelled = false;

    const watchLocation = async () => {
      try {
        const result = await Location.watchPositionAsync(
          {
            accuracy: Location.Accuracy.High,
            timeInterval: 2000,
            distanceInterval: 5,
          },
          (position) => {
            if (cancelled) return;

            setLocation(position);

            if (!trackingRef.current) return;

            const current = position.coords;

            if (
              current.accuracy != null &&
              current.accuracy > 50
            ) return;

            if (previousLocation.current) {
              const addedDistance = calculateDistance(
                previousLocation.current,
                current
              );

              if (addedDistance >= 0.005) {
                distanceRef.current += addedDistance;
                setDistance(distanceRef.current);
              }
            }

            previousLocation.current = current;
            pointCount.current += 1;
          }
        );

        if (cancelled) {
          result.remove();
        } else {
          subscription = result;
        }
      } catch (error) {
        if (!cancelled) {
          Alert.alert(
            'Lỗi GPS',
            'Không thể theo dõi vị trí thiết bị.'
          );
        }
      }
    };

    watchLocation();

    return () => {
      cancelled = true;
      subscription?.remove();
      previousLocation.current = null;
    };
  }, [permission, appState]);

  const requestPermission = async () => {
    try {
      const result =
        await Location.requestForegroundPermissionsAsync();

      setPermission(result.status === 'granted');

      if (result.status !== 'granted') {
        Alert.alert(
          'Chưa cấp quyền',
          'Vui lòng cho phép ứng dụng truy cập vị trí trong cài đặt thiết bị.'
        );
      }
    } catch (error) {
      Alert.alert('Lỗi', 'Không thể yêu cầu quyền GPS.');
    }
  };

  const loadHistory = async () => {
    try {
      const data = await AsyncStorage.getItem(STORAGE_KEY);

      if (data) {
        const savedHistory = JSON.parse(data);
        historyRef.current = savedHistory;
        setHistory(savedHistory);
      }
    } catch (error) {
      Alert.alert('Lỗi', 'Không thể đọc lịch sử hành trình.');
    }
  };

  const startJourney = () => {
    if (trackingRef.current || savingRef.current) return;

    if (!permission) {
      requestPermission();
      return;
    }

    if (!location) {
      Alert.alert(
        'Thông báo',
        'Vui lòng chờ GPS xác định vị trí.'
      );
      return;
    }

    distanceRef.current = 0;
    previousLocation.current = null;
    pointCount.current = 0;
    startTime.current = new Date().toISOString();

    trackingRef.current = true;

    setDistance(0);
    setTracking(true);

    Alert.alert(
      'Bắt đầu hành trình',
      'Ứng dụng đang theo dõi vị trí của bạn.'
    );
  };

  const stopJourney = async () => {
    if (!trackingRef.current || savingRef.current) return;

    savingRef.current = true;
    trackingRef.current = false;
    setTracking(false);

    const journey = {
      id: Date.now().toString(),
      start: startTime.current,
      end: new Date().toISOString(),
      distance: distanceRef.current,
      points: pointCount.current,
    };

    const newHistory = [
      journey,
      ...historyRef.current,
    ];

    historyRef.current = newHistory;
    setHistory(newHistory);

    try {
      await AsyncStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(newHistory)
      );

      Alert.alert(
        'Hoàn thành hành trình',
        `Tổng quãng đường: ${journey.distance.toFixed(3)} km`
      );
    } catch (error) {
      Alert.alert(
        'Lỗi lưu dữ liệu',
        'Hành trình chưa được lưu vào bộ nhớ thiết bị.'
      );
    } finally {
      savingRef.current = false;
    }
  };

  const copyJourney = async (item) => {
    const content =
      'GPSAPP - THÔNG TIN HÀNH TRÌNH\n' +
      `Bắt đầu: ${new Date(item.start).toLocaleString('vi-VN')}\n` +
      `Kết thúc: ${new Date(item.end).toLocaleString('vi-VN')}\n` +
      `Quãng đường: ${item.distance.toFixed(3)} km\n` +
      `Số điểm GPS: ${item.points}`;

    try {
      await Clipboard.setStringAsync(content);

      Alert.alert(
        'Thành công',
        'Đã sao chép thông tin hành trình.'
      );
    } catch (error) {
      Alert.alert('Lỗi', 'Không thể sao chép hành trình.');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Text style={styles.logo}>📍 GPSApp</Text>
          <Text style={styles.subtitle}>
            NHẬT KÝ HÀNH TRÌNH THÔNG MINH
          </Text>
        </View>

        <View style={styles.statusBox}>
          <Text
            style={{
              color: permission ? '#4ADE80' : '#F87171',
              fontWeight: 'bold',
            }}
          >
            {permission
              ? '● Đã cấp quyền GPS'
              : '● Chưa cấp quyền GPS'}
          </Text>

          <Text style={styles.statusText}>
            Ứng dụng: {appState === 'active'
              ? 'Đang hoạt động'
              : 'Tạm dừng'}
          </Text>
        </View>

        <LocationCard
          location={location}
          permission={permission}
          onRequest={requestPermission}
        />

        <JourneyControl
          tracking={tracking}
          distance={distance}
          onStart={startJourney}
          onStop={stopJourney}
        />

        <Text style={styles.sectionTitle}>
          📋 Lịch sử hành trình
        </Text>

        <Text style={styles.subtitle}>
          Tổng số hành trình: {history.length}
        </Text>

        {history.length === 0 ? (
          <View style={styles.empty}>
            <Text style={styles.emptyIcon}>🧭</Text>
            <Text style={styles.statusText}>
              Chưa có hành trình nào
            </Text>
          </View>
        ) : (
          history.map((item, index) => (
            <HistoryCard
              key={item.id}
              item={item}
              index={history.length - index}
              onCopy={() => copyJourney(item)}
            />
          ))
        )}

        <Text style={styles.footer}>
          GPSApp • React Native • Bai03/Bt07
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#081426',
  },
  content: {
    padding: 20,
    paddingTop: 35,
    paddingBottom: 40,
  },
  header: {
    marginBottom: 22,
  },
  logo: {
    fontSize: 34,
    fontWeight: 'bold',
    color: '#38BDF8',
  },
  subtitle: {
    color: '#94A3B8',
    fontSize: 12,
    marginTop: 7,
    marginBottom: 12,
    letterSpacing: 1,
  },
  statusBox: {
    backgroundColor: '#14263D',
    padding: 16,
    borderRadius: 16,
    marginBottom: 16,
  },
  statusText: {
    color: '#94A3B8',
    marginTop: 8,
    fontSize: 14,
  },
  sectionTitle: {
    color: '#FFFFFF',
    fontSize: 21,
    fontWeight: 'bold',
    marginTop: 22,
  },
  empty: {
    backgroundColor: '#14263D',
    borderRadius: 16,
    alignItems: 'center',
    padding: 25,
  },
  emptyIcon: {
    fontSize: 40,
  },
  footer: {
    textAlign: 'center',
    color: '#64748B',
    fontSize: 12,
    marginTop: 30,
  },
});
```

2. LocationCard.js
- Hiển thị vĩ độ và kinh độ hiện tại.
- Hiển thị độ chính xác của GPS.
- Hiển thị thời gian ghi nhận vị trí.
- Cung cấp nút yêu cầu cấp quyền truy cập vị trí.
(code)

```
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';

export default function LocationCard({
  location,
  permission,
  onRequest,
}) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>
        📡 VỊ TRÍ HIỆN TẠI
      </Text>

      {!permission ? (
        <TouchableOpacity
          style={styles.button}
          onPress={onRequest}
        >
          <Text style={styles.buttonText}>
            Cấp quyền vị trí
          </Text>
        </TouchableOpacity>
      ) : (
        <View style={styles.grid}>
          <View style={styles.item}>
            <Text style={styles.label}>Vĩ độ</Text>
            <Text style={styles.value}>
              {location
                ? location.coords.latitude.toFixed(6)
                : 'Đang tải...'}
            </Text>
          </View>

          <View style={styles.item}>
            <Text style={styles.label}>Kinh độ</Text>
            <Text style={styles.value}>
              {location
                ? location.coords.longitude.toFixed(6)
                : 'Đang tải...'}
            </Text>
          </View>

          <View style={styles.item}>
            <Text style={styles.label}>
              Độ chính xác
            </Text>
            <Text style={styles.accuracy}>
              {location?.coords.accuracy != null
                ? `${location.coords.accuracy.toFixed(1)} m`
                : '--'}
            </Text>
          </View>

          <View style={styles.item}>
            <Text style={styles.label}>
              Thời gian ghi nhận
            </Text>
            <Text style={styles.value}>
              {location
                ? new Date(
                    location.timestamp
                  ).toLocaleTimeString('vi-VN')
                : '--:--:--'}
            </Text>
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#14263D',
    borderRadius: 20,
    padding: 18,
    marginBottom: 16,
  },
  title: {
    color: '#38BDF8',
    fontWeight: 'bold',
    fontSize: 16,
    marginBottom: 20,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  item: {
    width: '50%',
    marginBottom: 18,
  },
  label: {
    color: '#94A3B8',
    fontSize: 13,
    marginBottom: 8,
  },
  value: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  accuracy: {
    color: '#4ADE80',
    fontSize: 18,
    fontWeight: 'bold',
  },
  button: {
    backgroundColor: '#0284C7',
    padding: 14,
    borderRadius: 12,
  },
  buttonText: {
    color: '#FFFFFF',
    textAlign: 'center',
    fontWeight: 'bold',
  },
});
```

3. JourneyControl.js
- Hiển thị tổng quãng đường di chuyển.
- Hiển thị trạng thái theo dõi hành trình.
- Cung cấp nút Bắt đầu và Kết thúc.
- Tự động cập nhật quãng đường khi vị trí thay đổi.
(code)

```

import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

export default function JourneyControl({
  tracking,
  distance,
  onStart,
  onStop,
}) {
  return (
    <View style={styles.container}>
      <Text style={styles.icon}>🧭</Text>

      <Text style={styles.label}>
        TỔNG QUÃNG ĐƯỜNG
      </Text>

      <Text style={styles.distance}>
        {distance.toFixed(3)}
        <Text style={styles.unit}> km</Text>
      </Text>

      <Text
        style={[
          styles.status,
          {
            color: tracking ? '#4ADE80' : '#94A3B8',
          },
        ]}
      >
        {tracking
          ? '● Đang ghi nhận hành trình'
          : '○ Chưa theo dõi hành trình'}
      </Text>

      <View style={styles.buttons}>
        <TouchableOpacity
          disabled={tracking}
          onPress={onStart}
          style={[
            styles.button,
            styles.start,
            tracking && styles.disabled,
          ]}
        >
          <Text style={styles.buttonText}>
            ▶ Bắt đầu
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          disabled={!tracking}
          onPress={onStop}
          style={[
            styles.button,
            styles.stop,
            !tracking && styles.disabled,
          ]}
        >
          <Text style={styles.buttonText}>
            ■ Kết thúc
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#14263D',
    borderRadius: 20,
    padding: 20,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#23415D',
  },
  icon: {
    fontSize: 48,
    marginBottom: 12,
  },
  label: {
    color: '#94A3B8',
    fontSize: 13,
    letterSpacing: 2,
  },
  distance: {
    color: '#38BDF8',
    fontSize: 48,
    fontWeight: 'bold',
    marginVertical: 12,
  },
  unit: {
    fontSize: 22,
  },
  status: {
    fontSize: 13,
    marginBottom: 20,
  },
  buttons: {
    flexDirection: 'row',
    width: '100%',
  },
  button: {
    flex: 1,
    paddingVertical: 15,
    borderRadius: 12,
    marginHorizontal: 5,
  },
  start: {
    backgroundColor: '#16A34A',
  },
  stop: {
    backgroundColor: '#DC2626',
  },
  disabled: {
    opacity: 0.35,
  },
  buttonText: {
    color: '#FFFFFF',
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 15,
  },
});
```

4. HistoryCard.js
- Hiển thị lịch sử các hành trình đã hoàn thành.
- Hiển thị thời gian bắt đầu và kết thúc.
- Hiển thị tổng quãng đường và số điểm GPS.
- Cung cấp nút sao chép thông tin hành trình để chia sẻ.
(code)

```
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';

export default function HistoryCard({
  item,
  index,
  onCopy,
}) {
  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.title}>
          🚩 Hành trình {index}
        </Text>

        <Text style={styles.distance}>
          {item.distance.toFixed(3)} km
        </Text>
      </View>

      <Text style={styles.info}>
        Bắt đầu: {' '}
        {new Date(item.start).toLocaleString('vi-VN')}
      </Text>

      <Text style={styles.info}>
        Kết thúc: {' '}
        {new Date(item.end).toLocaleString('vi-VN')}
      </Text>

      <Text style={styles.info}>
        Số điểm GPS: {item.points}
      </Text>

      <TouchableOpacity
        style={styles.button}
        onPress={onCopy}
      >
        <Text style={styles.buttonText}>
          📋 Sao chép hành trình
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#14263D',
    padding: 18,
    borderRadius: 16,
    marginTop: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#38BDF8',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: 'bold',
  },
  distance: {
    color: '#4ADE80',
    fontWeight: 'bold',
    fontSize: 17,
  },
  info: {
    color: '#94A3B8',
    fontSize: 13,
    marginBottom: 8,
  },
  button: {
    backgroundColor: '#075985',
    padding: 12,
    borderRadius: 10,
    marginTop: 8,
  },
  buttonText: {
    color: '#FFFFFF',
    textAlign: 'center',
    fontWeight: 'bold',
  },
});
```

5. distance.js
- Chứa hàm tính khoảng cách giữa hai tọa độ GPS.
- Sử dụng công thức Haversine.
- Trả về khoảng cách theo đơn vị kilomet.
- Hỗ trợ tính tổng quãng đường di chuyển.
(code)

```

export function calculateDistance(point1, point2) {
  const R = 6371;

  const toRadians = (degree) => {
    return degree * Math.PI / 180;
  };

  const dLat = toRadians(
    point2.latitude - point1.latitude
  );

  const dLon = toRadians(
    point2.longitude - point1.longitude
  );

  const lat1 = toRadians(point1.latitude);
  const lat2 = toRadians(point2.latitude);

  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1) *
    Math.cos(lat2) *
    Math.sin(dLon / 2) ** 2;

  const c = 2 * Math.atan2(
    Math.sqrt(Math.min(1, a)),
    Math.sqrt(Math.max(0, 1 - a))
  );

  return R * c;
}
```

6. package.json
- Khai báo các thư viện cần thiết cho ứng dụng.
- Quản lý phiên bản và các gói phụ thuộc.
- Cung cấp thư viện GPS, Clipboard và AsyncStorage để ứng dụng hoạt động.
(code)

```
{
  "dependencies": {
    "expo-location": "~56.0.26",
    "expo-clipboard": "~56.0.4",
    "@expo/vector-icons": "^15.0.2",
    "react-native-paper": "4.9.2",
    "@react-native-async-storage/async-storage": "2.2.0"
  }
}
```

---

<img width="402" height="713" alt="image" src="https://github.com/user-attachments/assets/1dca3cb9-37a9-4dfb-9798-4b2cf4eed715" />

<img width="400" height="718" alt="image" src="https://github.com/user-attachments/assets/e2fcaa43-aafe-4cf6-b228-4857be5b23c1" />
