Link Expo:

https://snack.expo.dev/@trangiabao/settingsapp

`Code`

```

import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Switch,
  StyleSheet,
  ScrollView,
  Alert,
  Modal,
  ActivityIndicator,
  StatusBar,
} from 'react-native';

import AsyncStorage from '@react-native-async-storage/async-storage';
import { LinearGradient } from 'expo-linear-gradient';

const STORAGE_KEY = 'SettingsApp_Config';

const DEFAULT_SETTINGS = {
  fullName: '',
  email: '',
  language: 'Tiếng Việt',
  fontSize: 'Vừa',
  darkMode: false,
  notifications: true,
};

export default function App() {
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const [loading, setLoading] = useState(true);
  const [showReset, setShowReset] = useState(false);
  const [saveStatus, setSaveStatus] = useState('');

  // Khôi phục cấu hình khi mở ứng dụng
  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    try {
      const data = await AsyncStorage.getItem(STORAGE_KEY);

      if (data) {
        setSettings({
          ...DEFAULT_SETTINGS,
          ...JSON.parse(data),
        });
      }
    } catch (error) {
      Alert.alert('Lỗi', 'Không thể tải cấu hình.');
    } finally {
      setLoading(false);
    }
  };

  // Tự động lưu khi cấu hình thay đổi
  useEffect(() => {
    if (!loading) {
      saveSettings();
    }
  }, [settings, loading]);

  const saveSettings = async () => {
    try {
      await AsyncStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(settings)
      );
      setSaveStatus('✓ Đã lưu cấu hình');
    } catch (error) {
      setSaveStatus('Không thể lưu cấu hình');
    }
  };

  const updateSetting = (key, value) => {
    setSettings(previous => ({
      ...previous,
      [key]: value,
    }));
  };

  // Khôi phục mặc định
  const resetSettings = () => {
    setSettings({ ...DEFAULT_SETTINGS });
    setShowReset(false);
  };

  const dark = settings.darkMode;

  const colors = {
    background: dark ? '#0B1120' : '#F0F3FF',
    card: dark ? '#172033' : '#FFFFFF',
    text: dark ? '#F8FAFC' : '#172033',
    sub: dark ? '#94A3B8' : '#64748B',
    input: dark ? '#222E43' : '#F4F6FC',
    border: dark ? '#334155' : '#E2E8F0',
    primary: '#7864F5',
  };

  const fontSize =
    settings.fontSize === 'Nhỏ'
      ? 13
      : settings.fontSize === 'Lớn'
      ? 19
      : 15;

  const labelStyle = {
    color: colors.text,
    fontSize,
    fontWeight: '600',
    marginBottom: 10,
  };

  const inputStyle = [
    styles.input,
    {
      backgroundColor: colors.input,
      color: colors.text,
      borderColor: colors.border,
      fontSize,
    },
  ];

  const cardStyle = [
    styles.card,
    { backgroundColor: colors.card },
  ];

  const renderOptions = (key, options) => (
    <View style={styles.options}>
      {options.map(option => {
        const selected = settings[key] === option;

        return (
          <TouchableOpacity
            key={option}
            onPress={() => updateSetting(key, option)}
            style={[
              styles.option,
              {
                backgroundColor: selected
                  ? colors.primary
                  : colors.input,
                borderColor: selected
                  ? colors.primary
                  : colors.border,
              },
            ]}
          >
            <Text
              style={{
                color: selected ? '#FFFFFF' : colors.text,
                fontWeight: '600',
                fontSize,
              }}
            >
              {option}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );

  if (loading) {
    return (
      <View
        style={[
          styles.loading,
          { backgroundColor: colors.background },
        ]}
      >
        <ActivityIndicator size="large" color="#7864F5" />
        <Text style={{ color: colors.text, marginTop: 15 }}>
          Đang tải cấu hình...
        </Text>
      </View>
    );
  }

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: colors.background },
      ]}
    >
      <StatusBar
        barStyle={dark ? 'light-content' : 'dark-content'}
      />

      <ScrollView showsVerticalScrollIndicator={false}>
        <LinearGradient
          colors={
            dark
              ? ['#312E81', '#581C87']
              : ['#4338CA', '#8B5CF6', '#C084FC']
          }
          style={styles.header}
        >
          <Text style={styles.brand}>SETTINGS APP</Text>

          <Text style={styles.headerTitle}>
            Cài đặt cá nhân
          </Text>

          <Text style={styles.headerSub}>
            Cá nhân hóa trải nghiệm của bạn
          </Text>

          <View style={styles.profile}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>
                {settings.fullName.trim()
                  ? settings.fullName.trim()[0].toUpperCase()
                  : 'U'}
              </Text>
            </View>

            <View style={{ flex: 1 }}>
              <Text style={styles.profileName}>
                {settings.fullName || 'Người dùng'}
              </Text>

              <Text style={styles.profileEmail}>
                {settings.email || 'Chưa cập nhật email'}
              </Text>
            </View>
          </View>
        </LinearGradient>

        <View style={styles.content}>
          {/* Thông tin cá nhân */}
          <View style={cardStyle}>
            <Text style={[styles.section, { color: colors.text }]}>
              👤 Thông tin cá nhân
            </Text>

            <Text style={labelStyle}>Họ và tên</Text>

            <TextInput
              style={inputStyle}
              placeholder="Nhập họ và tên"
              placeholderTextColor={colors.sub}
              value={settings.fullName}
              onChangeText={value =>
                updateSetting('fullName', value)
              }
            />

            <Text style={labelStyle}>Địa chỉ email</Text>

            <TextInput
              style={inputStyle}
              placeholder="example@gmail.com"
              placeholderTextColor={colors.sub}
              keyboardType="email-address"
              autoCapitalize="none"
              value={settings.email}
              onChangeText={value =>
                updateSetting('email', value)
              }
            />
          </View>

          {/* Ngôn ngữ và cỡ chữ */}
          <View style={cardStyle}>
            <Text style={[styles.section, { color: colors.text }]}>
              🎨 Cá nhân hóa
            </Text>

            <Text style={labelStyle}>Ngôn ngữ</Text>

            {renderOptions('language', [
              'Tiếng Việt',
              'English',
            ])}

            <Text style={[labelStyle, { marginTop: 20 }]}>
              Cỡ chữ
            </Text>

            {renderOptions('fontSize', [
              'Nhỏ',
              'Vừa',
              'Lớn',
            ])}

            <View
              style={[
                styles.preview,
                { backgroundColor: colors.input },
              ]}
            >
              <Text
                style={{
                  color: colors.text,
                  fontSize,
                  textAlign: 'center',
                }}
              >
                {settings.language === 'English'
                  ? 'Welcome to SettingsApp!'
                  : 'Chào mừng bạn đến SettingsApp!'}
              </Text>
            </View>
          </View>

          {/* Tùy chọn hệ thống */}
          <View style={cardStyle}>
            <Text style={[styles.section, { color: colors.text }]}>
              ⚙️ Tùy chọn hệ thống
            </Text>

            <View style={styles.switchRow}>
              <View style={{ flex: 1 }}>
                <Text style={labelStyle}>
                  {dark ? '🌙' : '☀️'} Chế độ tối
                </Text>

                <Text
                  style={{
                    color: colors.sub,
                    fontSize: fontSize - 2,
                  }}
                >
                  {dark
                    ? 'Đang sử dụng giao diện tối'
                    : 'Đang sử dụng giao diện sáng'}
                </Text>
              </View>

              <Switch
                value={settings.darkMode}
                onValueChange={value =>
                  updateSetting('darkMode', value)
                }
                trackColor={{
                  false: '#CBD5E1',
                  true: '#A78BFA',
                }}
                thumbColor={
                  dark ? '#7864F5' : '#FFFFFF'
                }
              />
            </View>

            <View
              style={[
                styles.divider,
                { backgroundColor: colors.border },
              ]}
            />

            <View style={styles.switchRow}>
              <View style={{ flex: 1 }}>
                <Text style={labelStyle}>
                  🔔 Thông báo
                </Text>

                <Text
                  style={{
                    color: colors.sub,
                    fontSize: fontSize - 2,
                  }}
                >
                  {settings.notifications
                    ? 'Đã bật thông báo'
                    : 'Đã tắt thông báo'}
                </Text>
              </View>

              <Switch
                value={settings.notifications}
                onValueChange={value =>
                  updateSetting('notifications', value)
                }
                trackColor={{
                  false: '#CBD5E1',
                  true: '#86EFAC',
                }}
                thumbColor={
                  settings.notifications
                    ? '#16A34A'
                    : '#FFFFFF'
                }
              />
            </View>
          </View>

          {/* Trạng thái lưu */}
          <View
            style={[
              styles.saved,
              {
                backgroundColor: dark
                  ? '#12372A'
                  : '#DCFCE7',
              },
            ]}
          >
            <Text
              style={{
                color: dark ? '#86EFAC' : '#15803D',
                fontWeight: '600',
              }}
            >
              {saveStatus || 'Đang lưu cấu hình...'}
            </Text>

            <Text
              style={{
                color: dark ? '#86EFAC' : '#15803D',
                fontSize: 12,
                marginTop: 5,
              }}
            >
              Dữ liệu được lưu bằng AsyncStorage
            </Text>
          </View>

          {/* Nút khôi phục */}
          <TouchableOpacity
            style={styles.resetButton}
            onPress={() => setShowReset(true)}
          >
            <Text style={styles.resetText}>
              ↻ Khôi phục cài đặt mặc định
            </Text>
          </TouchableOpacity>

          <Text
            style={[
              styles.footer,
              { color: colors.sub },
            ]}
          >
            SETTINGS APP • PHIÊN BẢN 1.0
          </Text>
        </View>
      </ScrollView>

      {/* Hộp thoại xác nhận */}
      <Modal
        visible={showReset}
        transparent
        animationType="fade"
        onRequestClose={() => setShowReset(false)}
      >
        <View style={styles.overlay}>
          <View
            style={[
              styles.modal,
              { backgroundColor: colors.card },
            ]}
          >
            <Text style={styles.warning}>⚠️</Text>

            <Text
              style={[
                styles.modalTitle,
                { color: colors.text },
              ]}
            >
              Khôi phục cài đặt?
            </Text>

            <Text
              style={[
                styles.modalSub,
                { color: colors.sub },
              ]}
            >
              Toàn bộ thông tin và tùy chọn cá nhân sẽ
              được đưa về trạng thái mặc định.
            </Text>

            <View style={styles.options}>
              <TouchableOpacity
                style={[
                  styles.modalButton,
                  { backgroundColor: colors.input },
                ]}
                onPress={() => setShowReset(false)}
              >
                <Text style={{ color: colors.text }}>
                  Hủy bỏ
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[
                  styles.modalButton,
                  { backgroundColor: '#EF4444' },
                ]}
                onPress={resetSettings}
              >
                <Text
                  style={{
                    color: '#FFFFFF',
                    fontWeight: 'bold',
                  }}
                >
                  Xác nhận
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  loading: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  header: {
    paddingTop: 55,
    paddingHorizontal: 24,
    paddingBottom: 35,
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
  },
  brand: {
    color: '#DDD6FE',
    fontSize: 11,
    fontWeight: 'bold',
    letterSpacing: 3,
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 29,
    fontWeight: 'bold',
    marginTop: 10,
  },
  headerSub: {
    color: '#EDE9FE',
    fontSize: 13,
    marginTop: 7,
  },
  profile: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.17)',
    padding: 15,
    borderRadius: 20,
    marginTop: 25,
  },
  avatar: {
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 15,
  },
  avatarText: {
    color: '#6D28D9',
    fontSize: 26,
    fontWeight: 'bold',
  },
  profileName: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: 'bold',
  },
  profileEmail: {
    color: '#EDE9FE',
    fontSize: 12,
    marginTop: 5,
  },
  content: {
    padding: 18,
  },
  card: {
    borderRadius: 22,
    padding: 20,
    marginBottom: 17,
    elevation: 3,
    shadowColor: '#6366F1',
    shadowOpacity: 0.08,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
  },
  section: {
    fontSize: 19,
    fontWeight: 'bold',
    marginBottom: 22,
  },
  input: {
    borderWidth: 1,
    borderRadius: 13,
    padding: 14,
    marginBottom: 15,
  },
  options: {
    flexDirection: 'row',
    gap: 8,
  },
  option: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 13,
    borderRadius: 12,
    borderWidth: 1,
  },
  preview: {
    marginTop: 16,
    padding: 15,
    borderRadius: 12,
  },
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  divider: {
    height: 1,
    marginVertical: 20,
  },
  saved: {
    padding: 16,
    borderRadius: 15,
    alignItems: 'center',
    marginBottom: 16,
  },
  resetButton: {
    backgroundColor: '#FEE2E2',
    padding: 17,
    borderRadius: 15,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#FECACA',
  },
  resetText: {
    color: '#DC2626',
    fontWeight: 'bold',
    fontSize: 14,
  },
  footer: {
    textAlign: 'center',
    fontSize: 10,
    letterSpacing: 2,
    marginVertical: 25,
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.65)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 25,
  },
  modal: {
    width: '100%',
    maxWidth: 400,
    padding: 25,
    borderRadius: 25,
  },
  warning: {
    fontSize: 40,
    textAlign: 'center',
    marginBottom: 15,
  },
  modalTitle: {
    fontSize: 21,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  modalSub: {
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 22,
    marginVertical: 20,
  },
  modalButton: {
    flex: 1,
    padding: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
});
```

---

```
{
  "dependencies": {
    "@react-native-async-storage/async-storage": "2.2.0",
    "expo-linear-gradient": "~56.0.4"
  }
}
```

---

Ket Qua

|<img width="420" height="717" alt="image" src="https://github.com/user-attachments/assets/5ec3f484-3d73-4b69-9523-b380d5faaf9f" />|

|<img width="417" height="718" alt="image" src="https://github.com/user-attachments/assets/7ebfd4bb-1b44-42f3-b309-f74a42151928" />|

|<img width="420" height="711" alt="image" src="https://github.com/user-attachments/assets/32899674-cf10-4d47-b74c-854a1a25b96b" />|

|<img width="420" height="713" alt="image" src="https://github.com/user-attachments/assets/1ad51c45-c89e-45cc-8741-56c179e29210" />|
