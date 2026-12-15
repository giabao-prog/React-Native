Link expo:

"https://snack.expo.dev/@trangiabao/screenapp"

1. App.js
- Là tập tin chính, điều khiển toàn bộ ứng dụng ScreenApp.
- Quản lý dữ liệu sáu sản phẩm Gaming.
- Sử dụng useWindowDimensions() để lấy chiều rộng và chiều cao vùng hiển thị.
- Xác định chế độ màn hình ngang hoặc dọc.
- Tự động điều chỉnh bố cục thành một, hai hoặc ba cột.
- Kết nối và truyền dữ liệu đến các Component.
(CODE)

```

import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  StatusBar,
  useWindowDimensions,
} from 'react-native';

import Header from './components/Header';
import ScreenInfo from './components/ScreenInfo';
import ProductList from './components/ProductList';

const products = [
  {
    id: '1',
    name: 'Chuột Gaming RGB',
    price: 590000,
    icon: '🖱️',
    category: 'GEAR',
    description: 'Độ nhạy cao, LED RGB 16 triệu màu.',
    color: '#a78bfa',
  },
  {
    id: '2',
    name: 'Bàn phím cơ RGB',
    price: 890000,
    icon: '⌨️',
    category: 'KEYBOARD',
    description: 'Switch cơ học, phản hồi nhanh.',
    color: '#38bdf8',
  },
  {
    id: '3',
    name: 'Tai nghe Gaming',
    price: 750000,
    icon: '🎧',
    category: 'AUDIO',
    description: 'Âm thanh sống động, micro rõ nét.',
    color: '#f472b6',
  },
  {
    id: '4',
    name: 'Màn hình 144Hz',
    price: 3490000,
    icon: '🖥️',
    category: 'MONITOR',
    description: 'Hình ảnh sắc nét, chuyển động mượt.',
    color: '#22d3ee',
  },
  {
    id: '5',
    name: 'Tay cầm Gaming',
    price: 690000,
    icon: '🎮',
    category: 'CONTROLLER',
    description: 'Thiết kế công thái học, kết nối tiện lợi.',
    color: '#34d399',
  },
  {
    id: '6',
    name: 'Micro Gaming',
    price: 490000,
    icon: '🎙️',
    category: 'STREAMING',
    description: 'Thu âm rõ ràng, phù hợp livestream.',
    color: '#fbbf24',
  },
];

export default function App() {
  const { width, height } = useWindowDimensions();

  const orientation = width > height ? 'Ngang' : 'Dọc';

  const columns =
    width >= 850 ? 3 : width >= 550 ? 2 : 1;

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar
        barStyle="light-content"
        backgroundColor="#0B0D19"
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <Header />

        <ScreenInfo
          width={width}
          height={height}
          orientation={orientation}
          columns={columns}
        />

        <View style={styles.section}>
          <Text style={styles.heading}>
            THIẾT BỊ GAMING
          </Text>

          <Text style={styles.subtitle}>
            Khám phá 6 sản phẩm nổi bật
          </Text>
        </View>

        <ProductList
          products={products}
          columns={columns}
          width={width}
        />

        <View style={styles.footer}>
          <Text style={styles.footerTitle}>
            NEXUS GAMING
          </Text>

          <Text style={styles.footerText}>
            ScreenApp © 2026
          </Text>

          <Text style={styles.footerText}>
            React Native - Bai03 - Bt03
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0B0D19',
  },
  content: {
    padding: 16,
    paddingBottom: 30,
  },
  section: {
    marginTop: 25,
    marginBottom: 16,
  },
  heading: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  subtitle: {
    color: '#94A3B8',
    fontSize: 13,
    marginTop: 6,
  },
  footer: {
    alignItems: 'center',
    marginTop: 25,
    paddingVertical: 20,
    borderTopWidth: 1,
    borderTopColor: '#29263F',
  },
  footerTitle: {
    color: '#A78BFA',
    fontWeight: 'bold',
    fontSize: 18,
    letterSpacing: 2,
    marginBottom: 8,
  },
  footerText: {
    color: '#64748B',
    fontSize: 12,
    marginTop: 4,
  },
});
```

2. Header.js
- Hiển thị logo và tên cửa hàng NEXUS GAMING.
- Hiển thị tiêu đề và thông tin giới thiệu ứng dụng.
- Tạo điểm nhấn giao diện với phong cách Gaming màu tím neon.
(CODE)

```

import React from 'react';
import {
  View,
  Text,
  StyleSheet,
} from 'react-native';

export default function Header() {
  return (
    <View style={styles.container}>
      <View style={styles.logo}>
        <Text style={styles.icon}>🎮</Text>
      </View>

      <View style={styles.content}>
        <Text style={styles.title}>
          NEXUS GAMING
        </Text>

        <Text style={styles.subtitle}>
          Nâng cấp trải nghiệm Gaming
        </Text>

        <Text style={styles.tag}>
          SCREEN APP • 2026
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#19182E',
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: '#7C3AED',
    marginBottom: 18,
  },
  logo: {
    width: 60,
    height: 60,
    borderRadius: 18,
    backgroundColor: '#302050',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  icon: {
    fontSize: 32,
  },
  content: {
    flex: 1,
  },
  title: {
    fontSize: 23,
    fontWeight: 'bold',
    color: '#C4B5FD',
    letterSpacing: 1,
  },
  subtitle: {
    fontSize: 12,
    color: '#CBD5E1',
    marginTop: 5,
  },
  tag: {
    fontSize: 10,
    color: '#22D3EE',
    marginTop: 8,
    letterSpacing: 2,
  },
});
```

3. ScreenInfo.js
- Hiển thị chiều rộng và chiều cao vùng hiển thị.
- Hiển thị trạng thái màn hình ngang hoặc dọc.
- Hiển thị số cột sản phẩm hiện tại.
- Cập nhật thông tin khi kích thước cửa sổ thay đổi.
(CODE)

```

import React from 'react';
import {
  View,
  Text,
  StyleSheet,
} from 'react-native';

export default function ScreenInfo({
  width,
  height,
  orientation,
  columns,
}) {
  const items = [
    {
      label: 'Chiều rộng',
      value: Math.round(width) + ' dp',
    },
    {
      label: 'Chiều cao',
      value: Math.round(height) + ' dp',
    },
    {
      label: 'Chế độ',
      value: orientation,
    },
    {
      label: 'Bố cục',
      value: columns + ' cột',
    },
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        ⚡ THÔNG TIN MÀN HÌNH
      </Text>

      <View style={styles.grid}>
        {items.map((item, index) => (
          <View key={index} style={styles.item}>
            <Text style={styles.label}>
              {item.label}
            </Text>

            <Text style={styles.value}>
              {item.value}
            </Text>
          </View>
        ))}
      </View>

      <View style={styles.status}>
        <View style={styles.dot} />

        <Text style={styles.statusText}>
          Tự động cập nhật kích thước
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#19182E',
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: '#302A4D',
  },
  title: {
    color: '#C4B5FD',
    fontWeight: 'bold',
    fontSize: 15,
    marginBottom: 16,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  item: {
    width: '50%',
    padding: 12,
  },
  label: {
    color: '#94A3B8',
    fontSize: 12,
  },
  value: {
    color: '#67E8F9',
    fontSize: 21,
    fontWeight: 'bold',
    marginTop: 6,
  },
  status: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#102B29',
    borderRadius: 10,
    padding: 10,
    marginTop: 12,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#34D399',
    marginRight: 8,
  },
  statusText: {
    color: '#34D399',
    fontSize: 12,
  },
});

```

4. ProductCard.js
- Hiển thị thông tin của từng sản phẩm Gaming.
- Hiển thị hình ảnh, tên, danh mục, mô tả, giá và tình trạng sản phẩm.
- Sử dụng Image để hiển thị hình ảnh trực tuyến.
- Hiển thị biểu tượng thay thế khi hình ảnh bị lỗi.
- Tự động điều chỉnh chiều rộng thẻ sản phẩm.
- Cho phép tái sử dụng Component cho cả sáu sản phẩm.
(CODE)

```

import React from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
} from 'react-native';

const images = {
  '1': 'https://images.unsplash.com/photo-1527814050087-3793815479db?w=600',
  '2': 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600',
  '3': 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=600',
  '4': 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=600',
  '5': 'https://images.unsplash.com/photo-1600080972464-8e5f35f63d08?w=600',
  '6': 'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?w=600',
};

export default function ProductCard({
  product,
  cardWidth,
}) {
  const [imageError, setImageError] =
    React.useState(false);

  return (
    <View
      style={[
        styles.card,
        {
          width: cardWidth,
          borderColor: product.color,
        },
      ]}
    >
      <View style={styles.imageBox}>
        {imageError ? (
          <Text style={styles.icon}>
            {product.icon}
          </Text>
        ) : (
          <Image
            source={{ uri: images[product.id] }}
            style={styles.image}
            resizeMode="cover"
            onError={() => setImageError(true)}
          />
        )}

        <View style={styles.badge}>
          <Text style={styles.badgeText}>
            GAMING
          </Text>
        </View>
      </View>

      <View style={styles.content}>
        <Text
          style={[
            styles.category,
            { color: product.color },
          ]}
        >
          {product.category}
        </Text>

        <Text style={styles.name}>
          {product.name}
        </Text>

        <Text style={styles.description}>
          {product.description}
        </Text>

        <View style={styles.divider} />

        <Text style={styles.priceLabel}>
          Giá sản phẩm
        </Text>

        <Text style={styles.price}>
          {product.price.toLocaleString('vi-VN')} đ
        </Text>

        <Text style={styles.stock}>
          ● Còn hàng
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#19182E',
    borderRadius: 18,
    borderWidth: 1,
    overflow: 'hidden',
    marginBottom: 16,
  },
  imageBox: {
    height: 190,
    backgroundColor: '#25203E',
    alignItems: 'center',
    justifyContent: 'center',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  icon: {
    fontSize: 65,
  },
  badge: {
    position: 'absolute',
    top: 10,
    right: 10,
    backgroundColor: '#7C3AED',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 6,
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: 'bold',
  },
  content: {
    padding: 16,
  },
  category: {
    fontSize: 11,
    fontWeight: 'bold',
    letterSpacing: 2,
  },
  name: {
    color: '#FFFFFF',
    fontSize: 19,
    fontWeight: 'bold',
    marginTop: 8,
  },
  description: {
    color: '#94A3B8',
    fontSize: 13,
    lineHeight: 20,
    marginTop: 8,
    minHeight: 40,
  },
  divider: {
    height: 1,
    backgroundColor: '#302A4D',
    marginVertical: 12,
  },
  priceLabel: {
    color: '#94A3B8',
    fontSize: 11,
  },
  price: {
    color: '#22D3EE',
    fontSize: 22,
    fontWeight: 'bold',
    marginTop: 5,
  },
  stock: {
    color: '#34D399',
    fontSize: 12,
    marginTop: 10,
  },
});
```

5. ProductList.js
- Quản lý việc hiển thị danh sách sáu sản phẩm Gaming.
- Sử dụng hàm map() để tạo các ProductCard.
- Tính toán chiều rộng của từng thẻ sản phẩm.
- Sử dụng Flexbox để tự động sắp xếp sản phẩm theo một, hai hoặc ba cột.
(CODE)

```

import React from 'react';
import {
  View,
  StyleSheet,
} from 'react-native';

import ProductCard from './ProductCard';

export default function ProductList({
  products,
  columns,
  width,
}) {
  const padding = 32;
  const gap = 12;

  const cardWidth =
    (width - padding - gap * (columns - 1)) /
    columns;

  return (
    <View style={styles.container}>
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          cardWidth={cardWidth}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    alignItems: 'stretch',
  },
});
```

---

Ket Qua:

<img width="1231" height="716" alt="image" src="https://github.com/user-attachments/assets/6048e15e-5c1c-4970-b60c-8ee37eecadcf" />

<img width="420" height="719" alt="image" src="https://github.com/user-attachments/assets/70fe03ef-2cf5-40e7-ac2d-68cbf8848ba9" />
