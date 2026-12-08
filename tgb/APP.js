import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  StatusBar,
  Keyboard,
} from 'react-native';

export default function App() {
  const [noidung, setNoidung] = useState('');
  const [ketqua, setKetqua] = useState('');

  const luuNoiDung = () => {
    const text = noidung.trim();
    if (text !== '') {
      setKetqua(text);
      Keyboard.dismiss();
    }
  };

  const xoaNoiDung = () => {
    setNoidung('');
    setKetqua('');
    Keyboard.dismiss();
  };

  const daLuu = ketqua !== '';

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#050816" />

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* HEADER */}
        <View style={styles.header}>
          <View>
            <Text style={styles.brand}>CYBER MISSION</Text>
            <Text style={styles.title}>Bảng điều khiển cá nhân</Text>
            <Text style={styles.subtitle}>
              Theo dõi nhiệm vụ mỗi ngày theo phong cách công nghệ
            </Text>
          </View>

          <View style={styles.avatar}>
            <Text style={styles.avatarText}>DA</Text>
          </View>
        </View>

        {/* HERO CARD */}
        <View style={styles.heroCard}>
          <View style={styles.heroGlowOne} />
          <View style={styles.heroGlowTwo} />

          <View style={styles.heroLeft}>
            <Text style={styles.heroTag}>SYSTEM ACTIVE</Text>
            <Text style={styles.heroTitle}>Trần Gia Bảo</Text>
            <Text style={styles.heroText}>
              Hãy nhập mục tiêu cần ghi nhớ hôm nay.
            </Text>
          </View>

          <Text style={styles.heroEmoji}>⚡</Text>
        </View>

        {/* DASHBOARD */}
        <View style={styles.dashboardRow}>
          <View style={styles.dashboardCard}>
            <Text style={styles.dashboardLabel}>MISSION SAVED</Text>
            <Text style={styles.dashboardValue}>
              {daLuu ? '01' : '00'}
            </Text>
            <Text style={styles.dashboardHint}>Số nhiệm vụ đã lưu</Text>
          </View>

          <View style={styles.dashboardCard}>
            <Text style={styles.dashboardLabel}>TEXT LENGTH</Text>
            <Text style={styles.dashboardValue}>
              {String(noidung.length).padStart(2, '0')}
            </Text>
            <Text style={styles.dashboardHint}>Số ký tự đang nhập</Text>
          </View>
        </View>

        {/* FORM */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Nhập dữ liệu</Text>
          <Text style={styles.sectionCode}>MODULE_01</Text>
        </View>

        <View style={styles.editorCard}>
          <Text style={styles.label}>MISSION INPUT</Text>

          <TextInput
            style={styles.input}
            placeholder="Nhập nhiệm vụ cá nhân của bạn..."
            placeholderTextColor="#5C6A91"
            value={noidung}
            onChangeText={setNoidung}
            multiline
          />

          <View style={styles.editorFooter}>
            <Text style={styles.editorStatus}>
              {noidung.trim() === ''
                ? '○ Chưa nhập nội dung'
                : '● Đang soạn nhiệm vụ'}
            </Text>

            <Text style={styles.editorCount}>
              {noidung.length} ký tự
            </Text>
          </View>
        </View>

        {/* BUTTONS */}
        <View style={styles.buttonRow}>
          <TouchableOpacity
            style={styles.saveButton}
            onPress={luuNoiDung}
            activeOpacity={0.85}
          >
            <Text style={styles.saveButtonText}>Lưu nhiệm vụ</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.deleteButton}
            onPress={xoaNoiDung}
            activeOpacity={0.85}
          >
            <Text style={styles.deleteButtonText}>Xóa dữ liệu</Text>
          </TouchableOpacity>
        </View>

        {/* RESULT */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Kết quả hiển thị</Text>
          <Text style={styles.sectionCode}>OUTPUT_PANEL</Text>
        </View>

        <View style={styles.resultCard}>
          <View style={styles.resultTop}>
            <View style={[styles.signalDot, daLuu ? styles.greenDot : styles.grayDot]} />
            <Text style={styles.resultTopText}>
              {daLuu ? 'MISSION STORED SUCCESSFULLY' : 'WAITING FOR NEW DATA'}
            </Text>
          </View>

          <View style={styles.resultBox}>
            <Text style={styles.resultLabel}>MISSION OUTPUT</Text>

            <Text style={[styles.resultText, !daLuu && styles.resultEmpty]}>
              {daLuu
                ? ketqua
                : 'Chưa có dữ liệu nào được lưu. Nội dung sau khi bấm "Lưu nhiệm vụ" sẽ hiển thị tại đây.'}
            </Text>
          </View>

          <View style={styles.resultBottom}>
            <Text style={styles.resultId}>ID: CYBER-001</Text>
            <Text style={styles.resultState}>
              {daLuu ? '● SAVED' : '○ EMPTY'}
            </Text>
          </View>
        </View>

        {/* INFO */}
        <View style={styles.tipCard}>
          <Text style={styles.tipTitle}>Gợi ý sử dụng</Text>
          <Text style={styles.tipText}>
            Bạn có thể nhập mục tiêu học tập, công việc cần làm hoặc lời nhắc cá nhân
            rồi bấm Lưu nhiệm vụ để hiển thị ở bảng kết quả.
          </Text>
        </View>

        {/* FOOTER */}
        <Text style={styles.footer}>
          CYBER MISSION • React Native • Personal UI
        </Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#050816',
  },

  content: {
    padding: 20,
    paddingTop: 45,
    paddingBottom: 35,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 22,
  },

  brand: {
    color: '#00E5FF',
    fontSize: 12,
    fontWeight: 'bold',
    letterSpacing: 2.5,
    marginBottom: 8,
  },

  title: {
    color: '#FFFFFF',
    fontSize: 27,
    fontWeight: 'bold',
    marginBottom: 6,
  },

  subtitle: {
    color: '#9AA4D0',
    fontSize: 13,
    lineHeight: 20,
    maxWidth: 250,
  },

  avatar: {
    width: 50,
    height: 50,
    borderRadius: 14,
    backgroundColor: '#0E1730',
    borderWidth: 1,
    borderColor: '#00E5FF',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#00E5FF',
    shadowOpacity: 0.45,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 0 },
    elevation: 6,
  },

  avatarText: {
    color: '#00E5FF',
    fontSize: 18,
    fontWeight: 'bold',
  },

  heroCard: {
    backgroundColor: '#0B1126',
    borderRadius: 22,
    padding: 20,
    borderWidth: 1,
    borderColor: '#18244A',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    overflow: 'hidden',
    marginBottom: 18,
  },

  heroGlowOne: {
    position: 'absolute',
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: '#00E5FF22',
    top: -60,
    right: -50,
  },

  heroGlowTwo: {
    position: 'absolute',
    width: 130,
    height: 130,
    borderRadius: 65,
    backgroundColor: '#F7B50022',
    bottom: -55,
    right: 20,
  },

  heroLeft: {
    flex: 1,
    zIndex: 1,
  },

  heroTag: {
    color: '#F7B500',
    fontSize: 10,
    fontWeight: 'bold',
    letterSpacing: 2,
    marginBottom: 10,
  },

  heroTitle: {
    color: '#FFFFFF',
    fontSize: 21,
    fontWeight: 'bold',
    marginBottom: 8,
  },

  heroText: {
    color: '#AAB6E5',
    fontSize: 12,
    lineHeight: 19,
  },

  heroEmoji: {
    fontSize: 38,
    marginLeft: 12,
    zIndex: 1,
  },

  dashboardRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 24,
  },

  dashboardCard: {
    flex: 1,
    backgroundColor: '#0B1126',
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: '#18244A',
  },

  dashboardLabel: {
    color: '#7FDFFF',
    fontSize: 10,
    fontWeight: 'bold',
    letterSpacing: 1.5,
    marginBottom: 8,
  },

  dashboardValue: {
    color: '#FFFFFF',
    fontSize: 30,
    fontWeight: 'bold',
  },

  dashboardHint: {
    color: '#8F9AC5',
    fontSize: 11,
    marginTop: 6,
  },

  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },

  sectionTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },

  sectionCode: {
    color: '#00E5FF',
    fontSize: 10,
    fontWeight: 'bold',
    letterSpacing: 1.5,
  },

  editorCard: {
    backgroundColor: '#0B1126',
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: '#18244A',
  },

  label: {
    color: '#93A0D1',
    fontSize: 11,
    fontWeight: 'bold',
    letterSpacing: 1.2,
    marginBottom: 12,
  },

  input: {
    minHeight: 135,
    backgroundColor: '#060B18',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#1E2C59',
    padding: 14,
    color: '#FFFFFF',
    fontSize: 15,
    textAlignVertical: 'top',
    lineHeight: 22,
  },

  editorFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 12,
  },

  editorStatus: {
    color: '#F7B500',
    fontSize: 11,
  },

  editorCount: {
    color: '#8F9AC5',
    fontSize: 11,
  },

  buttonRow: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 16,
    marginBottom: 26,
  },

  saveButton: {
    flex: 1,
    backgroundColor: '#00E5FF',
    borderRadius: 14,
    paddingVertical: 15,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#00E5FF',
    shadowOpacity: 0.4,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 0 },
    elevation: 6,
  },

  saveButtonText: {
    color: '#04111F',
    fontSize: 15,
    fontWeight: 'bold',
  },

  deleteButton: {
    width: 120,
    backgroundColor: '#16121F',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#4B2A54',
    justifyContent: 'center',
    alignItems: 'center',
  },

  deleteButtonText: {
    color: '#FF7EDB',
    fontSize: 15,
    fontWeight: 'bold',
  },

  resultCard: {
    backgroundColor: '#0B1126',
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: '#18244A',
  },

  resultTop: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
  },

  signalDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginRight: 8,
  },

  greenDot: {
    backgroundColor: '#00F5A0',
  },

  grayDot: {
    backgroundColor: '#7F8AB2',
  },

  resultTopText: {
    color: '#9FB0E5',
    fontSize: 11,
    fontWeight: 'bold',
    letterSpacing: 1,
  },

  resultBox: {
    backgroundColor: '#060B18',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#1E2C59',
    padding: 14,
  },

  resultLabel: {
    color: '#00E5FF',
    fontSize: 10,
    fontWeight: 'bold',
    letterSpacing: 1.5,
    marginBottom: 10,
  },

  resultText: {
    color: '#FFFFFF',
    fontSize: 15,
    lineHeight: 23,
  },

  resultEmpty: {
    color: '#7F8AB2',
  },

  resultBottom: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 14,
  },

  resultId: {
    color: '#7F8AB2',
    fontSize: 10,
    fontWeight: 'bold',
    letterSpacing: 1.2,
  },

  resultState: {
    color: '#F7B500',
    fontSize: 10,
    fontWeight: 'bold',
  },

  tipCard: {
    backgroundColor: '#111827',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#24314F',
    marginTop: 20,
  },

  tipTitle: {
    color: '#F7B500',
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 7,
  },

  tipText: {
    color: '#AAB6E5',
    fontSize: 12,
    lineHeight: 20,
  },

  footer: {
    textAlign: 'center',
    color: '#66739E',
    fontSize: 11,
    marginTop: 26,
  },
});
