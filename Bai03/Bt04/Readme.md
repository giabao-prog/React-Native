Link EXPO:

"https://snack.expo.dev/@trangiabao/-profileapp"

1. App.js
- Là thành phần chính, điều khiển toàn bộ hoạt động của ứng dụng.
- Quản lý trạng thái thông tin sinh viên bằng useState.
- Sử dụng useEffect để tự động đọc dữ liệu khi mở ứng dụng.
- Kiểm tra thông tin bắt buộc và định dạng email.
- Thực hiện lưu, cập nhật và xóa hồ sơ bằng AsyncStorage.
- Hiển thị thông báo và hộp thoại xác nhận trước khi xóa.
- Kết nối các Component để tạo thành giao diện hoàn chỉnh.
(code)

```

import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  StatusBar,
  Keyboard,
  Modal,
  ActivityIndicator,
} from 'react-native';

import AsyncStorage from '@react-native-async-storage/async-storage';

import ProfileHeader from './components/ProfileHeader';
import ProfileForm from './components/ProfileForm';
import ProfileCard from './components/ProfileCard';
import ActionButton from './components/ActionButton';

const STORAGE_KEY = 'STUDENT_PROFILE';

const EMPTY_PROFILE = {
  studentId: '',
  fullName: '',
  className: '',
  email: '',
  hobbies: '',
};

export default function App() {
  const [profile, setProfile] = useState({ ...EMPTY_PROFILE });
  const [savedProfile, setSavedProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [showDelete, setShowDelete] = useState(false);
  const [message, setMessage] = useState('');
  const [isError, setIsError] = useState(false);

  useEffect(() => {
    loadProfile();
  }, []);

  const notify = (text, error = false) => {
    setMessage(text);
    setIsError(error);
  };

  const loadProfile = async () => {
    try {
      const data = await AsyncStorage.getItem(STORAGE_KEY);

      if (data) {
        const student = JSON.parse(data);

        setProfile(student);
        setSavedProfile(student);
        notify('Đã tải thông tin hồ sơ!');
      }
    } catch (error) {
      notify('Không thể đọc dữ liệu đã lưu!', true);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (field, value) => {
    setProfile((previous) => ({
      ...previous,
      [field]: value,
    }));

    setMessage('');
  };

  const validateProfile = () => {
    if (
      !profile.studentId.trim() ||
      !profile.fullName.trim() ||
      !profile.className.trim() ||
      !profile.email.trim() ||
      !profile.hobbies.trim()
    ) {
      notify('Vui lòng nhập đầy đủ thông tin!', true);
      return false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(profile.email.trim())) {
      notify('Địa chỉ email không hợp lệ!', true);
      return false;
    }

    return true;
  };

  const saveProfile = async () => {
    Keyboard.dismiss();

    if (!validateProfile()) return;

    setBusy(true);

    try {
      const cleanProfile = {
        studentId: profile.studentId.trim(),
        fullName: profile.fullName.trim(),
        className: profile.className.trim(),
        email: profile.email.trim(),
        hobbies: profile.hobbies.trim(),
      };

      await AsyncStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(cleanProfile)
      );

      setProfile(cleanProfile);
      setSavedProfile(cleanProfile);

      notify(
        savedProfile
          ? 'Cập nhật hồ sơ thành công!'
          : 'Lưu hồ sơ thành công!'
      );
    } catch (error) {
      notify('Không thể lưu hồ sơ!', true);
    } finally {
      setBusy(false);
    }
  };

  const deleteProfile = async () => {
    setShowDelete(false);
    setBusy(true);

    try {
      await AsyncStorage.removeItem(STORAGE_KEY);

      setProfile({ ...EMPTY_PROFILE });
      setSavedProfile(null);

      notify('Đã xóa hồ sơ thành công!');
    } catch (error) {
      notify('Không thể xóa hồ sơ!', true);
    } finally {
      setBusy(false);
    }
  };

  if (loading) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color="#818cf8" />
        <Text style={styles.loadingText}>
          Đang tải hồ sơ...
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar
        barStyle="light-content"
        backgroundColor="#0f172a"
      />

      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <ProfileHeader />

        <ProfileForm
          profile={profile}
          onChange={handleChange}
        />

        {message !== '' && (
          <View
            style={[
              styles.messageBox,
              {
                backgroundColor: isError
                  ? '#450a0a'
                  : '#064e3b',
              },
            ]}
          >
            <Text
              style={{
                color: isError ? '#fca5a5' : '#6ee7b7',
                fontWeight: '600',
              }}
            >
              {message}
            </Text>
          </View>
        )}

        <ActionButton
          title={
            busy
              ? 'Đang xử lý...'
              : savedProfile
              ? '✎ Cập nhật hồ sơ'
              : '✓ Lưu hồ sơ'
          }
          onPress={saveProfile}
          disabled={busy}
        />

        <ActionButton
          title="Xóa hồ sơ"
          color="#dc2626"
          disabled={!savedProfile || busy}
          onPress={() => {
            Keyboard.dismiss();
            setShowDelete(true);
          }}
        />

        <ProfileCard profile={savedProfile} />

        <Text style={styles.footer}>
          PROFILE APP | React Native & AsyncStorage
        </Text>
      </ScrollView>

      <Modal
        visible={showDelete}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setShowDelete(false)}
      >
        <View style={styles.overlay}>
          <View style={styles.dialog}>
            <Text style={styles.dialogIcon}>⚠️</Text>

            <Text style={styles.dialogTitle}>
              Xác nhận xóa
            </Text>

            <Text style={styles.dialogText}>
              Bạn có chắc chắn muốn xóa hồ sơ sinh viên?
              Thông tin đã xóa sẽ không thể khôi phục.
            </Text>

            <ActionButton
              title="Xác nhận xóa"
              color="#dc2626"
              onPress={deleteProfile}
            />

            <ActionButton
              title="Hủy bỏ"
              color="#475569"
              onPress={() => setShowDelete(false)}
            />
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f172a',
  },
  content: {
    padding: 20,
    paddingTop: 35,
    paddingBottom: 40,
  },
  loading: {
    flex: 1,
    backgroundColor: '#0f172a',
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    color: '#ffffff',
    marginTop: 15,
  },
  messageBox: {
    padding: 14,
    borderRadius: 10,
    marginBottom: 15,
  },
  footer: {
    color: '#64748b',
    fontSize: 12,
    textAlign: 'center',
    marginTop: 25,
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.75)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 25,
  },
  dialog: {
    width: '100%',
    maxWidth: 400,
    backgroundColor: '#1e293b',
    padding: 25,
    borderRadius: 22,
  },
  dialogIcon: {
    fontSize: 45,
    textAlign: 'center',
  },
  dialogTitle: {
    fontSize: 23,
    fontWeight: 'bold',
    color: '#ffffff',
    textAlign: 'center',
    marginVertical: 15,
  },
  dialogText: {
    color: '#cbd5e1',
    textAlign: 'center',
    lineHeight: 23,
    marginBottom: 22,
  },
});

```

2. ProfileHeader.js
- Hiển thị biểu tượng đại diện và tên ứng dụng ProfileApp.
- Hiển thị tiêu đề quản lý hồ sơ sinh viên.
- Tạo phần đầu giao diện đẹp mắt.
(code)

```

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function ProfileHeader() {
  return (
    <View style={styles.container}>
      <View style={styles.avatar}>
        <Text style={styles.icon}>👤</Text>
      </View>

      <Text style={styles.title}>PROFILE APP</Text>
      <Text style={styles.subtitle}>
        Quản lý hồ sơ sinh viên
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    paddingVertical: 25,
  },
  avatar: {
    width: 85,
    height: 85,
    borderRadius: 45,
    backgroundColor: '#6366f1',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  icon: {
    fontSize: 42,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#ffffff',
    letterSpacing: 2,
  },
  subtitle: {
    color: '#a5b4fc',
    fontSize: 15,
    marginTop: 6,
  },
});

```

3. ProfileInput.js
- Xây dựng ô nhập liệu có thể tái sử dụng.
- Hiển thị tên trường, nội dung và văn bản gợi ý.
- Tiếp nhận dữ liệu người dùng nhập.
- Hỗ trợ nhập email và văn bản nhiều dòng.
(code)

```

import React from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';

export default function ProfileInput({
  label,
  value,
  onChangeText,
  placeholder,
  keyboardType = 'default',
  multiline = false,
}) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>

      <TextInput
        style={[
          styles.input,
          multiline && styles.multiline,
        ]}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor="#64748b"
        keyboardType={keyboardType}
        multiline={multiline}
        autoCapitalize={
          keyboardType === 'email-address' ? 'none' : 'sentences'
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  label: {
    color: '#cbd5e1',
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#1e293b',
    borderWidth: 1,
    borderColor: '#334155',
    borderRadius: 12,
    padding: 14,
    color: '#ffffff',
    fontSize: 16,
  },
  multiline: {
    minHeight: 85,
    textAlignVertical: 'top',
  },
});

```

4. ProfileForm.js
- Tổ chức biểu mẫu nhập thông tin sinh viên.
- Hiển thị các trường mã sinh viên, họ tên, lớp, email và sở thích.
- Sử dụng lại Component ProfileInput.
- Truyền dữ liệu người dùng nhập về App.js.
(code)

```

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import ProfileInput from './ProfileInput';

export default function ProfileForm({ profile, onChange }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Thông tin cá nhân</Text>

      <ProfileInput
        label="Mã sinh viên *"
        value={profile.studentId}
        placeholder="Nhập mã sinh viên"
        onChangeText={(text) => onChange('studentId', text)}
      />

      <ProfileInput
        label="Họ và tên *"
        value={profile.fullName}
        placeholder="Nhập họ và tên"
        onChangeText={(text) => onChange('fullName', text)}
      />

      <ProfileInput
        label="Lớp *"
        value={profile.className}
        placeholder="Nhập tên lớp"
        onChangeText={(text) => onChange('className', text)}
      />

      <ProfileInput
        label="Email *"
        value={profile.email}
        placeholder="Nhập địa chỉ email"
        keyboardType="email-address"
        onChangeText={(text) => onChange('email', text)}
      />

      <ProfileInput
        label="Sở thích *"
        value={profile.hobbies}
        placeholder="Nhập sở thích của bạn"
        multiline={true}
        onChangeText={(text) => onChange('hobbies', text)}
      />

      <Text style={styles.note}>
        * Thông tin bắt buộc
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#172033',
    borderRadius: 20,
    padding: 18,
    marginBottom: 18,
  },
  title: {
    fontSize: 21,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 20,
  },
  note: {
    color: '#94a3b8',
    fontSize: 12,
  },
});

```

5. ProfileCard.js
- Hiển thị thông tin hồ sơ sinh viên đã lưu.
- Tự động thay đổi nội dung khi hồ sơ được cập nhật.
- Ẩn thẻ thông tin khi hồ sơ bị xóa.
(code)

```

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function ProfileCard({ profile }) {
  if (!profile) return null;

  const items = [
    ['Mã sinh viên', profile.studentId],
    ['Họ và tên', profile.fullName],
    ['Lớp', profile.className],
    ['Email', profile.email],
    ['Sở thích', profile.hobbies],
  ];

  return (
    <View style={styles.card}>
      <Text style={styles.title}>✓ Hồ sơ đã lưu</Text>

      {items.map(([label, value]) => (
        <View key={label} style={styles.row}>
          <Text style={styles.label}>{label}</Text>
          <Text style={styles.value}>{value}</Text>
        </View>
      ))}

      <Text style={styles.status}>
        Dữ liệu được lưu bằng AsyncStorage
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#172033',
    borderRadius: 20,
    padding: 20,
    marginTop: 20,
    borderWidth: 1,
    borderColor: '#34d399',
  },
  title: {
    fontSize: 21,
    fontWeight: 'bold',
    color: '#34d399',
    marginBottom: 15,
  },
  row: {
    borderBottomWidth: 1,
    borderBottomColor: '#334155',
    paddingVertical: 10,
  },
  label: {
    color: '#94a3b8',
    fontSize: 13,
  },
  value: {
    color: '#ffffff',
    fontSize: 16,
    marginTop: 5,
  },
  status: {
    color: '#34d399',
    fontSize: 12,
    marginTop: 15,
  },
});

```

6. ActionButton.js
- Xây dựng các nút chức năng có thể tái sử dụng.
- Hiển thị nút lưu, cập nhật, xóa, xác nhận và hủy bỏ.
- Cho phép tùy chỉnh nội dung, màu sắc và trạng thái nút.
- Tiếp nhận thao tác nhấn nút của người dùng.
(code)

```

import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';

export default function ActionButton({
  title,
  onPress,
  color = '#6366f1',
  disabled = false,
}) {
  return (
    <TouchableOpacity
      style={[
        styles.button,
        { backgroundColor: color },
        disabled && { opacity: 0.5 },
      ]}
      onPress={onPress}
      disabled={disabled}
      activeOpacity={0.8}
    >
      <Text style={styles.text}>{title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 12,
  },
  text: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

```

---

Ket qua:

[<img width="419" height="717" alt="image" src="https://github.com/user-attachments/assets/8e0bac52-b1b2-4c30-b511-089e962b37e8" />]

[<img width="421" height="716" alt="image" src="https://github.com/user-attachments/assets/726e6e42-b0f5-4a99-8182-422bc0bb3a23" />]

[<img width="419" height="713" alt="image" src="https://github.com/user-attachments/assets/81587f98-4075-438b-89da-225bee8fd085" />]

[<img width="421" height="715" alt="image" src="https://github.com/user-attachments/assets/86f60c62-8aaf-4a9f-ad4b-d1487cac76bb" />]
