Link Bai Tap:

"https://snack.expo.dev/@trangiabao/-flashcardapp"

---

App.js:
- Là tập tin chính, quản lý toàn bộ hoạt động của ứng dụng FlashCardApp.
- Khởi tạo và quản lý dữ liệu các bộ từ vựng.
- Quản lý trạng thái và chuyển đổi giữa các màn hình.
- Xử lý việc chuyển thẻ, đánh dấu từ vựng và thống kê kết quả học tập.
- Kết nối các component và định dạng giao diện bằng StyleSheet.

```

import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
  SafeAreaView,
  ScrollView,
  StatusBar,
} from 'react-native';

const decks = [
  {
    id: 1,
    name: 'Công nghệ',
    icon: '💻',
    color: '#6366F1',
    words: [
      ['Computer', 'Máy tính'],
      ['Software', 'Phần mềm'],
      ['Database', 'Cơ sở dữ liệu'],
      ['Network', 'Mạng máy tính'],
      ['Keyboard', 'Bàn phím'],
      ['Screen', 'Màn hình'],
      ['Application', 'Ứng dụng'],
      ['Developer', 'Lập trình viên'],
      ['Website', 'Trang web'],
      ['Security', 'Bảo mật'],
    ],
  },
  {
    id: 2,
    name: 'Du lịch',
    icon: '✈️',
    color: '#0D9488',
    words: [
      ['Airport', 'Sân bay'],
      ['Hotel', 'Khách sạn'],
      ['Passport', 'Hộ chiếu'],
      ['Ticket', 'Vé'],
      ['Beach', 'Bãi biển'],
      ['Journey', 'Hành trình'],
      ['Luggage', 'Hành lý'],
      ['Mountain', 'Núi'],
      ['Destination', 'Điểm đến'],
      ['Tourist', 'Khách du lịch'],
    ],
  },
  {
    id: 3,
    name: 'Đời sống',
    icon: '🌱',
    color: '#D97706',
    words: [
      ['Family', 'Gia đình'],
      ['Friend', 'Bạn bè'],
      ['Breakfast', 'Bữa sáng'],
      ['Garden', 'Khu vườn'],
      ['Happiness', 'Hạnh phúc'],
      ['Music', 'Âm nhạc'],
      ['Exercise', 'Tập thể dục'],
      ['Health', 'Sức khỏe'],
      ['Shopping', 'Mua sắm'],
      ['Dream', 'Ước mơ'],
    ],
  },
];

function DeckCard({ deck, onPress }) {
  return (
    <TouchableOpacity
      style={styles.deckCard}
      activeOpacity={0.8}
      onPress={onPress}
    >
      <View
        style={[
          styles.deckIcon,
          { backgroundColor: deck.color },
        ]}
      >
        <Text style={styles.emoji}>{deck.icon}</Text>
      </View>

      <View style={{ flex: 1 }}>
        <Text style={styles.deckName}>{deck.name}</Text>
        <Text style={styles.subtitle}>
          {deck.words.length} từ vựng
        </Text>
      </View>

      <Text style={styles.arrow}>›</Text>
    </TouchableOpacity>
  );
}

function Flashcard({ word }) {
  const rotation = useRef(new Animated.Value(0)).current;
  const flipped = useRef(false);

  useEffect(() => {
    rotation.stopAnimation();
    rotation.setValue(0);
    flipped.current = false;
  }, [word, rotation]);

  const flipCard = () => {
    flipped.current = !flipped.current;

    Animated.timing(rotation, {
      toValue: flipped.current ? 180 : 0,
      duration: 500,
      useNativeDriver: true,
    }).start();
  };

  const frontRotation = rotation.interpolate({
    inputRange: [0, 180],
    outputRange: ['0deg', '180deg'],
  });

  const backRotation = rotation.interpolate({
    inputRange: [0, 180],
    outputRange: ['180deg', '360deg'],
  });

  return (
    <TouchableOpacity
      activeOpacity={1}
      onPress={flipCard}
      style={styles.cardContainer}
    >
      <Animated.View
        style={[
          styles.flashcard,
          {
            transform: [
              { perspective: 1000 },
              { rotateY: frontRotation },
            ],
          },
        ]}
      >
        <Text style={styles.language}>TIẾNG ANH</Text>

        <Text style={styles.word}>{word[0]}</Text>

        <Text style={styles.flipIcon}>↻</Text>

        <Text style={styles.hint}>Chạm để lật thẻ</Text>
      </Animated.View>

      <Animated.View
        style={[
          styles.flashcard,
          styles.cardBack,
          {
            transform: [
              { perspective: 1000 },
              { rotateY: backRotation },
            ],
          },
        ]}
      >
        <Text style={styles.language}>TIẾNG VIỆT</Text>

        <Text style={styles.word}>{word[1]}</Text>

        <Text style={styles.flipIcon}>↻</Text>

        <Text style={styles.hint}>Chạm để xem từ tiếng Anh</Text>
      </Animated.View>
    </TouchableOpacity>
  );
}

function ProgressBar({ current, total }) {
  const progress = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(progress, {
      toValue: current / total,
      duration: 350,
      useNativeDriver: false,
    }).start();
  }, [current, total, progress]);

  const width = progress.interpolate({
    inputRange: [0, 1],
    outputRange: ['0%', '100%'],
  });

  return (
    <View style={styles.progressContainer}>
      <View style={styles.row}>
        <Text style={styles.subtitle}>Tiến độ học tập</Text>
        <Text style={styles.progressText}>
          {current}/{total} thẻ
        </Text>
      </View>

      <View style={styles.progressTrack}>
        <Animated.View
          style={[styles.progressFill, { width }]}
        />
      </View>
    </View>
  );
}

function StudyControls({
  onPrevious,
  onNext,
  onRemember,
  onReview,
  isFirst,
  isLast,
  status,
}) {
  return (
    <View>
      <View style={styles.buttonRow}>
        <TouchableOpacity
          disabled={isFirst}
          onPress={onPrevious}
          style={[
            styles.secondaryButton,
            isFirst && { opacity: 0.4 },
          ]}
        >
          <Text style={styles.buttonText}>‹ Quay lại</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.primaryButton}
          onPress={onNext}
        >
          <Text style={styles.buttonText}>
            {isLast ? 'Hoàn thành ✓' : 'Tiếp theo ›'}
          </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.buttonRow}>
        <TouchableOpacity
          style={[
            styles.rememberButton,
            status === 'remember' && styles.selectedButton,
          ]}
          onPress={onRemember}
        >
          <Text style={styles.greenText}>✓ Đã nhớ</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.reviewButton,
            status === 'review' && styles.selectedButton,
          ]}
          onPress={onReview}
        >
          <Text style={styles.orangeText}>↻ Cần ôn tập</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

function ResultSummary({
  deck,
  remembered,
  review,
  onRestart,
  onHome,
}) {
  const scale = useRef(new Animated.Value(0)).current;
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.spring(scale, {
        toValue: 1,
        friction: 4,
        useNativeDriver: true,
      }),
      Animated.timing(opacity, {
        toValue: 1,
        duration: 700,
        useNativeDriver: true,
      }),
    ]).start();
  }, [scale, opacity]);

  return (
    <Animated.View
      style={[
        styles.resultContainer,
        {
          opacity,
          transform: [{ scale }],
        },
      ]}
    >
      <Text style={styles.trophy}>🏆</Text>
      <Text style={styles.resultTitle}>Hoàn thành!</Text>

      <Text style={styles.resultDescription}>
        Bạn đã học hết bộ từ vựng {deck.name}.
      </Text>

      <View style={styles.resultBox}>
        <Text style={styles.resultNumber}>
          {deck.words.length}/{deck.words.length}
        </Text>
        <Text style={styles.subtitle}>Thẻ đã duyệt</Text>
      </View>

      <View style={styles.buttonRow}>
        <View style={styles.statBox}>
          <Text style={styles.greenNumber}>
            {remembered}
          </Text>
          <Text style={styles.subtitle}>Đã nhớ</Text>
        </View>

        <View style={styles.statBox}>
          <Text style={styles.orangeNumber}>
            {review}
          </Text>
          <Text style={styles.subtitle}>Cần ôn tập</Text>
        </View>
      </View>

      <Text style={styles.subtitle}>
        Chưa đánh dấu: {deck.words.length - remembered - review}
      </Text>

      <TouchableOpacity
        style={styles.fullButton}
        onPress={onRestart}
      >
        <Text style={styles.buttonText}>↻ Học lại bộ từ</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.homeButton}
        onPress={onHome}
      >
        <Text style={styles.buttonText}>Về trang chủ</Text>
      </TouchableOpacity>
    </Animated.View>
  );
}

export default function App() {
  const [screen, setScreen] = useState('home');
  const [deck, setDeck] = useState(null);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState({});

  const startStudy = (selectedDeck) => {
    setDeck(selectedDeck);
    setIndex(0);
    setAnswers({});
    setScreen('study');
  };

  const nextCard = () => {
    if (index < deck.words.length - 1) {
      setIndex(index + 1);
    } else {
      setScreen('result');
    }
  };

  const markCard = (status) => {
    setAnswers((previous) => ({
      ...previous,
      [index]: status,
    }));
  };

  const remembered = Object.values(answers).filter(
    (item) => item === 'remember'
  ).length;

  const review = Object.values(answers).filter(
    (item) => item === 'review'
  ).length;

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar
        barStyle="light-content"
        backgroundColor="#111827"
      />

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {screen === 'home' && (
          <>
            <Text style={styles.brand}>
              ◈ FLASHCARD APP
            </Text>

            <Text style={styles.title}>Học từ vựng</Text>

            <Text style={styles.subtitle}>
              Khám phá kiến thức mỗi ngày
            </Text>

            <View style={styles.banner}>
              <Text style={styles.bannerIcon}>📚</Text>

              <Text style={styles.bannerTitle}>
                Học thông minh hơn
              </Text>

              <Text style={styles.bannerText}>
                Ghi nhớ từ vựng dễ dàng với thẻ học
                tương tác và hiệu ứng lật 3D.
              </Text>

              <Text style={styles.bannerCount}>
                03 chủ đề • 30 từ vựng
              </Text>
            </View>

            <Text style={styles.sectionTitle}>
              Chọn bộ từ vựng
            </Text>

            {decks.map((item) => (
              <DeckCard
                key={item.id}
                deck={item}
                onPress={() => startStudy(item)}
              />
            ))}

            <Text style={styles.footer}>
              FLASHCARD APP • HỌC MỖI NGÀY
            </Text>
          </>
        )}

        {screen === 'study' && (
          <>
            <TouchableOpacity
              onPress={() => setScreen('home')}
            >
              <Text style={styles.backText}>
                ‹ Trang chủ
              </Text>
            </TouchableOpacity>

            <Text style={styles.title}>
              {deck.icon} {deck.name}
            </Text>

            <ProgressBar
              current={index + 1}
              total={deck.words.length}
            />

            <Flashcard
              key={index}
              word={deck.words[index]}
            />

            <StudyControls
              onPrevious={() =>
                setIndex((value) => Math.max(0, value - 1))
              }
              onNext={nextCard}
              onRemember={() => markCard('remember')}
              onReview={() => markCard('review')}
              isFirst={index === 0}
              isLast={index === deck.words.length - 1}
              status={answers[index]}
            />

            <View style={styles.infoBox}>
              <Text style={styles.infoText}>
                💡 Hãy thử nhớ nghĩa của từ trước khi lật thẻ.
              </Text>
            </View>

            <Text style={styles.footer}>
              Đã nhớ: {remembered} • Cần ôn tập: {review}
            </Text>
          </>
        )}

        {screen === 'result' && (
          <ResultSummary
            deck={deck}
            remembered={remembered}
            review={review}
            onRestart={() => startStudy(deck)}
            onHome={() => setScreen('home')}
          />
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#111827',
  },
  content: {
    padding: 22,
    paddingTop: 40,
    paddingBottom: 35,
  },
  brand: {
    color: '#A5B4FC',
    fontSize: 13,
    fontWeight: 'bold',
    letterSpacing: 3,
    marginBottom: 18,
  },
  title: {
    color: '#F9FAFB',
    fontSize: 30,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  subtitle: {
    color: '#9CA3AF',
    fontSize: 14,
    lineHeight: 21,
  },
  banner: {
    backgroundColor: '#4338CA',
    borderRadius: 24,
    padding: 24,
    marginVertical: 26,
  },
  bannerIcon: {
    fontSize: 38,
    marginBottom: 12,
  },
  bannerTitle: {
    color: '#FFFFFF',
    fontSize: 23,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  bannerText: {
    color: '#E0E7FF',
    fontSize: 14,
    lineHeight: 23,
  },
  bannerCount: {
    color: '#C7D2FE',
    marginTop: 18,
    fontWeight: 'bold',
  },
  sectionTitle: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  deckCard: {
    backgroundColor: '#1F2937',
    borderWidth: 1,
    borderColor: '#374151',
    padding: 17,
    borderRadius: 18,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
  },
  deckIcon: {
    width: 58,
    height: 58,
    borderRadius: 17,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  emoji: {
    fontSize: 28,
  },
  deckName: {
    color: '#F9FAFB',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  arrow: {
    color: '#A5B4FC',
    fontSize: 30,
  },
  backText: {
    color: '#A5B4FC',
    fontSize: 16,
    marginBottom: 25,
  },
  progressContainer: {
    marginTop: 22,
    marginBottom: 25,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  progressText: {
    color: '#A5B4FC',
    fontWeight: 'bold',
  },
  progressTrack: {
    height: 10,
    backgroundColor: '#374151',
    borderRadius: 10,
    marginTop: 12,
    overflow: 'hidden',
  },
  progressFill: {
    height: 10,
    backgroundColor: '#818CF8',
    borderRadius: 10,
  },
  cardContainer: {
    height: 290,
    marginBottom: 25,
  },
  flashcard: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    backgroundColor: '#4338CA',
    borderRadius: 28,
    borderWidth: 1,
    borderColor: '#818CF8',
    backfaceVisibility: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  cardBack: {
    backgroundColor: '#0F766E',
    borderColor: '#5EEAD4',
  },
  language: {
    color: '#E0E7FF',
    fontSize: 13,
    fontWeight: 'bold',
    letterSpacing: 3,
    marginBottom: 25,
  },
  word: {
    color: '#FFFFFF',
    fontSize: 34,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  flipIcon: {
    color: '#E0E7FF',
    fontSize: 30,
    marginTop: 25,
  },
  hint: {
    color: '#E0E7FF',
    fontSize: 13,
    marginTop: 10,
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 14,
  },
  primaryButton: {
    flex: 1,
    backgroundColor: '#6366F1',
    paddingVertical: 17,
    borderRadius: 14,
    alignItems: 'center',
  },
  secondaryButton: {
    flex: 1,
    backgroundColor: '#374151',
    paddingVertical: 17,
    borderRadius: 14,
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold',
  },
  rememberButton: {
    flex: 1,
    backgroundColor: '#064E3B',
    borderRadius: 14,
    paddingVertical: 17,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  reviewButton: {
    flex: 1,
    backgroundColor: '#78350F',
    borderRadius: 14,
    paddingVertical: 17,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  selectedButton: {
    borderColor: '#FFFFFF',
  },
  greenText: {
    color: '#6EE7B7',
    fontWeight: 'bold',
  },
  orangeText: {
    color: '#FCD34D',
    fontWeight: 'bold',
  },
  infoBox: {
    backgroundColor: '#1F2937',
    padding: 17,
    borderRadius: 14,
    marginTop: 10,
  },
  infoText: {
    color: '#D1D5DB',
    fontSize: 14,
    lineHeight: 22,
  },
  footer: {
    color: '#9CA3AF',
    textAlign: 'center',
    fontSize: 11,
    marginTop: 30,
    letterSpacing: 1,
  },
  resultContainer: {
    alignItems: 'center',
    paddingTop: 30,
  },
  trophy: {
    fontSize: 95,
    marginBottom: 20,
  },
  resultTitle: {
    color: '#FFFFFF',
    fontSize: 34,
    fontWeight: 'bold',
  },
  resultDescription: {
    color: '#9CA3AF',
    textAlign: 'center',
    lineHeight: 24,
    marginTop: 12,
    marginBottom: 25,
  },
  resultBox: {
    width: '100%',
    backgroundColor: '#312E81',
    borderRadius: 22,
    padding: 24,
    alignItems: 'center',
    marginBottom: 18,
  },
  resultNumber: {
    color: '#C7D2FE',
    fontSize: 40,
    fontWeight: 'bold',
  },
  statBox: {
    flex: 1,
    backgroundColor: '#1F2937',
    borderRadius: 18,
    padding: 20,
    alignItems: 'center',
  },
  greenNumber: {
    color: '#34D399',
    fontSize: 32,
    fontWeight: 'bold',
  },
  orangeNumber: {
    color: '#FBBF24',
    fontSize: 32,
    fontWeight: 'bold',
  },
  fullButton: {
    backgroundColor: '#6366F1',
    width: '100%',
    padding: 18,
    borderRadius: 15,
    alignItems: 'center',
    marginTop: 24,
  },
  homeButton: {
    backgroundColor: '#374151',
    width: '100%',
    padding: 18,
    borderRadius: 15,
    alignItems: 'center',
    marginTop: 12,
  },
});

```
DeckCard.js
- Hiển thị danh sách các bộ từ vựng theo chủ đề.
- Hiển thị biểu tượng, tên chủ đề và số lượng từ vựng.
- Cho phép người dùng lựa chọn bộ từ vựng để bắt đầu học.

```
function DeckCard({ deck, onPress }) {
  return (
    <TouchableOpacity
      style={styles.deckCard}
      activeOpacity={0.8}
      onPress={onPress}
    >
      <View
        style={[
          styles.deckIcon,
          { backgroundColor: deck.color },
        ]}
      >
        <Text style={styles.emoji}>{deck.icon}</Text>
      </View>

      <View style={{ flex: 1 }}>
        <Text style={styles.deckName}>{deck.name}</Text>
        <Text style={styles.subtitle}>
          {deck.words.length} từ vựng
        </Text>
      </View>

      <Text style={styles.arrow}>›</Text>
    </TouchableOpacity>
  );
}
```

Flashcard.js
- Hiển thị từ tiếng Anh ở mặt trước và nghĩa tiếng Việt ở mặt sau.
- Sử dụng Animated API để tạo hiệu ứng lật thẻ 3D.
- Tăng tính tương tác và hỗ trợ ghi nhớ từ vựng.

```
function Flashcard({ word }) {
  const rotation = useRef(new Animated.Value(0)).current;
  const flipped = useRef(false);

  useEffect(() => {
    rotation.stopAnimation();
    rotation.setValue(0);
    flipped.current = false;
  }, [word, rotation]);

  const flipCard = () => {
    flipped.current = !flipped.current;

    Animated.timing(rotation, {
      toValue: flipped.current ? 180 : 0,
      duration: 500,
      useNativeDriver: true,
    }).start();
  };

  const frontRotation = rotation.interpolate({
    inputRange: [0, 180],
    outputRange: ['0deg', '180deg'],
  });

  const backRotation = rotation.interpolate({
    inputRange: [0, 180],
    outputRange: ['180deg', '360deg'],
  });

  return (
    <TouchableOpacity
      activeOpacity={1}
      onPress={flipCard}
      style={styles.cardContainer}
    >
      <Animated.View
        style={[
          styles.flashcard,
          {
            transform: [
              { perspective: 1000 },
              { rotateY: frontRotation },
            ],
          },
        ]}
      >
        <Text style={styles.language}>TIẾNG ANH</Text>
        <Text style={styles.word}>{word[0]}</Text>
        <Text style={styles.flipIcon}>↻</Text>
        <Text style={styles.hint}>Chạm để lật thẻ</Text>
      </Animated.View>

      <Animated.View
        style={[
          styles.flashcard,
          styles.cardBack,
          {
            transform: [
              { perspective: 1000 },
              { rotateY: backRotation },
            ],
          },
        ]}
      >
        <Text style={styles.language}>TIẾNG VIỆT</Text>
        <Text style={styles.word}>{word[1]}</Text>
        <Text style={styles.flipIcon}>↻</Text>
        <Text style={styles.hint}>
          Chạm để xem từ tiếng Anh
        </Text>
      </Animated.View>
    </TouchableOpacity>
  );
}
```

ProgressBar.js
- Hiển thị tiến độ học tập của người dùng.
- Hiển thị vị trí thẻ hiện tại trên tổng số thẻ, ví dụ: 3/10.
- Tạo hiệu ứng chuyển động cho thanh tiến độ khi chuyển thẻ.

```
function ProgressBar({ current, total }) {
  const progress = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(progress, {
      toValue: current / total,
      duration: 350,
      useNativeDriver: false,
    }).start();
  }, [current, total, progress]);

  const width = progress.interpolate({
    inputRange: [0, 1],
    outputRange: ['0%', '100%'],
  });

  return (
    <View style={styles.progressContainer}>
      <View style={styles.row}>
        <Text style={styles.subtitle}>
          Tiến độ học tập
        </Text>

        <Text style={styles.progressText}>
          {current}/{total} thẻ
        </Text>
      </View>

      <View style={styles.progressTrack}>
        <Animated.View
          style={[styles.progressFill, { width }]}
        />
      </View>
    </View>
  );
}
```

StudyControls.js
- Cung cấp nút Tiếp theo và Quay lại để chuyển đổi giữa các thẻ.
- Cung cấp nút Đã nhớ và Cần ôn tập để đánh giá khả năng ghi nhớ.
- Thay đổi giao diện nút khi được lựa chọn.
- Hiển thị nút Hoàn thành khi đến thẻ cuối cùng.

```
function StudyControls({
  onPrevious,
  onNext,
  onRemember,
  onReview,
  isFirst,
  isLast,
  status,
}) {
  return (
    <View>
      <View style={styles.buttonRow}>
        <TouchableOpacity
          disabled={isFirst}
          onPress={onPrevious}
          style={[
            styles.secondaryButton,
            isFirst && { opacity: 0.4 },
          ]}
        >
          <Text style={styles.buttonText}>
            ‹ Quay lại
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.primaryButton}
          onPress={onNext}
        >
          <Text style={styles.buttonText}>
            {isLast ? 'Hoàn thành ✓' : 'Tiếp theo ›'}
          </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.buttonRow}>
        <TouchableOpacity
          style={[
            styles.rememberButton,
            status === 'remember' && styles.selectedButton,
          ]}
          onPress={onRemember}
        >
          <Text style={styles.greenText}>
            ✓ Đã nhớ
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.reviewButton,
            status === 'review' && styles.selectedButton,
          ]}
          onPress={onReview}
        >
          <Text style={styles.orangeText}>
            ↻ Cần ôn tập
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
```

ResultSummary.js
- Hiển thị kết quả sau khi hoàn thành bộ từ vựng.
- Thống kê số từ đã nhớ, cần ôn tập và chưa đánh dấu.
- Sử dụng Animated API tạo hiệu ứng xuất hiện và phóng to màn hình kết quả.
- Cho phép người dùng học lại hoặc quay về trang chủ.

```
function ResultSummary({
  deck,
  remembered,
  review,
  onRestart,
  onHome,
}) {
  const scale = useRef(new Animated.Value(0)).current;
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.spring(scale, {
        toValue: 1,
        friction: 4,
        useNativeDriver: true,
      }),

      Animated.timing(opacity, {
        toValue: 1,
        duration: 700,
        useNativeDriver: true,
      }),
    ]).start();
  }, [scale, opacity]);

  return (
    <Animated.View
      style={[
        styles.resultContainer,
        {
          opacity,
          transform: [{ scale }],
        },
      ]}
    >
      <Text style={styles.trophy}>🏆</Text>

      <Text style={styles.resultTitle}>
        Hoàn thành!
      </Text>

      <Text style={styles.resultDescription}>
        Bạn đã học hết bộ từ vựng {deck.name}.
      </Text>

      <View style={styles.resultBox}>
        <Text style={styles.resultNumber}>
          {deck.words.length}/{deck.words.length}
        </Text>

        <Text style={styles.subtitle}>
          Thẻ đã duyệt
        </Text>
      </View>

      <View style={styles.buttonRow}>
        <View style={styles.statBox}>
          <Text style={styles.greenNumber}>
            {remembered}
          </Text>

          <Text style={styles.subtitle}>
            Đã nhớ
          </Text>
        </View>

        <View style={styles.statBox}>
          <Text style={styles.orangeNumber}>
            {review}
          </Text>

          <Text style={styles.subtitle}>
            Cần ôn tập
          </Text>
        </View>
      </View>

      <Text style={styles.subtitle}>
        Chưa đánh dấu: {
          deck.words.length - remembered - review
        }
      </Text>

      <TouchableOpacity
        style={styles.fullButton}
        onPress={onRestart}
      >
        <Text style={styles.buttonText}>
          ↻ Học lại bộ từ
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.homeButton}
        onPress={onHome}
      >
        <Text style={styles.buttonText}>
          Về trang chủ
        </Text>
      </TouchableOpacity>
    </Animated.View>
  );
}
```

---

Ket Qua Hien Thi:


<img width="418" height="716" alt="image" src="https://github.com/user-attachments/assets/808aa2bc-9f21-4bf0-9402-762ed9adda02" />


<img width="421" height="714" alt="image" src="https://github.com/user-attachments/assets/eee40460-a7d5-4784-a5e9-6f652cf24428" />


<img width="426" height="725" alt="image" src="https://github.com/user-attachments/assets/bef7ab93-c293-44e6-b65d-4fa625f96c14" />
