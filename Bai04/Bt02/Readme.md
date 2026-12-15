Link Expo

https://snack.expo.dev/@trangiabao/notebookapp

`Code`

```

import React, { useState, useEffect, useRef } from 'react';
import {
  View, Text, TextInput, FlatList, TouchableOpacity,
  StyleSheet, Modal, ScrollView, Platform,
  StatusBar, ActivityIndicator, KeyboardAvoidingView
} from 'react-native';

import {
  SafeAreaProvider, SafeAreaView
} from 'react-native-safe-area-context';

import * as FileSystem from 'expo-file-system/legacy';

// ==================== DANH MỤC ====================

const CATEGORIES = [
  { name: 'Học tập', icon: '📚', bg: '#E0E7FF', color: '#4338CA' },
  { name: 'Công việc', icon: '💼', bg: '#D1FAE5', color: '#047857' },
  { name: 'Cá nhân', icon: '🌷', bg: '#FCE7F3', color: '#BE185D' },
  { name: 'Ý tưởng', icon: '💡', bg: '#FEF3C7', color: '#B45309' },
];

const NOTES = 'notes.json';
const BACKUP = 'notes_backup.json';

const EMPTY_FORM = {
  title: '',
  content: '',
  category: 'Học tập'
};

// Bộ nhớ dùng riêng khi xem thử trên Web
const webFiles = {};

// ==================== KIỂM TRA DỮ LIỆU ====================

function validateNotes(data) {
  if (!Array.isArray(data)) {
    throw new Error('Dữ liệu phải là một danh sách!');
  }

  const ids = new Set();

  for (const item of data) {
    if (
      !item ||
      typeof item.id !== 'string' ||
      !item.id.trim() ||
      ids.has(item.id) ||
      typeof item.title !== 'string' ||
      !item.title.trim() ||
      typeof item.content !== 'string' ||
      !item.content.trim() ||
      !CATEGORIES.some(c => c.name === item.category) ||
      typeof item.updatedAt !== 'string' ||
      isNaN(Date.parse(item.updatedAt))
    ) {
      throw new Error('Dữ liệu ghi chú không hợp lệ!');
    }

    ids.add(item.id);
  }

  return data;
}

// ==================== ĐỌC FILE JSON ====================

async function readFile(name) {
  let text;

  if (Platform.OS === 'web') {
    text = webFiles[name];

    if (text === undefined) return null;
  } else {
    if (!FileSystem.documentDirectory) {
      throw new Error('Không tìm thấy thư mục lưu trữ!');
    }

    const path = FileSystem.documentDirectory + name;
    const info = await FileSystem.getInfoAsync(path);

    if (!info.exists) return null;

    text = await FileSystem.readAsStringAsync(path);
  }

  let data;

  try {
    data = JSON.parse(text);
  } catch {
    throw new Error('Tệp JSON không hợp lệ!');
  }

  return validateNotes(data);
}

// ==================== GHI FILE JSON ====================

async function writeFile(name, data) {
  const text = JSON.stringify(validateNotes(data), null, 2);

  if (Platform.OS === 'web') {
    webFiles[name] = text;
  } else {
    if (!FileSystem.documentDirectory) {
      throw new Error('Không tìm thấy thư mục lưu trữ!');
    }

    await FileSystem.writeAsStringAsync(
      FileSystem.documentDirectory + name,
      text
    );
  }
}

// ==================== TẠO MÃ GHI CHÚ ====================

const createId = () =>
  'N-' + Date.now().toString(36).toUpperCase() +
  '-' + Math.random().toString(36).slice(2, 8).toUpperCase();

const normalize = text =>
  text.toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd');

// ==================== NÚT BẤM ====================

function Button({
  title, onPress, color = '#0F766E',
  textColor = '#FFFFFF', disabled = false
}) {
  return (
    <TouchableOpacity
      disabled={disabled}
      onPress={onPress}
      style={[
        styles.button,
        {
          backgroundColor: color,
          opacity: disabled ? 0.4 : 1
        }
      ]}
    >
      <Text style={[styles.buttonText, { color: textColor }]}>
        {title}
      </Text>
    </TouchableOpacity>
  );
}

// ==================== COMPONENT GHI CHÚ ====================

function NoteCard({ item, onEdit, onDelete, disabled }) {
  const cat = CATEGORIES.find(c => c.name === item.category);

  return (
    <View style={styles.noteCard}>

      <View style={styles.rowBetween}>
        <View style={[
          styles.tag,
          { backgroundColor: cat.bg }
        ]}>
          <Text style={{
            color: cat.color,
            fontWeight: 'bold',
            fontSize: 12
          }}>
            {cat.icon} {item.category}
          </Text>
        </View>

        <Text style={styles.noteId}>{item.id}</Text>
      </View>

      <Text style={styles.noteTitle}>
        {item.title}
      </Text>

      <Text style={styles.noteContent}>
        {item.content}
      </Text>

      <Text style={styles.date}>
        🕒 {new Date(item.updatedAt).toLocaleString('vi-VN')}
      </Text>

      <View style={styles.noteActions}>
        <Button
          title="✎ Chỉnh sửa"
          color="#E0F2FE"
          textColor="#0369A1"
          disabled={disabled}
          onPress={onEdit}
        />

        <Button
          title="✕ Xóa"
          color="#FEE2E2"
          textColor="#DC2626"
          disabled={disabled}
          onPress={onDelete}
        />
      </View>
    </View>
  );
}

// ==================== COMPONENT THỐNG KÊ ====================

function CategorySummary({ notes, selected, onSelect }) {
  return (
    <View>
      <View style={styles.rowBetween}>
        <Text style={styles.sectionTitle}>Danh mục</Text>

        <TouchableOpacity onPress={() => onSelect('Tất cả')}>
          <Text style={styles.link}>
            Tất cả ({notes.length})
          </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.categoryGrid}>
        {CATEGORIES.map(cat => (
          <TouchableOpacity
            key={cat.name}
            onPress={() => onSelect(
              selected === cat.name ? 'Tất cả' : cat.name
            )}
            style={[
              styles.categoryCard,
              { backgroundColor: cat.bg },
              selected === cat.name && {
                borderColor: cat.color
              }
            ]}
          >
            <Text style={{ fontSize: 28 }}>
              {cat.icon}
            </Text>

            <Text style={[
              styles.categoryCount,
              { color: cat.color }
            ]}>
              {notes.filter(n => n.category === cat.name).length}
            </Text>

            <Text style={{
              color: cat.color,
              fontWeight: 'bold'
            }}>
              {cat.name}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

// ==================== COMPONENT NHẬP GHI CHÚ ====================

function NoteEditor({
  visible, editing, form, setForm,
  onClose, onSave, busy, error
}) {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <KeyboardAvoidingView
        style={styles.overlay}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <View style={styles.modal}>
          <ScrollView keyboardShouldPersistTaps="handled">

            <Text style={styles.smallBrand}>
              ✦ KHÔNG GIAN CỦA BẠN
            </Text>

            <Text style={styles.modalTitle}>
              {editing ? 'Chỉnh sửa ghi chú' : 'Tạo ghi chú mới'}
            </Text>

            <Text style={styles.label}>Tiêu đề</Text>

            <TextInput
              style={styles.input}
              placeholder="Nhập tiêu đề ghi chú..."
              placeholderTextColor="#94A3B8"
              value={form.title}
              editable={!busy}
              onChangeText={title =>
                setForm(prev => ({ ...prev, title }))
              }
            />

            <Text style={styles.label}>Nội dung</Text>

            <TextInput
              style={[styles.input, styles.textArea]}
              placeholder="Hôm nay bạn muốn ghi lại điều gì?"
              placeholderTextColor="#94A3B8"
              multiline
              editable={!busy}
              value={form.content}
              onChangeText={content =>
                setForm(prev => ({ ...prev, content }))
              }
            />

            <Text style={styles.label}>Chọn danh mục</Text>

            <View style={styles.categoryGrid}>
              {CATEGORIES.map(cat => (
                <TouchableOpacity
                  key={cat.name}
                  disabled={busy}
                  onPress={() => setForm(prev => ({
                    ...prev,
                    category: cat.name
                  }))}
                  style={[
                    styles.categoryOption,
                    { backgroundColor: cat.bg },
                    form.category === cat.name && {
                      borderColor: cat.color
                    }
                  ]}
                >
                  <Text style={{
                    color: cat.color,
                    fontWeight: 'bold'
                  }}>
                    {cat.icon} {cat.name}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            {!!error && (
              <Text style={styles.error}>{error}</Text>
            )}

            <View style={styles.noteActions}>
              <Button
                title="Hủy bỏ"
                color="#E2E8F0"
                textColor="#334155"
                disabled={busy}
                onPress={onClose}
              />

              <Button
                title={busy ? 'Đang lưu...' : '✓ Lưu ghi chú'}
                disabled={busy}
                onPress={onSave}
              />
            </View>

          </ScrollView>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

// ==================== HỘP THOẠI XÁC NHẬN ====================

function ConfirmDialog({ confirm, onCancel, onAccept }) {
  return (
    <Modal
      visible={!!confirm}
      transparent
      animationType="fade"
      onRequestClose={onCancel}
    >
      <View style={styles.confirmOverlay}>
        <View style={styles.confirmBox}>

          <Text style={styles.modalTitle}>
            {confirm?.title}
          </Text>

          <Text style={styles.noteContent}>
            {confirm?.message}
          </Text>

          <View style={styles.noteActions}>
            <Button
              title="Hủy"
              color="#E2E8F0"
              textColor="#334155"
              onPress={onCancel}
            />

            <Button
              title="Xác nhận"
              color={confirm?.danger ? '#DC2626' : '#0F766E'}
              onPress={onAccept}
            />
          </View>

        </View>
      </View>
    </Modal>
  );
}

// ==================== COMPONENT CHÍNH ====================

function NotebookApp() {
  const [notes, setNotes] = useState([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('Tất cả');

  const [visible, setVisible] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);

  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [backupCount, setBackupCount] = useState(null);

  const [notice, setNotice] = useState('');
  const [noticeError, setNoticeError] = useState(false);
  const [error, setError] = useState('');
  const [confirm, setConfirm] = useState(null);

  const lock = useRef(false);
  const disabled = loading || busy;

  function notify(message, isError = false) {
    setNotice(message);
    setNoticeError(isError);
  }

  // ==================== ĐỌC DỮ LIỆU KHI MỞ APP ====================

  useEffect(() => {
    async function loadData() {
      let warnings = [];

      try {
        const data = await readFile(NOTES);

        if (data === null) {
          await writeFile(NOTES, []);
          setNotes([]);
        } else {
          setNotes(data);
        }
      } catch (e) {
        setNotes([]);
        warnings.push(
          'Không đọc được notes.json: ' + e.message
        );
      }

      try {
        const backup = await readFile(BACKUP);

        setBackupCount(
          backup === null ? null : backup.length
        );
      } catch (e) {
        warnings.push(
          'Bản sao lưu không hợp lệ: ' + e.message
        );
      }

      if (warnings.length) {
        notify(warnings.join('\n'), true);
      }

      setLoading(false);
    }

    loadData();
  }, []);

  // ==================== XỬ LÝ LỖI ====================

  async function execute(task) {
    if (lock.current || loading) return;

    lock.current = true;
    setBusy(true);

    try {
      await task();
    } catch (e) {
      notify(e.message || 'Đã xảy ra lỗi!', true);
    } finally {
      lock.current = false;
      setBusy(false);
    }
  }

  // ==================== LƯU DANH SÁCH ====================

  async function saveNotes(data) {
    await writeFile(NOTES, data);
    setNotes(data);
  }

  // ==================== THÊM GHI CHÚ ====================

  function addNote() {
    setEditing(null);
    setForm({ ...EMPTY_FORM });
    setError('');
    setVisible(true);
  }

  // ==================== SỬA GHI CHÚ ====================

  function editNote(item) {
    setEditing(item.id);

    setForm({
      title: item.title,
      content: item.content,
      category: item.category
    });

    setError('');
    setVisible(true);
  }

  // ==================== LƯU GHI CHÚ ====================

  function submitNote() {
    if (!form.title.trim() || !form.content.trim()) {
      setError('Vui lòng nhập đầy đủ tiêu đề và nội dung!');
      return;
    }

    execute(async () => {
      const item = {
        id: editing || createId(),
        title: form.title.trim(),
        content: form.content.trim(),
        category: form.category,
        updatedAt: new Date().toISOString()
      };

      const data = editing
        ? notes.map(n => n.id === editing ? item : n)
        : [item, ...notes];

      await saveNotes(data);

      setVisible(false);
      setSearch('');
      setCategory('Tất cả');

      notify(
        editing
          ? 'Cập nhật ghi chú thành công!'
          : 'Thêm ghi chú thành công!'
      );
    });
  }

  // ==================== XÓA GHI CHÚ ====================

  function deleteNote(item) {
    setConfirm({
      title: 'Xóa ghi chú?',
      message: `Bạn có muốn xóa "${item.title}" không?`,
      danger: true,
      action: () => execute(async () => {
        await saveNotes(
          notes.filter(n => n.id !== item.id)
        );

        notify('Đã xóa ghi chú thành công!');
      })
    });
  }

  // ==================== SAO LƯU ====================

  function backupNotes() {
    const action = () => execute(async () => {
      await writeFile(BACKUP, notes);

      setBackupCount(notes.length);

      notify(
        `Sao lưu thành công ${notes.length} ghi chú!`
      );
    });

    if (backupCount !== null) {
      setConfirm({
        title: 'Thay thế bản sao lưu?',
        message: 'Bản sao lưu cũ sẽ được thay thế.',
        action
      });
    } else {
      action();
    }
  }

  // ==================== KHÔI PHỤC ====================

  function restoreNotes() {
    setConfirm({
      title: 'Khôi phục dữ liệu?',
      message: 'Dữ liệu hiện tại sẽ được thay bằng bản sao lưu.',
      action: () => execute(async () => {
        const data = await readFile(BACKUP);

        if (data === null) {
          throw new Error('Chưa có bản sao lưu!');
        }

        await saveNotes(data);

        setBackupCount(data.length);
        setSearch('');
        setCategory('Tất cả');

        notify(
          `Khôi phục thành công ${data.length} ghi chú!`
        );
      })
    });
  }

  // ==================== XÓA TOÀN BỘ ====================

  function clearNotes() {
    setConfirm({
      title: 'Xóa toàn bộ dữ liệu?',
      message: 'Tất cả ghi chú sẽ bị xóa. Bản sao lưu vẫn được giữ nguyên.',
      danger: true,
      action: () => execute(async () => {
        await saveNotes([]);
        setSearch('');
        setCategory('Tất cả');

        notify('Đã xóa toàn bộ ghi chú!');
      })
    });
  }

  // ==================== TẠO 10 GHI CHÚ MẪU ====================

  function createSamples() {
    const samples = [
      ['Ôn tập React Native', 'Tìm hiểu component, props và state.', 'Học tập'],
      ['Bài tập Expo', 'Hoàn thành ứng dụng NotebookApp.', 'Học tập'],
      ['Lịch kiểm tra', 'Ôn tập kiến thức lập trình.', 'Học tập'],
      ['Kế hoạch tuần', 'Hoàn thành các công việc được giao.', 'Công việc'],
      ['Báo cáo dự án', 'Cập nhật tiến độ dự án.', 'Công việc'],
      ['Danh sách mua sắm', 'Mua trái cây và đồ dùng cá nhân.', 'Cá nhân'],
      ['Thói quen tốt', 'Đọc sách và tập thể dục mỗi ngày.', 'Cá nhân'],
      ['Kế hoạch cuối tuần', 'Đi chơi cùng bạn bè.', 'Cá nhân'],
      ['Ý tưởng ứng dụng', 'Xây dựng ứng dụng quản lý thời gian.', 'Ý tưởng'],
      ['Thiết kế giao diện', 'Thử phong cách giao diện hiện đại.', 'Ý tưởng']
    ];

    execute(async () => {
      const data = samples.map(([title, content, category]) => ({
        id: createId(),
        title,
        content,
        category,
        updatedAt: new Date().toISOString()
      }));

      await saveNotes([...data, ...notes]);

      setSearch('');
      setCategory('Tất cả');

      notify('Đã thêm thành công 10 ghi chú mẫu!');
    });
  }

  // ==================== TÌM KIẾM VÀ LỌC ====================

  const filtered = notes.filter(item => {
    const matchCategory =
      category === 'Tất cả' || item.category === category;

    const text = normalize(
      item.id + ' ' +
      item.title + ' ' +
      item.content + ' ' +
      item.category
    );

    return matchCategory &&
      text.includes(normalize(search.trim()));
  }).sort(
    (a, b) => Date.parse(b.updatedAt) - Date.parse(a.updatedAt)
  );

  // ==================== GIAO DIỆN CHÍNH ====================

  return (
    <SafeAreaView style={styles.container}>

      <StatusBar barStyle="dark-content" />

      <FlatList
        data={filtered}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.page}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}

        renderItem={({ item }) => (
          <NoteCard
            item={item}
            disabled={disabled}
            onEdit={() => editNote(item)}
            onDelete={() => deleteNote(item)}
          />
        )}

        ListHeaderComponent={
          <View>

            {/* BANNER */}

            <View style={styles.banner}>
              <View style={styles.circleOne} />
              <View style={styles.circleTwo} />

              <Text style={styles.brand}>
                ✦ NOTEBOOK / 01
              </Text>

              <Text style={styles.bannerTitle}>
                Sổ tay{'\n'}thông minh.
              </Text>

              <Text style={styles.subtitle}>
                Ghi lại hôm nay, nhớ mãi ngày mai.
              </Text>

              <View style={styles.bannerBottom}>
                <View>
                  <Text style={styles.total}>
                    {notes.length}
                  </Text>

                  <Text style={styles.subtitle}>
                    Ghi chú hiện có
                  </Text>
                </View>

                <TouchableOpacity
                  disabled={disabled}
                  style={[
                    styles.addButton,
                    { opacity: disabled ? 0.4 : 1 }
                  ]}
                  onPress={addNote}
                >
                  <Text style={styles.addText}>
                    ＋ Tạo ghi chú
                  </Text>
                </TouchableOpacity>
              </View>
            </View>

            {Platform.OS === 'web' && (
              <Text style={styles.webWarning}>
                Chế độ xem thử Web. Hãy sử dụng Expo Go
                trên điện thoại để kiểm thử lưu tệp JSON thật.
              </Text>
            )}

            {/* THỐNG KÊ DANH MỤC */}

            <CategorySummary
              notes={notes}
              selected={category}
              onSelect={setCategory}
            />

            {/* SAO LƯU VÀ KHÔI PHỤC */}

            <View style={styles.storageCard}>
              <View style={styles.rowBetween}>
                <Text style={styles.sectionTitle}>
                  ☁ Kho dữ liệu
                </Text>

                <Text style={styles.smallBrand}>JSON</Text>
              </View>

              <Text style={styles.storageText}>
                {backupCount === null
                  ? 'Chưa có bản sao lưu'
                  : `Bản sao lưu: ${backupCount} ghi chú`}
              </Text>

              <View style={styles.noteActions}>
                <Button
                  title="↓ Sao lưu"
                  color="#D1FAE5"
                  textColor="#047857"
                  disabled={disabled || !notes.length}
                  onPress={backupNotes}
                />

                <Button
                  title="↑ Khôi phục"
                  color="#E0E7FF"
                  textColor="#4338CA"
                  disabled={disabled}
                  onPress={restoreNotes}
                />
              </View>

              <View style={styles.noteActions}>
                <Button
                  title="＋ 10 ghi chú mẫu"
                  color="#FEF3C7"
                  textColor="#B45309"
                  disabled={disabled}
                  onPress={createSamples}
                />

                <Button
                  title="Xóa toàn bộ"
                  color="#FEE2E2"
                  textColor="#DC2626"
                  disabled={disabled || !notes.length}
                  onPress={clearNotes}
                />
              </View>
            </View>

            {/* THÔNG BÁO */}

            {!!notice && (
              <View style={[
                styles.notice,
                noticeError && {
                  backgroundColor: '#FEE2E2'
                }
              ]}>
                <Text style={[
                  styles.noticeText,
                  noticeError && { color: '#DC2626' }
                ]}>
                  {noticeError ? '⚠ ' : '✓ '}
                  {notice}
                </Text>

                <TouchableOpacity onPress={() => setNotice('')}>
                  <Text style={{ fontSize: 22 }}>×</Text>
                </TouchableOpacity>
              </View>
            )}

            {/* TÌM KIẾM */}

            <View style={styles.rowBetween}>
              <Text style={styles.sectionTitle}>
                Ghi chú của bạn
              </Text>

              <Text style={styles.link}>
                {filtered.length} kết quả
              </Text>
            </View>

            <View style={styles.searchBox}>
              <Text style={{ fontSize: 22 }}>⌕</Text>

              <TextInput
                style={styles.searchInput}
                placeholder="Tìm kiếm ghi chú..."
                placeholderTextColor="#94A3B8"
                value={search}
                onChangeText={setSearch}
              />

              {!!search && (
                <TouchableOpacity onPress={() => setSearch('')}>
                  <Text style={{ fontSize: 22 }}>×</Text>
                </TouchableOpacity>
              )}
            </View>

            {category !== 'Tất cả' && (
              <Text style={styles.filterText}>
                Đang lọc: {category}
              </Text>
            )}

          </View>
        }

        ListEmptyComponent={
          <View style={styles.empty}>
            {loading || busy ? (
              <ActivityIndicator
                size="large"
                color="#0F766E"
              />
            ) : (
              <>
                <Text style={{ fontSize: 45 }}>📝</Text>

                <Text style={styles.emptyTitle}>
                  {notes.length
                    ? 'Không tìm thấy ghi chú'
                    : 'Sổ tay đang trống'}
                </Text>

                <Text style={styles.emptyText}>
                  {notes.length
                    ? 'Hãy thử từ khóa khác.'
                    : 'Hãy tạo ghi chú đầu tiên của bạn.'}
                </Text>
              </>
            )}
          </View>
        }

        ListFooterComponent={
          <Text style={styles.footer}>
            ✦ NOTEBOOKAPP • SỔ TAY CỦA BẠN
          </Text>
        }
      />

      <NoteEditor
        visible={visible}
        editing={editing}
        form={form}
        setForm={setForm}
        busy={busy}
        error={error}
        onClose={() => {
          if (!busy) setVisible(false);
        }}
        onSave={submitNote}
      />

      <ConfirmDialog
        confirm={confirm}
        onCancel={() => setConfirm(null)}
        onAccept={() => {
          const action = confirm?.action;
          setConfirm(null);

          if (action) action();
        }}
      />

    </SafeAreaView>
  );
}

// ==================== APP ====================

export default function App() {
  return (
    <SafeAreaProvider>
      <NotebookApp />
    </SafeAreaProvider>
  );
}

// ==================== THIẾT KẾ GIAO DIỆN ====================

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#F1F5F2'
  },

  page: {
    padding: 18,
    paddingBottom: 35,
    width: '100%',
    maxWidth: 700,
    alignSelf: 'center'
  },

  banner: {
    backgroundColor: '#102F35',
    borderRadius: 28,
    padding: 24,
    overflow: 'hidden',
    marginBottom: 24
  },

  circleOne: {
    position: 'absolute',
    width: 240,
    height: 240,
    borderRadius: 120,
    borderWidth: 35,
    borderColor: '#1B454B',
    top: -90,
    right: -85
  },

  circleTwo: {
    position: 'absolute',
    width: 130,
    height: 130,
    borderRadius: 65,
    backgroundColor: '#184047',
    bottom: -70,
    left: -20
  },

  brand: {
    color: '#99F6E4',
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 3,
    marginBottom: 18
  },

  bannerTitle: {
    fontSize: 39,
    lineHeight: 44,
    fontWeight: '900',
    color: '#FFFFFF',
    letterSpacing: -1
  },

  subtitle: {
    color: '#B5D4D0',
    fontSize: 12,
    marginTop: 8
  },

  bannerBottom: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginTop: 25
  },

  total: {
    color: '#FFFFFF',
    fontSize: 36,
    fontWeight: '900'
  },

  addButton: {
    backgroundColor: '#99F6E4',
    padding: 15,
    borderRadius: 15
  },

  addText: {
    color: '#134E4A',
    fontWeight: '900',
    fontSize: 13
  },

  rowBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 8
  },

  sectionTitle: {
    fontSize: 19,
    fontWeight: '900',
    color: '#183B40',
    marginVertical: 10
  },

  link: {
    color: '#0F766E',
    fontSize: 12,
    fontWeight: 'bold'
  },

  categoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginTop: 7,
    marginBottom: 18
  },

  categoryCard: {
    flexBasis: '45%',
    flexGrow: 1,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: 'transparent',
    padding: 17
  },

  categoryCount: {
    fontSize: 30,
    fontWeight: '900',
    marginVertical: 6
  },

  storageCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 22,
    padding: 15,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#E2E8F0'
  },

  storageText: {
    color: '#64748B',
    fontSize: 12,
    marginBottom: 5
  },

  button: {
    flex: 1,
    paddingVertical: 13,
    paddingHorizontal: 8,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center'
  },

  buttonText: {
    fontSize: 12,
    fontWeight: '800',
    textAlign: 'center'
  },

  noteActions: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 12
  },

  searchBox: {
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#DCE6E2',
    marginVertical: 12
  },

  searchInput: {
    flex: 1,
    paddingVertical: 15,
    paddingHorizontal: 10,
    color: '#183B40',
    fontSize: 14
  },

  filterText: {
    color: '#0F766E',
    fontWeight: 'bold',
    marginBottom: 12
  },

  noteCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 22,
    padding: 17,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderLeftWidth: 4,
    borderLeftColor: '#14B8A6',
    elevation: 2
  },

  tag: {
    paddingVertical: 7,
    paddingHorizontal: 10,
    borderRadius: 9
  },

  noteId: {
    color: '#94A3B8',
    fontSize: 9
  },

  noteTitle: {
    color: '#183B40',
    fontSize: 19,
    fontWeight: '900',
    marginTop: 15,
    marginBottom: 8
  },

  noteContent: {
    color: '#64748B',
    fontSize: 14,
    lineHeight: 23
  },

  date: {
    color: '#94A3B8',
    fontSize: 11,
    marginTop: 15
  },

  notice: {
    backgroundColor: '#D1FAE5',
    padding: 15,
    borderRadius: 14,
    marginBottom: 15,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8
  },

  noticeText: {
    flex: 1,
    color: '#047857',
    fontWeight: 'bold',
    fontSize: 12
  },

  webWarning: {
    backgroundColor: '#FEF3C7',
    color: '#92400E',
    padding: 13,
    borderRadius: 12,
    fontSize: 12,
    marginBottom: 15
  },

  empty: {
    backgroundColor: '#FFFFFF',
    padding: 35,
    borderRadius: 22,
    alignItems: 'center',
    marginTop: 5
  },

  emptyTitle: {
    fontSize: 18,
    color: '#183B40',
    fontWeight: 'bold',
    marginTop: 12
  },

  emptyText: {
    color: '#94A3B8',
    fontSize: 12,
    marginTop: 8,
    textAlign: 'center'
  },

  footer: {
    textAlign: 'center',
    color: '#94A3B8',
    fontSize: 10,
    fontWeight: 'bold',
    letterSpacing: 1,
    marginTop: 25
  },

  overlay: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.6)',
    justifyContent: 'flex-end'
  },

  modal: {
    backgroundColor: '#F8FAFC',
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    padding: 24,
    paddingBottom: 35,
    maxHeight: '92%'
  },

  smallBrand: {
    color: '#0F766E',
    fontWeight: '900',
    fontSize: 10,
    letterSpacing: 1.5
  },

  modalTitle: {
    fontSize: 25,
    color: '#183B40',
    fontWeight: '900',
    marginTop: 10,
    marginBottom: 20
  },

  label: {
    color: '#334155',
    fontSize: 13,
    fontWeight: 'bold',
    marginBottom: 8,
    marginTop: 10
  },

  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 13,
    padding: 15,
    fontSize: 14,
    color: '#183B40',
    marginBottom: 8
  },

  textArea: {
    height: 120,
    textAlignVertical: 'top'
  },

  categoryOption: {
    flexBasis: '45%',
    flexGrow: 1,
    padding: 12,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: 'transparent',
    alignItems: 'center'
  },

  error: {
    color: '#DC2626',
    fontSize: 12,
    fontWeight: 'bold',
    marginBottom: 10
  },

  confirmOverlay: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.6)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 25
  },

  confirmBox: {
    backgroundColor: '#FFFFFF',
    padding: 24,
    borderRadius: 25,
    width: '100%',
    maxWidth: 420
  }

});
```

---

```
{
  "dependencies": {
    "expo-file-system": "~56.0.11",
    "react-native-safe-area-context": "~5.7.0",
    "expo-file-system/legacy": "~56.0.11"
  }
}
```

---

Ket Qua:

|<img width="420" height="726" alt="image" src="https://github.com/user-attachments/assets/fcea3c93-315f-494c-97c0-3435ac16143a" />|

|<img width="417" height="721" alt="image" src="https://github.com/user-attachments/assets/80f2e7e5-a76e-425a-8cd1-925542271a2c" />|

|<img width="411" height="469" alt="image" src="https://github.com/user-attachments/assets/db1f1fb4-3aa5-4184-a7f5-07d7e1e7d02a" />|

|<img width="419" height="689" alt="image" src="https://github.com/user-attachments/assets/d2808474-012e-430d-97ae-200ef1436b48" />|

|<img width="417" height="729" alt="image" src="https://github.com/user-attachments/assets/9e2cdfce-9f81-4545-a186-3f5b59f16a59" />|
