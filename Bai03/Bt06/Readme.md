Link Expo:

https://snack.expo.dev/@trangiabao/offlinenoteapp

1. App.js
- Là thành phần chính, quản lý toàn bộ hoạt động của ứng dụng.
- Quản lý dữ liệu và trạng thái ghi chú.
- Xử lý thêm, sửa, xóa, tìm kiếm và phân loại ghi chú.
- Tự động lưu và khôi phục dữ liệu bằng AsyncStorage.
- Theo dõi trạng thái ứng dụng bằng AppState.
- Kết nối và truyền dữ liệu đến các Component con.
(code)

```

import React, { useState, useEffect, useRef } from 'react';
import {
  View, Text, StyleSheet, SafeAreaView,
  FlatList, TouchableOpacity, AppState,
  Alert, Keyboard, StatusBar
} from 'react-native';

import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Clipboard from 'expo-clipboard';

import NoteCard from './components/NoteCard';
import NoteEditor from './components/NoteEditor';
import SearchBar from './components/SearchBar';
import CategoryFilter from './components/CategoryFilter';

const EMPTY = {
  title: '',
  content: '',
  category: 'Cá nhân'
};

export default function App() {
  const [notes, setNotes] = useState([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('Tất cả');
  const [draft, setDraft] = useState(EMPTY);
  const [editingId, setEditingId] = useState(null);
  const [visible, setVisible] = useState(false);
  const [ready, setReady] = useState(false);

  const draftRef = useRef(null);

  draftRef.current = {
    draft,
    editingId,
    visible
  };

  useEffect(() => {
    async function loadData() {
      try {
        const saved = await AsyncStorage.getItem('NOTES');
        const savedDraft = await AsyncStorage.getItem('DRAFT');

        if (saved) {
          setNotes(JSON.parse(saved));
        }

        if (savedDraft) {
          const data = JSON.parse(savedDraft);
          setDraft(data.draft || EMPTY);
          setEditingId(data.editingId || null);
          setVisible(Boolean(data.visible));
        }

        setReady(true);
      } catch (error) {
        Alert.alert('Lỗi', 'Không thể đọc dữ liệu.');
      }
    }

    loadData();

    const subscription = AppState.addEventListener(
      'change',
      state => {
        if (state === 'background' || state === 'inactive') {
          AsyncStorage.setItem(
            'DRAFT',
            JSON.stringify(draftRef.current)
          ).catch(console.log);
        }
      }
    );

    return () => subscription.remove();
  }, []);

  useEffect(() => {
    if (ready) {
      AsyncStorage.setItem(
        'NOTES',
        JSON.stringify(notes)
      ).catch(console.log);
    }
  }, [notes, ready]);

  useEffect(() => {
    if (ready) {
      AsyncStorage.setItem(
        'DRAFT',
        JSON.stringify({ draft, editingId, visible })
      ).catch(console.log);
    }
  }, [draft, editingId, visible, ready]);

  const openNew = () => {
    setDraft({ ...EMPTY });
    setEditingId(null);
    setVisible(true);
  };

  const editNote = note => {
    setDraft({
      title: note.title,
      content: note.content,
      category: note.category
    });

    setEditingId(note.id);
    setVisible(true);
  };

  const saveNote = () => {
    if (!draft.title.trim() || !draft.content.trim()) {
      Alert.alert(
        'Thông báo',
        'Vui lòng nhập tiêu đề và nội dung.'
      );
      return;
    }

    const data = {
      ...draft,
      title: draft.title.trim(),
      content: draft.content.trim(),
      date: new Date().toLocaleString('vi-VN')
    };

    if (editingId !== null) {
      setNotes(old =>
        old.map(note =>
          note.id === editingId
            ? { ...note, ...data }
            : note
        )
      );
    } else {
      setNotes(old => [
        {
          ...data,
          id: Date.now().toString(),
          important: false
        },
        ...old
      ]);
    }

    Keyboard.dismiss();
    setDraft({ ...EMPTY });
    setEditingId(null);
    setVisible(false);
  };

  const deleteNote = id => {
    Alert.alert(
      'Xác nhận xóa',
      'Bạn có chắc muốn xóa ghi chú này?',
      [
        {
          text: 'Hủy',
          style: 'cancel'
        },
        {
          text: 'Xóa',
          style: 'destructive',
          onPress: () => {
            setNotes(old =>
              old.filter(note => note.id !== id)
            );
          }
        }
      ]
    );
  };

  const toggleImportant = id => {
    setNotes(old =>
      old.map(note =>
        note.id === id
          ? { ...note, important: !note.important }
          : note
      )
    );
  };

  const copyNote = async note => {
    try {
      await Clipboard.setStringAsync(note.content);
      Keyboard.dismiss();

      Alert.alert(
        'Thành công',
        'Đã sao chép nội dung.'
      );
    } catch {
      Alert.alert('Lỗi', 'Không thể sao chép.');
    }
  };

  const pasteNote = async () => {
    try {
      const text = await Clipboard.getStringAsync();

      if (!text) {
        Alert.alert(
          'Thông báo',
          'Clipboard đang trống.'
        );
        return;
      }

      setDraft(old => ({
        ...old,
        content: old.content
          ? old.content + '\n' + text
          : text
      }));
    } catch {
      Alert.alert('Lỗi', 'Không thể đọc Clipboard.');
    }
  };

  const filtered = notes.filter(note => {
    const keyword = search.toLowerCase();

    const matchSearch =
      note.title.toLowerCase().includes(keyword) ||
      note.content.toLowerCase().includes(keyword);

    const matchCategory =
      category === 'Tất cả' ||
      (category === 'Quan trọng'
        ? note.important
        : note.category === category);

    return matchSearch && matchCategory;
  });

  if (!ready) {
    return (
      <View style={styles.loading}>
        <Text style={{ color: '#fff' }}>
          Đang tải dữ liệu...
        </Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>

      <StatusBar
        barStyle="light-content"
        backgroundColor="#101322"
      />

      {/* Tiêu đề căn giữa */}
      <View style={styles.header}>
        <Text style={styles.label}>
          PERSONAL WORKSPACE
        </Text>

        <Text style={styles.title}>
          NOTE SPACE
        </Text>

        <Text style={styles.subtitle}>
          Lưu giữ mọi ý tưởng của bạn
        </Text>
      </View>

      {/* Thống kê ghi chú */}
      <View style={styles.stats}>

        <View style={styles.statBox}>
          <Text style={styles.number}>
            {notes.length}
          </Text>

          <Text style={styles.statLabel}>
            Tổng ghi chú
          </Text>
        </View>

        <View
          style={[
            styles.statBox,
            { backgroundColor: '#352D23' }
          ]}
        >
          <Text
            style={[
              styles.number,
              { color: '#FFD166' }
            ]}
          >
            {notes.filter(n => n.important).length}
          </Text>

          <Text style={styles.statLabel}>
            Quan trọng
          </Text>
        </View>

      </View>

      {/* Tìm kiếm */}
      <SearchBar
        value={search}
        onChange={setSearch}
      />

      {/* Phân loại */}
      <CategoryFilter
        selected={category}
        onSelect={setCategory}
      />

      {/* Danh sách ghi chú */}
      <FlatList
        data={filtered}
        keyExtractor={item => item.id}
        contentContainerStyle={{
          paddingBottom: 15
        }}
        renderItem={({ item }) => (
          <NoteCard
            note={item}
            onEdit={() => editNote(item)}
            onDelete={() => deleteNote(item.id)}
            onImportant={() => toggleImportant(item.id)}
            onCopy={() => copyNote(item)}
          />
        )}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={{ fontSize: 45 }}>
              📝
            </Text>

            <Text style={styles.subtitle}>
              Không có ghi chú phù hợp
            </Text>
          </View>
        }
      />

      {/* Nút thêm ghi chú */}
      <TouchableOpacity
        style={styles.addButton}
        onPress={openNew}
      >
        <Text style={styles.buttonText}>
          ＋ Thêm ghi chú mới
        </Text>
      </TouchableOpacity>

      <Text style={styles.footer}>
        Vuốt trái để xóa • Vuốt phải để đánh dấu
      </Text>

      {/* Biểu mẫu ghi chú */}
      <NoteEditor
        visible={visible}
        draft={draft}
        editing={editingId !== null}
        onChange={setDraft}
        onSave={saveNote}
        onPaste={pasteNote}
        onClose={() => {
          Keyboard.dismiss();
          setVisible(false);
        }}
      />

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#101322',
    paddingHorizontal: 18,
    paddingTop: 20
  },

  loading: {
    flex: 1,
    backgroundColor: '#101322',
    justifyContent: 'center',
    alignItems: 'center'
  },

  header: {
    marginTop: 15,
    marginBottom: 25,
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%'
  },

  label: {
    color: '#B4A4FF',
    fontSize: 11,
    letterSpacing: 3,
    textAlign: 'center',
    fontWeight: '600'
  },

  title: {
    color: '#FFFFFF',
    fontSize: 34,
    fontWeight: '900',
    marginVertical: 8,
    textAlign: 'center'
  },

  subtitle: {
    color: '#A4A8BB',
    fontSize: 13,
    textAlign: 'center'
  },

  statLabel: {
    color: '#A4A8BB',
    fontSize: 13
  },

  stats: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 16
  },

  statBox: {
    flex: 1,
    backgroundColor: '#25213E',
    padding: 16,
    borderRadius: 18
  },

  number: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#B4A4FF'
  },

  addButton: {
    backgroundColor: '#7962D9',
    padding: 17,
    borderRadius: 15,
    alignItems: 'center'
  },

  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 16
  },

  footer: {
    color: '#858BA3',
    fontSize: 11,
    textAlign: 'center',
    marginVertical: 12
  },

  empty: {
    alignItems: 'center',
    marginTop: 50,
    gap: 12
  }

});
```

2. NoteCard.js
- Hiển thị tiêu đề, nội dung, danh mục và thời gian của từng ghi chú.
- Sử dụng PanResponder để xử lý thao tác vuốt.
- Vuốt trái để yêu cầu xóa ghi chú.
- Vuốt phải để bật hoặc tắt đánh dấu quan trọng.
- Cung cấp các nút sao chép, chỉnh sửa và xóa.
(code)

```

import React, { useRef } from 'react';
import {
  View, Text, StyleSheet,
  TouchableOpacity, Animated, PanResponder
} from 'react-native';

export default function NoteCard({
  note, onEdit, onDelete, onImportant, onCopy
}) {
  const position = useRef(new Animated.Value(0)).current;

  const actions = useRef({ onDelete, onImportant });
  actions.current = { onDelete, onImportant };

  const panResponder = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: (_, g) =>
        Math.abs(g.dx) > 12 &&
        Math.abs(g.dx) > Math.abs(g.dy) * 1.5,

      onPanResponderMove: (_, g) => {
        position.setValue(
          Math.max(-120, Math.min(120, g.dx))
        );
      },

      onPanResponderRelease: (_, g) => {
        Animated.spring(position, {
          toValue: 0,
          useNativeDriver: true
        }).start();

        if (g.dx < -85) {
          actions.current.onDelete();
        } else if (g.dx > 85) {
          actions.current.onImportant();
        }
      },

      onPanResponderTerminate: () => {
        Animated.spring(position, {
          toValue: 0,
          useNativeDriver: true
        }).start();
      }
    })
  ).current;

  const colors = {
    'Học tập': '#B4A4FF',
    'Công việc': '#75DCC1',
    'Cá nhân': '#F6BD79'
  };

  return (
    <View style={styles.wrapper}>
      <View style={styles.swipeBackground}>
        <Text style={{ color: '#FFD166' }}>
          ★ Quan trọng
        </Text>
        <Text style={{ color: '#FF7777' }}>
          Xóa 🗑
        </Text>
      </View>

      <Animated.View
        {...panResponder.panHandlers}
        style={[
          styles.card,
          note.important && styles.important,
          { transform: [{ translateX: position }] }
        ]}
      >
        <View style={styles.row}>
          <Text style={{
            color: colors[note.category] || '#fff',
            fontWeight: 'bold'
          }}>
            {note.category}
          </Text>

          <TouchableOpacity onPress={onImportant}>
            <Text style={styles.star}>
              {note.important ? '★' : '☆'}
            </Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.title}>{note.title}</Text>

        <Text style={styles.content} numberOfLines={3}>
          {note.content}
        </Text>

        <View style={styles.row}>
          <Text style={styles.date}>{note.date}</Text>

          <View style={styles.actions}>
            <TouchableOpacity onPress={onCopy}>
              <Text style={styles.icon}>📋</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={onEdit}>
              <Text style={styles.icon}>✏️</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={onDelete}>
              <Text style={styles.icon}>🗑️</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: 12,
    borderRadius: 17,
    overflow: 'hidden'
  },
  swipeBackground: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: '#292D40',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 15
  },
  card: {
    backgroundColor: '#1D2133',
    padding: 16,
    borderRadius: 17,
    borderWidth: 1,
    borderColor: '#292E43'
  },
  important: {
    borderColor: '#FFD166'
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  title: {
    color: '#fff',
    fontSize: 19,
    fontWeight: 'bold',
    marginVertical: 8
  },
  content: {
    color: '#B3B7C8',
    fontSize: 14,
    lineHeight: 21,
    marginBottom: 15
  },
  star: {
    color: '#FFD166',
    fontSize: 25
  },
  date: {
    color: '#858BA3',
    fontSize: 10,
    flex: 1
  },
  actions: {
    flexDirection: 'row',
    gap: 15
  },
  icon: {
    fontSize: 19
  }
});
```

3. NoteEditor.js
- Hiển thị giao diện thêm và chỉnh sửa ghi chú.
- Cho phép nhập tiêu đề, nội dung và lựa chọn danh mục.
- Hiển thị số ký tự đang nhập.
- Hỗ trợ dán nội dung từ Clipboard.
- Cung cấp nút lưu và đóng biểu mẫu.
(code)

```

import React from 'react';
import {
  View, Text, TextInput, Modal,
  StyleSheet, TouchableOpacity,
  KeyboardAvoidingView, Platform, ScrollView
} from 'react-native';

export default function NoteEditor({
  visible, draft, editing,
  onChange, onSave, onPaste, onClose
}) {
  const categories = ['Học tập', 'Công việc', 'Cá nhân'];

  return (
    <Modal
      visible={visible}
      animationType="slide"
      onRequestClose={onClose}
    >
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView keyboardShouldPersistTaps="handled">
          <Text style={styles.label}>NOTE SPACE / EDITOR</Text>

          <Text style={styles.title}>
            {editing ? 'Chỉnh sửa ghi chú' : 'Ghi chú mới'}
          </Text>

          <Text style={styles.fieldLabel}>Tiêu đề</Text>

          <TextInput
            style={styles.input}
            placeholder="Nhập tiêu đề..."
            placeholderTextColor="#777D94"
            value={draft.title}
            onChangeText={title =>
              onChange(old => ({ ...old, title }))
            }
          />

          <Text style={styles.fieldLabel}>Phân loại</Text>

          <View style={styles.categories}>
            {categories.map(item => (
              <TouchableOpacity
                key={item}
                style={[
                  styles.chip,
                  draft.category === item && styles.active
                ]}
                onPress={() =>
                  onChange(old => ({
                    ...old,
                    category: item
                  }))
                }
              >
                <Text style={{ color: '#fff' }}>{item}</Text>
              </TouchableOpacity>
            ))}
          </View>

          <Text style={styles.fieldLabel}>Nội dung</Text>

          <TextInput
            style={[styles.input, styles.content]}
            placeholder="Viết ý tưởng của bạn tại đây..."
            placeholderTextColor="#777D94"
            multiline
            textAlignVertical="top"
            value={draft.content}
            onChangeText={content =>
              onChange(old => ({ ...old, content }))
            }
          />

          <Text style={styles.count}>
            {draft.content.length} ký tự
          </Text>

          <TouchableOpacity
            style={styles.paste}
            onPress={onPaste}
          >
            <Text style={styles.buttonText}>
              📋 Dán từ Clipboard
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.save}
            onPress={onSave}
          >
            <Text style={styles.buttonText}>
              💾 Lưu ghi chú
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.cancel}
            onPress={onClose}
          >
            <Text style={styles.buttonText}>Đóng</Text>
          </TouchableOpacity>

          <Text style={styles.hint}>
            Nội dung đang soạn được tự động lưu trên thiết bị.
          </Text>
        </ScrollView>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#101322',
    padding: 22,
    paddingTop: 50
  },
  label: {
    color: '#B4A4FF',
    letterSpacing: 2,
    fontSize: 11
  },
  title: {
    color: '#fff',
    fontSize: 28,
    fontWeight: 'bold',
    marginVertical: 20
  },
  fieldLabel: {
    color: '#B4A4FF',
    fontWeight: 'bold',
    marginBottom: 10
  },
  input: {
    backgroundColor: '#1D2133',
    color: '#fff',
    padding: 15,
    borderRadius: 12,
    fontSize: 16,
    marginBottom: 20
  },
  content: {
    minHeight: 180
  },
  categories: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 22
  },
  chip: {
    padding: 12,
    backgroundColor: '#25293D',
    borderRadius: 12
  },
  active: {
    backgroundColor: '#7962D9'
  },
  count: {
    color: '#858BA3',
    textAlign: 'right',
    marginBottom: 15
  },
  paste: {
    backgroundColor: '#284A48',
    padding: 15,
    borderRadius: 12,
    marginBottom: 12
  },
  save: {
    backgroundColor: '#7962D9',
    padding: 17,
    borderRadius: 12,
    marginBottom: 12
  },
  cancel: {
    backgroundColor: '#292D40',
    padding: 15,
    borderRadius: 12
  },
  buttonText: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: 'bold'
  },
  hint: {
    color: '#858BA3',
    textAlign: 'center',
    marginVertical: 20,
    fontSize: 12
  }
});

```

4. SearchBar.js
- Hiển thị ô nhập từ khóa tìm kiếm.
- Cập nhật từ khóa khi người dùng nhập.
- Hỗ trợ xóa nhanh từ khóa tìm kiếm.
(code)

```

import React from 'react';
import {
  View, Text, TextInput,
  TouchableOpacity, StyleSheet
} from 'react-native';

export default function SearchBar({ value, onChange }) {
  return (
    <View style={styles.container}>
      <Text style={styles.icon}>🔍</Text>

      <TextInput
        style={styles.input}
        placeholder="Tìm kiếm ghi chú..."
        placeholderTextColor="#858BA3"
        value={value}
        onChangeText={onChange}
      />

      {value.length > 0 && (
        <TouchableOpacity onPress={() => onChange('')}>
          <Text style={styles.clear}>✕</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#202437',
    paddingHorizontal: 14,
    borderRadius: 14,
    marginBottom: 12
  },
  input: {
    flex: 1,
    color: '#fff',
    paddingVertical: 13,
    fontSize: 15
  },
  icon: {
    fontSize: 17,
    marginRight: 10
  },
  clear: {
    color: '#B4A4FF',
    fontSize: 20,
    padding: 5
  }
});
```

5. CategoryFilter.js
- Hiển thị các danh mục ghi chú.
- Cho phép lựa chọn danh mục cần lọc.
- Hỗ trợ lọc theo Học tập, Công việc, Cá nhân và Quan trọng.
(code)

```

import React from 'react';
import {
  View, Text, ScrollView,
  TouchableOpacity, StyleSheet
} from 'react-native';

export default function CategoryFilter({
  selected, onSelect
}) {
  const categories = [
    'Tất cả',
    'Học tập',
    'Công việc',
    'Cá nhân',
    'Quan trọng'
  ];

  return (
    <View style={styles.container}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
      >
        {categories.map(item => (
          <TouchableOpacity
            key={item}
            onPress={() => onSelect(item)}
            style={[
              styles.button,
              selected === item && styles.active
            ]}
          >
            <Text style={[
              styles.text,
              selected === item && { color: '#fff' }
            ]}>
              {item === 'Quan trọng' ? '★ ' : ''}
              {item}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 16
  },
  button: {
    backgroundColor: '#24283B',
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 20,
    marginRight: 8
  },
  active: {
    backgroundColor: '#7962D9'
  },
  text: {
    color: '#A4A8BB',
    fontWeight: '600',
    fontSize: 13
  }
});
```

---

Ket Qua

<img width="419" height="705" alt="image" src="https://github.com/user-attachments/assets/eae77368-c1c6-438d-aa92-ba7ffd6b4235" />

<img width="418" height="712" alt="image" src="https://github.com/user-attachments/assets/0844fa6c-dd88-427e-b9e2-a1006c7ec939" />

<img width="421" height="703" alt="image" src="https://github.com/user-attachments/assets/c99b7d56-6a43-4f9e-bde9-f8ada4bdf564" />
