Link expo:

`https://snack.expo.dev/@trangiabao/devicestateapp`

1. App.js
- Là thành phần chính, quản lý toàn bộ hoạt động của ứng dụng.
- Theo dõi trạng thái Foreground và Background.
- Theo dõi trạng thái và loại kết nối mạng.
- Ghi nhận thời gian và lưu năm sự kiện gần nhất.
- Truyền dữ liệu đến các Component con.
- Tự động cập nhật thông tin và hủy listener khi Component bị unmount.
(code)

```
import React, {
  useState,
  useEffect,
  useRef,
  useCallback,
} from 'react';

import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  AppState,
  StatusBar,
} from 'react-native';

import NetInfo from '@react-native-community/netinfo';

import Header from './components/Header';
import AppStatus from './components/AppStatus';
import NetworkStatus from './components/NetworkStatus';
import EventHistory from './components/EventHistory';

export default function App() {
  const [appState, setAppState] = useState(
    AppState.currentState
  );

  const [network, setNetwork] = useState({
    isConnected: null,
    type: 'unknown',
  });

  const [events, setEvents] = useState([]);

  const appStateRef = useRef(AppState.currentState);
  const networkRef = useRef(null);
  const eventId = useRef(0);

  const addEvent = useCallback((message, color) => {
    const now = new Date();

    const newEvent = {
      id: ++eventId.current,
      message: message,
      color: color,
      time: now.toLocaleString('vi-VN'),
    };

    setEvents((previous) =>
      [newEvent, ...previous].slice(0, 5)
    );
  }, []);

  useEffect(() => {
    addEvent(
      'Khởi động ứng dụng',
      '#38bdf8'
    );

    const appListener = AppState.addEventListener(
      'change',
      (nextState) => {
        const previousState = appStateRef.current;

        if (
          nextState === 'background' &&
          previousState !== 'background'
        ) {
          addEvent(
            'Ứng dụng chuyển sang Background',
            '#fbbf24'
          );
        }

        if (
          nextState === 'active' &&
          (
            previousState === 'background' ||
            previousState === 'inactive'
          )
        ) {
          addEvent(
            'Ứng dụng trở lại Foreground',
            '#4ade80'
          );
        }

        appStateRef.current = nextState;
        setAppState(nextState);
      }
    );

    const unsubscribeNetwork =
      NetInfo.addEventListener((state) => {
        const currentNetwork = {
          isConnected: state.isConnected,
          type: state.type,
        };

        setNetwork(currentNetwork);

        const previousNetwork = networkRef.current;

        const changed =
          !previousNetwork ||
          previousNetwork.isConnected !==
            state.isConnected ||
          previousNetwork.type !== state.type;

        if (changed) {
          if (state.isConnected === true) {
            addEvent(
              'Đã kết nối mạng ' +
                state.type.toUpperCase(),
              '#4ade80'
            );
          } else if (state.isConnected === false) {
            addEvent(
              'Mất kết nối mạng',
              '#f87171'
            );
          }
        }

        networkRef.current = currentNetwork;
      });

    return () => {
      appListener.remove();
      unsubscribeNetwork();
    };
  }, [addEvent]);

  return (
    <View style={styles.container}>
      <StatusBar
        barStyle="light-content"
        backgroundColor="#080f1e"
      />

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Header />

        <AppStatus appState={appState} />

        <NetworkStatus network={network} />

        <EventHistory events={events} />

        <Text style={styles.footer}>
          DEVICE STATE • REACT NATIVE • BT05
        </Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#080f1e',
  },
  content: {
    padding: 20,
    paddingTop: 55,
    paddingBottom: 30,
  },
  footer: {
    textAlign: 'center',
    color: '#64748b',
    fontSize: 10,
    letterSpacing: 1,
    marginTop: 25,
  },
});
```

2. Header.js
- Hiển thị tên ứng dụng DeviceStateApp.
- Hiển thị tiêu đề và nội dung giới thiệu.
- Tạo bố cục giao diện đầu trang.
(code)

```
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function Header() {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>
        DEVICE MONITOR / 01
      </Text>

      <Text style={styles.title}>
        DeviceStateApp
      </Text>

      <Text style={styles.subtitle}>
        Hệ thống giám sát trạng thái thiết bị
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 24,
  },
  label: {
    color: '#38bdf8',
    fontSize: 12,
    fontWeight: 'bold',
    letterSpacing: 3,
  },
  title: {
    color: '#ffffff',
    fontSize: 32,
    fontWeight: 'bold',
    marginTop: 10,
  },
  subtitle: {
    color: '#94a3b8',
    fontSize: 14,
    marginTop: 8,
  },
});
```

3. AppStatus.js
- Hiển thị trạng thái hoạt động hiện tại của ứng dụng.
- Phân biệt trạng thái Active, Background và Inactive.
- Thay đổi màu sắc theo trạng thái hoạt động.
(code)

```
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function AppStatus({ appState }) {
  const isActive = appState === 'active';

  const status =
    appState === 'active'
      ? 'Đang hoạt động'
      : appState === 'background'
      ? 'Đang chạy nền'
      : appState === 'inactive'
      ? 'Tạm ngừng hoạt động'
      : 'Đang xác định';

  return (
    <View style={styles.card}>
      <Text style={styles.title}>
        📱 Trạng thái ứng dụng
      </Text>

      <Text
        style={[
          styles.status,
          {
            color: isActive
              ? '#4ade80'
              : '#fbbf24',
          },
        ]}
      >
        {status}
      </Text>

      <Text style={styles.description}>
        {isActive
          ? 'Foreground • Active'
          : appState || 'Unknown'}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#152238',
    borderRadius: 18,
    padding: 22,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#263750',
  },
  title: {
    color: '#ffffff',
    fontSize: 17,
    fontWeight: 'bold',
  },
  status: {
    fontSize: 25,
    fontWeight: 'bold',
    marginTop: 15,
  },
  description: {
    color: '#94a3b8',
    marginTop: 8,
  },
});
```

4. NetworkStatus.js
- Hiển thị trạng thái kết nối mạng.
- Hiển thị loại kết nối như Wi-Fi, Cellular hoặc None.
- Hiển thị màu xanh khi có kết nối mạng.
- Hiển thị màu đỏ khi mất kết nối mạng.
- Tự động thay đổi giao diện khi nhận dữ liệu mới.
(code)

```
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function NetworkStatus({ network }) {
  const connected = network.isConnected;

  const color =
    connected === null
      ? '#94a3b8'
      : connected
      ? '#4ade80'
      : '#f87171';

  return (
    <View
      style={[
        styles.card,
        {
          borderColor: color,
          backgroundColor:
            connected === null
              ? '#152238'
              : connected
              ? '#102c25'
              : '#351b25',
        },
      ]}
    >
      <Text style={styles.title}>
        🌐 Kết nối mạng
      </Text>

      <Text style={[styles.status, { color }]}>
        {connected === null
          ? 'Đang kiểm tra'
          : connected
          ? 'Đã kết nối'
          : 'Mất kết nối'}
      </Text>

      <Text style={[styles.description, { color }]}>
        Loại kết nối: {
          (network.type || 'unknown').toUpperCase()
        }
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 22,
    borderRadius: 18,
    borderWidth: 1,
    marginBottom: 24,
  },
  title: {
    color: '#ffffff',
    fontSize: 17,
    fontWeight: 'bold',
  },
  status: {
    fontSize: 25,
    fontWeight: 'bold',
    marginTop: 15,
  },
  description: {
    fontSize: 14,
    marginTop: 10,
  },
});
```

5. EventHistory.js
- Hiển thị danh sách năm sự kiện gần nhất.
- Hiển thị nội dung và thời gian xảy ra sự kiện.
- Phân biệt các sự kiện bằng màu sắc.
- Sắp xếp sự kiện mới nhất lên đầu danh sách.
(code)

```import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function EventHistory({ events }) {
  return (
    <View>
      <View style={styles.header}>
        <Text style={styles.title}>
          Lịch sử hoạt động
        </Text>

        <Text style={styles.count}>
          {events.length}/5 sự kiện
        </Text>
      </View>

      {events.map((event) => (
        <View key={event.id} style={styles.item}>
          <View
            style={[
              styles.dot,
              { backgroundColor: event.color },
            ]}
          />

          <View style={styles.content}>
            <Text style={styles.message}>
              {event.message}
            </Text>

            <Text style={styles.time}>
              {event.time}
            </Text>
          </View>

          <Text style={styles.icon}>◷</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  title: {
    color: '#ffffff',
    fontSize: 19,
    fontWeight: 'bold',
  },
  count: {
    color: '#94a3b8',
    fontSize: 12,
  },
  item: {
    backgroundColor: '#152238',
    padding: 16,
    borderRadius: 12,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginRight: 12,
  },
  content: {
    flex: 1,
  },
  message: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '500',
  },
  time: {
    color: '#94a3b8',
    fontSize: 12,
    marginTop: 5,
  },
  icon: {
    color: '#64748b',
    fontSize: 24,
  },
});
```

6. package.json
- Khai báo các thư viện cần thiết cho ứng dụng.
- Sử dụng thư viện @react-native-community/netinfo để theo dõi kết nối mạng.
(code)

```
{
  "dependencies": {
    "@react-native-community/netinfo": "12.0.1"
  }
}
```

---

Ket qua:

<img width="417" height="713" alt="image" src="https://github.com/user-attachments/assets/f40ca9a3-4bf4-44f3-9232-34b00d04e419" />

<img width="415" height="715" alt="image" src="https://github.com/user-attachments/assets/69c11027-3cab-49a0-9251-7157bb007226" />
