Link expo:

"https://snack.expo.dev/@trangiabao/allertapp"

1. App.js
- Là tập tin chính của ứng dụng AllertApp.
- Quản lý trạng thái bằng useState.
- Xử lý các sự kiện lưu thông tin, xóa dữ liệu và thoát.
- Sử dụng Alert và Modal để hiển thị thông báo, hộp thoại xác nhận.
- Kết nối các component và cập nhật kết quả lựa chọn của người dùng.
(CODE)

```
import React, { useState } from 'react';

import {
  View,
  Text,
  StyleSheet,
  Alert,
  SafeAreaView,
  ScrollView,
  StatusBar,
  Modal,
  Platform,
} from 'react-native';

import Header from './components/Header';
import ActionButton from './components/ActionButton';
import ResultBox from './components/ResultBox';

export default function App() {
  const [result, setResult] = useState(
    'Chưa thực hiện thao tác'
  );

  const [dialog, setDialog] = useState(null);

  const showAlert = (title, message, buttons) => {
    if (Platform.OS === 'web') {
      setDialog({ title, message, buttons });
    } else {
      Alert.alert(title, message, buttons, {
        cancelable: false,
      });
    }
  };

  const handleSave = () => {
    setResult('Lưu thông tin thành công!');

    showAlert(
      'Thành công',
      'Thông tin đã được lưu thành công!',
      [
        {
          text: 'Đồng ý',
        },
      ]
    );
  };

  const handleDelete = () => {
    showAlert(
      'Xác nhận xóa',
      'Bạn có chắc chắn muốn xóa dữ liệu không?',
      [
        {
          text: 'Hủy bỏ',
          style: 'cancel',
          onPress: () =>
            setResult('Đã hủy xóa dữ liệu.'),
        },
        {
          text: 'Đồng ý',
          style: 'destructive',
          onPress: () =>
            setResult('Đã xóa dữ liệu thành công!'),
        },
      ]
    );
  };

  const handleExit = () => {
    showAlert(
      'Xác nhận thoát',
      'Bạn có muốn kết thúc phiên làm việc không?',
      [
        {
          text: 'Hủy bỏ',
          style: 'cancel',
          onPress: () =>
            setResult('Đã hủy thoát ứng dụng.'),
        },
        {
          text: 'Đồng ý',
          onPress: () =>
            setResult('Đã kết thúc phiên làm việc!'),
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar
        barStyle="light-content"
        backgroundColor="#101426"
      />

      <ScrollView contentContainerStyle={styles.content}>
        <Header />

        <View style={styles.card}>
          <Text style={styles.heading}>
            Danh sách thao tác
          </Text>

          <ActionButton
            title="Lưu thông tin"
            icon="💾"
            color="#059669"
            onPress={handleSave}
          />

          <ActionButton
            title="Xóa dữ liệu"
            icon="🗑️"
            color="#DC2626"
            onPress={handleDelete}
          />

          <ActionButton
            title="Thoát"
            icon="🚪"
            color="#D97706"
            onPress={handleExit}
          />
        </View>

        <ResultBox result={result} />

        <Text style={styles.footer}>
          React Native • Bai03 • Bt01
        </Text>
      </ScrollView>

      <Modal
        visible={dialog !== null}
        transparent
        animationType="fade"
        onRequestClose={() => setDialog(null)}
      >
        <View style={styles.overlay}>
          <View style={styles.dialog}>
            <Text style={styles.dialogTitle}>
              {dialog?.title}
            </Text>

            <Text style={styles.dialogMessage}>
              {dialog?.message}
            </Text>

            {dialog?.buttons.map((button, index) => (
              <ActionButton
                key={index}
                title={button.text}
                color={
                  button.style === 'cancel'
                    ? '#64748B'
                    : '#4338CA'
                }
                onPress={() => {
                  setDialog(null);
                  button.onPress?.();
                }}
              />
            ))}
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#101426',
  },
  content: {
    padding: 22,
    paddingTop: 35,
  },
  card: {
    backgroundColor: '#20263B',
    padding: 20,
    borderRadius: 22,
  },
  heading: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 20,
  },
  footer: {
    textAlign: 'center',
    color: '#94A3B8',
    fontSize: 13,
    marginTop: 30,
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.65)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 25,
  },
  dialog: {
    width: '100%',
    maxWidth: 400,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 24,
  },
  dialogTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#101426',
    marginBottom: 12,
  },
  dialogMessage: {
    fontSize: 16,
    color: '#475569',
    marginBottom: 25,
  },
});
```

2. Header.js
- Hiển thị tiêu đề ứng dụng AllertApp.
- Hiển thị biểu tượng, tên sinh viên Đoàn Mai Nhật Anh.
- Tạo phần đầu giao diện đẹp mắt và đồng nhất.
(CODE)

```
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function Header() {
  return (
    <View style={styles.header}>
      <Text style={styles.icon}>🔔</Text>
      <Text style={styles.title}>AllertApp</Text>
      <Text style={styles.subtitle}>
        QUẢN LÝ THÔNG TIN
      </Text>
      <Text style={styles.name}>
        Tran Gia Bao
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    backgroundColor: '#4338CA',
    padding: 30,
    borderRadius: 24,
    alignItems: 'center',
    marginBottom: 25,
  },
  icon: {
    fontSize: 45,
    marginBottom: 10,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  subtitle: {
    fontSize: 15,
    color: '#DDD6FE',
    marginTop: 8,
    letterSpacing: 2,
  },
  name: {
    fontSize: 14,
    color: '#FFFFFF',
    marginTop: 10,
  },
});
```

3. ActionButton.js
- Xây dựng component nút bấm có thể tái sử dụng.
- Nhận các thuộc tính title, color, icon và onPress.
- Hiển thị ba nút: Lưu thông tin, Xóa dữ liệu và Thoát.
- Xử lý sự kiện khi người dùng nhấn nút.
(CODE)

```
import React from 'react';
import {
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

export default function ActionButton({
  title,
  color,
  icon,
  onPress,
}) {
  return (
    <TouchableOpacity
      style={[
        styles.button,
        { backgroundColor: color },
      ]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <Text style={styles.text}>
        {icon}  {title}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    padding: 18,
    borderRadius: 15,
    marginBottom: 15,
    alignItems: 'center',
  },
  text: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: 'bold',
  },
});
```

4. ResultBox.js
- Hiển thị kết quả thao tác của người dùng.
- Nhận dữ liệu thông qua thuộc tính result.
- Tự động cập nhật nội dung khi trạng thái thay đổi.
(CODE)

```
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function ResultBox({ result }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        📋 Kết quả thao tác
      </Text>

      <Text style={styles.result}>
        {result}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#20263B',
    padding: 22,
    borderRadius: 20,
    marginTop: 25,
    borderWidth: 1,
    borderColor: '#3730A3',
  },
  title: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  result: {
    color: '#A5B4FC',
    fontSize: 16,
    lineHeight: 24,
  },
});
```

---

Ket Qua:

<img width="1917" height="1080" alt="image" src="https://github.com/user-attachments/assets/a6041fe6-fb0d-4a94-8629-df9d5f49354f" />

<img width="1920" height="1038" alt="image" src="https://github.com/user-attachments/assets/a6a25d31-923f-40ad-bfd7-d444f404e4f3" />

<img width="1920" height="1030" alt="image" src="https://github.com/user-attachments/assets/0d913952-bb54-41f0-92c2-35173828bbf9" />

<img width="1916" height="1029" alt="image" src="https://github.com/user-attachments/assets/36f86abe-460a-4918-989c-e0fb7a6fe8c0" />
