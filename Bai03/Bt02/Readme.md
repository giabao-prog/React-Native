Link expo:

"https://snack.expo.dev/@trangiabao/clipboardapp"

1. App.js
- Là tập tin chính điều khiển toàn bộ ứng dụng.
- Quản lý trạng thái dữ liệu bằng useState.
- Sử dụng useRef để lưu nội dung sao chép dự phòng.
- Xử lý chức năng sao chép, dán và xóa văn bản.
- Kiểm tra nội dung nhập có bị bỏ trống hay không.
- Tự động ẩn bàn phím bằng Keyboard.dismiss().
- Kết nối các component và hiển thị thông báo kết quả.
(CODE)

```
import React, { useState, useRef } from 'react';

import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Keyboard,
  StatusBar
} from 'react-native';

import * as Clipboard from 'expo-clipboard';

import TextInputBox from './components/TextInputBox';
import ActionButtons from './components/ActionButtons';
import CharacterCount from './components/CharacterCount';
import PasteResult from './components/PasteResult';

export default function App() {
  const [text, setText] = useState('');
  const [pastedText, setPastedText] = useState('');
  const [message, setMessage] = useState('');
  const [isError, setIsError] = useState(false);

  const clipboardBackup = useRef('');

  const notify = (content, error = false) => {
    setMessage(content);
    setIsError(error);
  };

  const copyText = async () => {
    if (!text.trim()) {
      notify(
        'Vui lòng nhập nội dung trước khi sao chép!',
        true
      );
      return;
    }

    clipboardBackup.current = text;
    Keyboard.dismiss();

    try {
      const success = await Clipboard.setStringAsync(text);

      if (success === false) {
        throw new Error('Clipboard unavailable');
      }

      notify('Đã sao chép nội dung thành công!');
    } catch (error) {
      notify('Đã sao chép vào bộ nhớ tạm ứng dụng!');
    }
  };

  const pasteText = async () => {
    let content = '';
    let usedBackup = false;

    try {
      content = await Clipboard.getStringAsync();
    } catch (error) {
      content = '';
    }

    if (!content && clipboardBackup.current) {
      content = clipboardBackup.current;
      usedBackup = true;
    }

    if (!content) {
      notify(
        'Chưa có nội dung. Hãy sao chép trước!',
        true
      );
      return;
    }

    setText(content);
    setPastedText(content);
    Keyboard.dismiss();

    notify(
      usedBackup
        ? 'Đã dán từ bộ nhớ tạm ứng dụng!'
        : 'Đã dán nội dung Clipboard thành công!'
    );
  };

  const clearText = () => {
    setText('');
    setPastedText('');
    Keyboard.dismiss();

    notify('Đã xóa nội dung thành công!');
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar
        barStyle="light-content"
        backgroundColor="#0F172A"
      />

      <ScrollView
        contentContainerStyle={styles.scroll}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.header}>
          <View style={styles.logo}>
            <Text style={styles.logoText}>📋</Text>
          </View>

          <Text style={styles.title}>
            ClipboardApp
          </Text>

          <Text style={styles.subtitle}>
            Quản lý nội dung thông minh
          </Text>

          <Text style={styles.author}>
            Tran Gia Bao
          </Text>
        </View>

        <View style={styles.card}>
          <TextInputBox
            value={text}
            onChangeText={(value) => {
              setText(value);
              setMessage('');
            }}
          />

          <CharacterCount text={text} />

          <ActionButtons
            onCopy={copyText}
            onPaste={pasteText}
            onClear={clearText}
          />
        </View>

        <PasteResult content={pastedText} />

        {message !== '' && (
          <View
            style={[
              styles.messageBox,
              {
                backgroundColor: isError
                  ? '#450A0A'
                  : '#052E16'
              }
            ]}
          >
            <Text
              style={[
                styles.message,
                {
                  color: isError
                    ? '#FCA5A5'
                    : '#4ADE80'
                }
              ]}
            >
              {isError ? '⚠️ ' : '✓ '}
              {message}
            </Text>
          </View>
        )}

        <Text style={styles.footer}>
          React Native • Bài 03 - Bt02
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F172A',
    paddingTop: StatusBar.currentHeight || 0
  },

  scroll: {
    padding: 20,
    paddingBottom: 40
  },

  header: {
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 30
  },

  logo: {
    width: 75,
    height: 75,
    borderRadius: 22,
    backgroundColor: '#7C3AED',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15
  },

  logoText: {
    fontSize: 38
  },

  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#FFFFFF'
  },

  subtitle: {
    fontSize: 15,
    color: '#C4B5FD',
    marginTop: 8
  },

  author: {
    color: '#94A3B8',
    marginTop: 10,
    fontSize: 14
  },

  card: {
    backgroundColor: '#1E293B',
    padding: 18,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#334155'
  },

  messageBox: {
    padding: 15,
    borderRadius: 12,
    marginTop: 20
  },

  message: {
    textAlign: 'center',
    fontSize: 14,
    fontWeight: 'bold'
  },

  footer: {
    color: '#64748B',
    textAlign: 'center',
    marginTop: 30,
    fontSize: 13
  }
});
```

2. TextInputBox.js
- Tạo ô nhập nội dung văn bản bằng TextInput.
- Cho phép người dùng nhập văn bản nhiều dòng.
- Cập nhật nội dung khi người dùng nhập hoặc chỉnh sửa.
(CODE)

```
import React from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet
} from 'react-native';

export default function TextInputBox({ value, onChangeText }) {
  return (
    <View>
      <Text style={styles.label}>
        Nhập nội dung văn bản
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Nhập văn bản tại đây..."
        placeholderTextColor="#94A3B8"
        multiline
        value={value}
        onChangeText={onChangeText}
        textAlignVertical="top"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  label: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 12
  },
  input: {
    backgroundColor: '#334155',
    color: '#FFFFFF',
    borderRadius: 12,
    padding: 15,
    minHeight: 130,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#475569'
  }
});
```

3. ActionButtons.js
- Thiết kế ba nút chức năng: Sao chép, Dán và Xóa.
- Sử dụng TouchableOpacity để xử lý thao tác nhấn nút.
- Thiết lập màu sắc, biểu tượng và bố cục cho từng nút.
- Gọi các hàm xử lý được truyền từ App.js.
(CODE)

```
import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet
} from 'react-native';

export default function ActionButtons({
  onCopy,
  onPaste,
  onClear
}) {
  return (
    <View style={styles.row}>
      <TouchableOpacity
        style={[styles.button, styles.copy]}
        onPress={onCopy}
      >
        <Text style={styles.icon}>📋</Text>
        <Text style={styles.text}>Sao chép</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, styles.paste]}
        onPress={onPaste}
      >
        <Text style={styles.icon}>📄</Text>
        <Text style={styles.text}>Dán</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, styles.clear]}
        onPress={onClear}
      >
        <Text style={styles.icon}>🗑️</Text>
        <Text style={styles.text}>Xóa</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    marginTop: 20,
    gap: 10
  },
  button: {
    flex: 1,
    paddingVertical: 15,
    borderRadius: 12,
    alignItems: 'center'
  },
  copy: {
    backgroundColor: '#7C3AED'
  },
  paste: {
    backgroundColor: '#0891B2'
  },
  clear: {
    backgroundColor: '#DC2626'
  },
  icon: {
    fontSize: 23,
    marginBottom: 5
  },
  text: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 14
  }
});
```

4. CharacterCount.js
- Đếm số ký tự bằng Array.from(text).length.
- Hiển thị số ký tự theo thời gian thực.
- Tự động cập nhật khi nội dung thay đổi.
(CODE)

```
import React from 'react';
import { Text, StyleSheet } from 'react-native';

export default function CharacterCount({ text }) {
  return (
    <Text style={styles.count}>
      Số ký tự: {Array.from(text).length}
    </Text>
  );
}

const styles = StyleSheet.create({
  count: {
    color: '#C4B5FD',
    fontSize: 14,
    textAlign: 'right',
    marginTop: 10,
    fontWeight: 'bold'
  }
});
```

5. PasteResult.js
- Hiển thị nội dung được dán từ Clipboard hoặc bộ nhớ dự phòng.
- Hiển thị thông báo khi chưa có nội dung được dán.
- Thiết kế khung hiển thị kết quả riêng biệt.
(CODE)

```
import React from 'react';
import {
  View,
  Text,
  StyleSheet
} from 'react-native';

export default function PasteResult({ content }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Nội dung được dán
      </Text>

      <Text style={styles.content}>
        {content || 'Chưa có nội dung được dán.'}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#1E293B',
    padding: 20,
    borderRadius: 16,
    marginTop: 20,
    borderWidth: 1,
    borderColor: '#334155'
  },
  title: {
    color: '#C4B5FD',
    fontSize: 17,
    fontWeight: 'bold',
    marginBottom: 12
  },
  content: {
    color: '#FFFFFF',
    fontSize: 16,
    lineHeight: 24
  }
});
```

---

Ket Qua:

<img width="415" height="719" alt="image" src="https://github.com/user-attachments/assets/2a666d52-cfb0-4311-aabc-21956ae76ee3" />

<img width="419" height="712" alt="image" src="https://github.com/user-attachments/assets/1695bd32-23d1-448c-85ac-8b7afb2682ae" />

<img width="414" height="714" alt="image" src="https://github.com/user-attachments/assets/f4836765-89fd-4a4f-9aa3-22de693095fa" />
