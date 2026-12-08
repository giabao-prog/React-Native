
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  StatusBar,
} from 'react-native';

export default function App() {
  const [noidung, setNoidung] = useState('');
  const [ketqua, setKetqua] = useState('');

  const luuNoiDung = () => {
    const text = noidung.trim();

    if (text !== '') {
      setKetqua(text);
    }
  };

  const xoaNoiDung = () => {
    setNoidung('');
    setKetqua('');
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >

        <View style={styles.top}>
          <View>
            <Text style={styles.smallTitle}>
              MY NOTES
            </Text>

            <Text style={styles.mainTitle}>
              Ghi nhớ nhanh
            </Text>
          </View>

          <View style={styles.avatar}>
            <Text style={styles.avatarText}>
              B
            </Text>
          </View>
        </View>

        <View style={styles.banner}>
          <View>
            <Text style={styles.bannerTitle}>
              ✨ Mục Tiêu hôm nay
            </Text>

            <Text style={styles.bannerText}>
              Lưu lại những điều quan trọng
            </Text>
          </View>

          <Text style={styles.bannerIcon}>
            📝
          </Text>
        </View>

        <Text style={styles.sectionTitle}>
          Tạo ghi chú mới
        </Text>

        <View style={styles.noteCard}>

          <Text style={styles.label}>
            NỘI DUNG
          </Text>

          <TextInput
            style={styles.input}
            placeholder="Bạn muốn ghi nhớ điều gì?"
            placeholderTextColor="#9CA3AF"
            value={noidung}
            onChangeText={setNoidung}
            multiline
          />

          <View style={styles.inputBottom}>
            <Text style={styles.character}>
              {noidung.length} ký tự
            </Text>

            <Text style={styles.memo}>
              NOTE_01
            </Text>
          </View>

        </View>

        <View style={styles.buttonRow}>

          <TouchableOpacity
            style={styles.saveButton}
            onPress={luuNoiDung}
            activeOpacity={0.8}
          >
            <Text style={styles.saveButtonText}>
              ✓  Lưu ghi chú
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.deleteButton}
            onPress={xoaNoiDung}
            activeOpacity={0.8}
          >
            <Text style={styles.deleteButtonText}>
              Xóa
            </Text>
          </TouchableOpacity>

        </View>

        <View style={styles.savedHeader}>
          <Text style={styles.sectionTitle}>
            Ghi chú đã lưu
          </Text>

          <View style={styles.numberBox}>
            <Text style={styles.number}>
              {ketqua === '' ? '0' : '1'}
            </Text>
          </View>
        </View>

        <View style={styles.resultCard}>

          <View style={styles.resultIcon}>
            <Text style={styles.resultIconText}>
              ✓
            </Text>
          </View>

          <View style={styles.resultContent}>

            <Text style={styles.resultLabel}>
              {ketqua === ''
                ? 'Chưa có ghi chú'
                : 'Ghi chú của bạn'}
            </Text>

            <Text style={styles.resultText}>
              {ketqua === ''
                ? 'Nội dung bạn lưu sẽ xuất hiện ở đây.'
                : ketqua}
            </Text>

            <Text style={styles.resultStatus}>
              {ketqua === ''
                ? '○ Đang chờ nội dung'
                : '● Đã lưu thành công'}
            </Text>

          </View>

        </View>

        <View style={styles.tip}>
          <Text style={styles.tipIcon}>
            💡
          </Text>

          <View style={styles.tipContent}>
            <Text style={styles.tipTitle}>
              Mẹo nhỏ
            </Text>

            <Text style={styles.tipText}>
              Hãy ghi lại những việc quan trọng để
              bạn không bỏ quên chúng.
            </Text>
          </View>
        </View>

        <Text style={styles.footer}>
          Simple notes • Made with React Native
        </Text>

      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F7FB',
  },

  content: {
    padding: 22,
    paddingTop: 45,
    paddingBottom: 40,
  },

  top: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 25,
  },

  smallTitle: {
    color: '#6366F1',
    fontSize: 11,
    fontWeight: 'bold',
    letterSpacing: 2,
    marginBottom: 5,
  },

  mainTitle: {
    color: '#111827',
    fontSize: 28,
    fontWeight: 'bold',
  },

  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#6366F1',
    justifyContent: 'center',
    alignItems: 'center',
  },

  avatarText: {
    color: '#FFFFFF',
    fontSize: 19,
    fontWeight: 'bold',
  },

  banner: {
    backgroundColor: '#6366F1',
    borderRadius: 20,
    padding: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 28,
  },

  bannerTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 7,
  },

  bannerText: {
    color: '#E0E7FF',
    fontSize: 13,
  },

  bannerIcon: {
    fontSize: 42,
  },

  sectionTitle: {
    color: '#111827',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 13,
  },

  noteCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 18,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },

  label: {
    color: '#6B7280',
    fontSize: 11,
    fontWeight: 'bold',
    letterSpacing: 1,
    marginBottom: 10,
  },

  input: {
    height: 130,
    backgroundColor: '#F9FAFB',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    padding: 14,
    color: '#111827',
    fontSize: 15,
    textAlignVertical: 'top',
  },

  inputBottom: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },

  character: {
    color: '#9CA3AF',
    fontSize: 12,
  },

  memo: {
    color: '#6366F1',
    fontSize: 11,
    fontWeight: 'bold',
  },

  buttonRow: {
    flexDirection: 'row',
    gap: 10,
    marginVertical: 20,
  },

  saveButton: {
    flex: 1,
    backgroundColor: '#6366F1',
    borderRadius: 13,
    paddingVertical: 15,
  },

  saveButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: 'bold',
    textAlign: 'center',
  },

  deleteButton: {
    width: 90,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 13,
    paddingVertical: 15,
  },

  deleteButtonText: {
    color: '#EF4444',
    fontSize: 15,
    fontWeight: 'bold',
    textAlign: 'center',
  },

  savedHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 13,
  },

  numberBox: {
    minWidth: 32,
    height: 32,
    borderRadius: 10,
    backgroundColor: '#E0E7FF',
    justifyContent: 'center',
    alignItems: 'center',
  },

  number: {
    color: '#6366F1',
    fontSize: 14,
    fontWeight: 'bold',
  },

  resultCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 18,
    flexDirection: 'row',
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },

  resultIcon: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: '#DCFCE7',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 13,
  },

  resultIconText: {
    color: '#16A34A',
    fontSize: 20,
    fontWeight: 'bold',
  },

  resultContent: {
    flex: 1,
  },

  resultLabel: {
    color: '#374151',
    fontSize: 13,
    fontWeight: 'bold',
    marginBottom: 7,
  },

  resultText: {
    color: '#111827',
    fontSize: 15,
    lineHeight: 23,
  },

  resultStatus: {
    color: '#16A34A',
    fontSize: 11,
    marginTop: 12,
  },

  tip: {
    backgroundColor: '#FFF7ED',
    borderRadius: 16,
    padding: 15,
    marginTop: 20,
    flexDirection: 'row',
    borderWidth: 1,
    borderColor: '#FED7AA',
  },

  tipIcon: {
    fontSize: 25,
    marginRight: 12,
  },

  tipContent: {
    flex: 1,
  },

  tipTitle: {
    color: '#C2410C',
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 4,
  },

  tipText: {
    color: '#9A3412',
    fontSize: 12,
    lineHeight: 19,
  },

  footer: {
    color: '#9CA3AF',
    fontSize: 11,
    textAlign: 'center',
    marginTop: 25,
  },
});
