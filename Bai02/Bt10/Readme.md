Link expo:

"https://snack.expo.dev/@trangiabao/shoppingapp"

1. App.js
- Là file chính điều khiển toàn bộ ứng dụng ShoppingApp.
- Khởi tạo Redux Store để quản lý trạng thái giỏ hàng.
- Quản lý dữ liệu danh sách 8 sản phẩm.
- Điều hướng giữa các màn hình.
- Xử lý tìm kiếm, lọc sản phẩm và thanh toán giả lập.
- Kết nối các component để tạo thành ứng dụng hoàn chỉnh.
(CODE)

```

import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  TextInput,
} from 'react-native';

import { createStore } from 'redux';
import { Provider, useSelector, useDispatch } from 'react-redux';

import ProductCard from './components/ProductCard';
import ProductDetail from './components/ProductDetail';
import CartItem from './components/CartItem';
import CartBadge from './components/CartBadge';
import CartSummary from './components/CartSummary';

const products = [
  {
    id: 1,
    name: 'Intel Core i9-14900K',
    category: 'CPU',
    price: 13990000,
    icon: '⚙️',
    description: 'CPU Intel Core i9 thế hệ 14, 24 nhân, 32 luồng. Hiệu năng mạnh mẽ cho gaming và đồ họa.',
  },
  {
    id: 2,
    name: 'NVIDIA RTX 4090',
    category: 'VGA',
    price: 49990000,
    icon: '🎮',
    description: 'Card đồ họa 24GB GDDR6X, hỗ trợ Ray Tracing và DLSS, chơi game 4K mượt mà.',
  },
  {
    id: 3,
    name: 'Corsair Vengeance 32GB',
    category: 'RAM',
    price: 3290000,
    icon: '💾',
    description: 'RAM DDR5 32GB tốc độ cao, thiết kế RGB dành cho máy tính gaming.',
  },
  {
    id: 4,
    name: 'Samsung 990 PRO 2TB',
    category: 'SSD',
    price: 4590000,
    icon: '💽',
    description: 'Ổ cứng SSD NVMe PCIe 4.0 dung lượng 2TB, tốc độ đọc lên đến 7450MB/s.',
  },
  {
    id: 5,
    name: 'ASUS ROG Z790',
    category: 'Mainboard',
    price: 8990000,
    icon: '🔌',
    description: 'Bo mạch chủ gaming cao cấp, hỗ trợ RAM DDR5 và CPU Intel tương thích.',
  },
  {
    id: 6,
    name: 'Corsair RM850x',
    category: 'Nguồn',
    price: 3490000,
    icon: '⚡',
    description: 'Nguồn máy tính 850W chuẩn 80 Plus Gold, thiết kế dây cáp modular.',
  },
  {
    id: 7,
    name: 'NZXT Kraken 360',
    category: 'Tản nhiệt',
    price: 5990000,
    icon: '❄️',
    description: 'Tản nhiệt nước AIO 360mm, làm mát CPU hiệu suất cao.',
  },
  {
    id: 8,
    name: 'Lian Li O11 Dynamic',
    category: 'Case',
    price: 3990000,
    icon: '🖥️',
    description: 'Vỏ máy tính kính cường lực, không gian rộng rãi, thiết kế gaming hiện đại.',
  },
];

const initialState = {
  cart: [],
};

function cartReducer(state = initialState, action) {
  switch (action.type) {
    case 'ADD': {
      const existing = state.cart.find(
        item => item.id === action.payload.id
      );

      if (existing) {
        return {
          ...state,
          cart: state.cart.map(item =>
            item.id === action.payload.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          ),
        };
      }

      return {
        ...state,
        cart: [
          ...state.cart,
          { ...action.payload, quantity: 1 },
        ],
      };
    }

    case 'INCREASE':
      return {
        ...state,
        cart: state.cart.map(item =>
          item.id === action.payload
            ? { ...item, quantity: item.quantity + 1 }
            : item
        ),
      };

    case 'DECREASE':
      return {
        ...state,
        cart: state.cart
          .map(item =>
            item.id === action.payload
              ? { ...item, quantity: item.quantity - 1 }
              : item
          )
          .filter(item => item.quantity > 0),
      };

    case 'REMOVE':
      return {
        ...state,
        cart: state.cart.filter(
          item => item.id !== action.payload
        ),
      };

    case 'CLEAR':
      return {
        ...state,
        cart: [],
      };

    default:
      return state;
  }
}

const store = createStore(cartReducer);

const money = value =>
  value.toLocaleString('vi-VN') + ' đ';

function ShoppingApp() {
  const [screen, setScreen] = useState('home');
  const [selected, setSelected] = useState(null);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('Tất cả');

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [payment, setPayment] = useState('COD');
  const [error, setError] = useState('');
  const [order, setOrder] = useState(null);

  const cart = useSelector(state => state.cart);
  const dispatch = useDispatch();

  const totalQuantity = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const categories = [
    'Tất cả',
    ...new Set(products.map(item => item.category)),
  ];

  const filteredProducts = products.filter(item => {
    const matchSearch = item.name
      .toLowerCase()
      .includes(search.trim().toLowerCase());

    const matchCategory =
      category === 'Tất cả' || item.category === category;

    return matchSearch && matchCategory;
  });

  function openProduct(product) {
    setSelected(product);
    setScreen('detail');
  }

  function openCheckout() {
    setError('');
    setScreen('checkout');
  }

  function checkout() {
    if (cart.length === 0) {
      setError('Giỏ hàng đang trống!');
      return;
    }

    if (!name.trim() || !phone.trim() || !address.trim()) {
      setError('Vui lòng nhập đầy đủ thông tin nhận hàng!');
      return;
    }

    if (!/^0[0-9]{9}$/.test(phone.trim())) {
      setError('Số điện thoại phải gồm 10 chữ số và bắt đầu bằng số 0!');
      return;
    }

    setOrder({
      id: 'PC' + Date.now().toString().slice(-8),
      name: name.trim(),
      phone: phone.trim(),
      address: address.trim(),
      payment,
      quantity: totalQuantity,
      total: totalPrice,
    });

    dispatch({ type: 'CLEAR' });
    setError('');
    setScreen('success');
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar
        barStyle="light-content"
        backgroundColor="#090B16"
      />

      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => setScreen('home')}
        >
          <Text style={styles.brand}>⚡ PC GAMING</Text>
          <Text style={styles.headerSub}>
            CỬA HÀNG LINH KIỆN MÁY TÍNH
          </Text>
        </TouchableOpacity>

        <CartBadge
          onPress={() => setScreen('cart')}
        />
      </View>

      <View style={{ flex: 1 }}>

        {screen === 'home' && (
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.page}
          >
            <View style={styles.banner}>
              <Text style={styles.bannerLabel}>
                ⚡ GAMING COLLECTION
              </Text>

              <Text style={styles.bannerTitle}>
                BUILD YOUR{'\n'}DREAM PC
              </Text>

              <Text style={styles.bannerDescription}>
                Linh kiện cao cấp.{'\n'}
                Hiệu năng vượt trội.
              </Text>

              <Text style={styles.bannerTag}>
                🔥 KHÁM PHÁ NGAY
              </Text>
            </View>

            <View style={styles.benefits}>
              <View style={styles.benefit}>
                <Text style={styles.benefitIcon}>🛡️</Text>
                <Text style={styles.benefitText}>
                  Chính hãng
                </Text>
              </View>

              <View style={styles.benefit}>
                <Text style={styles.benefitIcon}>🚚</Text>
                <Text style={styles.benefitText}>
                  Miễn phí ship
                </Text>
              </View>

              <View style={styles.benefit}>
                <Text style={styles.benefitIcon}>🎧</Text>
                <Text style={styles.benefitText}>
                  Hỗ trợ 24/7
                </Text>
              </View>
            </View>

            <TextInput
              style={styles.input}
              placeholder="🔍 Tìm kiếm linh kiện..."
              placeholderTextColor="#8790A8"
              value={search}
              onChangeText={setSearch}
            />

            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              style={{ marginBottom: 20 }}
            >
              {categories.map(item => (
                <TouchableOpacity
                  key={item}
                  style={[
                    styles.categoryButton,
                    category === item &&
                      styles.activeCategory,
                  ]}
                  onPress={() => setCategory(item)}
                >
                  <Text style={styles.categoryText}>
                    {item}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>

            <Text style={styles.sectionTitle}>
              🔥 Sản phẩm nổi bật
            </Text>

            <Text style={styles.description}>
              Tìm thấy {filteredProducts.length} sản phẩm
            </Text>

            <View style={styles.productGrid}>
              {filteredProducts.map(product => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onPress={() => openProduct(product)}
                />
              ))}
            </View>

            {filteredProducts.length === 0 && (
              <View style={styles.empty}>
                <Text style={styles.emptyIcon}>🔍</Text>
                <Text style={styles.emptyText}>
                  Không tìm thấy sản phẩm
                </Text>
              </View>
            )}

            <Text style={styles.footer}>
              © 2026 PC Gaming Store | ShoppingApp
            </Text>
          </ScrollView>
        )}

        {screen === 'detail' && selected && (
          <ProductDetail
            product={selected}
            goBack={() => setScreen('home')}
            goCart={() => setScreen('cart')}
          />
        )}

        {screen === 'cart' && (
          <ScrollView contentContainerStyle={styles.page}>
            <TouchableOpacity
              onPress={() => setScreen('home')}
            >
              <Text style={styles.back}>
                ‹ Tiếp tục mua sắm
              </Text>
            </TouchableOpacity>

            <Text style={styles.title}>
              🛒 Giỏ hàng của bạn
            </Text>

            <Text style={styles.description}>
              Bạn đang có {totalQuantity} sản phẩm
            </Text>

            {cart.length === 0 ? (
              <View style={styles.empty}>
                <Text style={styles.emptyIcon}>🛒</Text>

                <Text style={styles.emptyText}>
                  Giỏ hàng đang trống
                </Text>

                <Text style={styles.description}>
                  Hãy chọn những linh kiện bạn yêu thích.
                </Text>

                <TouchableOpacity
                  style={styles.primaryButton}
                  onPress={() => setScreen('home')}
                >
                  <Text style={styles.buttonText}>
                    MUA SẮM NGAY
                  </Text>
                </TouchableOpacity>
              </View>
            ) : (
              <>
                {cart.map(item => (
                  <CartItem
                    key={item.id}
                    item={item}
                  />
                ))}

                <CartSummary
                  onCheckout={openCheckout}
                />

                <TouchableOpacity
                  style={styles.clearButton}
                  onPress={() =>
                    dispatch({ type: 'CLEAR' })
                  }
                >
                  <Text style={styles.clearText}>
                    Xóa toàn bộ giỏ hàng
                  </Text>
                </TouchableOpacity>
              </>
            )}
          </ScrollView>
        )}

        {screen === 'checkout' && (
          <ScrollView
            contentContainerStyle={styles.page}
            keyboardShouldPersistTaps="handled"
          >
            <TouchableOpacity
              onPress={() => setScreen('cart')}
            >
              <Text style={styles.back}>
                ‹ Quay lại giỏ hàng
              </Text>
            </TouchableOpacity>

            <Text style={styles.title}>
              💳 Thanh toán
            </Text>

            <View style={styles.panel}>
              <Text style={styles.sectionTitle}>
                Thông tin nhận hàng
              </Text>

              <Text style={styles.label}>Họ và tên</Text>

              <TextInput
                style={styles.input}
                placeholder="Nhập họ và tên"
                placeholderTextColor="#8790A8"
                value={name}
                onChangeText={setName}
              />

              <Text style={styles.label}>
                Số điện thoại
              </Text>

              <TextInput
                style={styles.input}
                placeholder="Nhập số điện thoại"
                placeholderTextColor="#8790A8"
                keyboardType="phone-pad"
                maxLength={10}
                value={phone}
                onChangeText={setPhone}
              />

              <Text style={styles.label}>
                Địa chỉ nhận hàng
              </Text>

              <TextInput
                style={[styles.input, { minHeight: 80 }]}
                placeholder="Nhập địa chỉ nhận hàng"
                placeholderTextColor="#8790A8"
                multiline
                value={address}
                onChangeText={setAddress}
              />
            </View>

            <View style={styles.panel}>
              <Text style={styles.sectionTitle}>
                Phương thức thanh toán
              </Text>

              <TouchableOpacity
                style={[
                  styles.paymentOption,
                  payment === 'COD' &&
                    styles.activePayment,
                ]}
                onPress={() => setPayment('COD')}
              >
                <Text style={styles.white}>
                  {payment === 'COD' ? '◉' : '○'}
                  {'  '}💵 Thanh toán khi nhận hàng
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[
                  styles.paymentOption,
                  payment === 'BANK' &&
                    styles.activePayment,
                ]}
                onPress={() => setPayment('BANK')}
              >
                <Text style={styles.white}>
                  {payment === 'BANK' ? '◉' : '○'}
                  {'  '}🏦 Chuyển khoản giả lập
                </Text>
              </TouchableOpacity>
            </View>

            <View style={styles.panel}>
              <Text style={styles.sectionTitle}>
                Chi tiết đơn hàng
              </Text>

              {cart.map(item => (
                <View
                  key={item.id}
                  style={styles.summaryRow}
                >
                  <Text
                    style={[
                      styles.description,
                      { flex: 1, marginRight: 10 },
                    ]}
                  >
                    {item.name} x{item.quantity}
                  </Text>

                  <Text style={styles.white}>
                    {money(item.price * item.quantity)}
                  </Text>
                </View>
              ))}

              <View style={styles.divider} />

              <View style={styles.summaryRow}>
                <Text style={styles.white}>
                  Tổng số lượng
                </Text>

                <Text style={styles.white}>
                  {totalQuantity}
                </Text>
              </View>

              <View style={styles.summaryRow}>
                <Text style={styles.white}>
                  Phí vận chuyển
                </Text>

                <Text style={styles.green}>
                  Miễn phí
                </Text>
              </View>

              <View style={styles.summaryRow}>
                <Text style={styles.white}>
                  Tổng thanh toán
                </Text>

                <Text style={styles.price}>
                  {money(totalPrice)}
                </Text>
              </View>
            </View>

            {error !== '' && (
              <Text style={styles.error}>
                {error}
              </Text>
            )}

            <TouchableOpacity
              style={styles.primaryButton}
              onPress={checkout}
            >
              <Text style={styles.buttonText}>
                XÁC NHẬN ĐẶT HÀNG
              </Text>
            </TouchableOpacity>

            <Text style={styles.note}>
              Đây là chức năng thanh toán giả lập.
              Không phát sinh giao dịch thực tế.
            </Text>
          </ScrollView>
        )}

        {screen === 'success' && order && (
          <ScrollView
            contentContainerStyle={styles.successPage}
          >
            <View style={styles.successCircle}>
              <Text style={styles.successIcon}>✓</Text>
            </View>

            <Text style={styles.successTitle}>
              ĐẶT HÀNG THÀNH CÔNG!
            </Text>

            <Text style={styles.successDescription}>
              Cảm ơn {order.name} đã mua sắm tại
              PC Gaming Store.
            </Text>

            <View style={styles.orderPanel}>
              <Text style={styles.sectionTitle}>
                Thông tin đơn hàng
              </Text>

              <Text style={styles.orderCode}>
                #{order.id}
              </Text>

              <View style={styles.divider} />

              <Text style={styles.description}>
                Người nhận: {order.name}
              </Text>

              <Text style={styles.description}>
                Điện thoại: {order.phone}
              </Text>

              <Text style={styles.description}>
                Địa chỉ: {order.address}
              </Text>

              <Text style={styles.description}>
                Số lượng: {order.quantity} sản phẩm
              </Text>

              <Text style={styles.description}>
                Thanh toán: {
                  order.payment === 'COD'
                    ? 'Khi nhận hàng'
                    : 'Chuyển khoản giả lập'
                }
              </Text>

              <View style={styles.divider} />

              <Text style={styles.white}>
                Tổng giá trị đơn hàng
              </Text>

              <Text style={styles.successPrice}>
                {money(order.total)}
              </Text>

              <Text style={styles.green}>
                ✓ Đã xác nhận đơn hàng giả lập
              </Text>
            </View>

            <TouchableOpacity
              style={styles.primaryButton}
              onPress={() => {
                setName('');
                setPhone('');
                setAddress('');
                setPayment('COD');
                setScreen('home');
              }}
            >
              <Text style={styles.buttonText}>
                TIẾP TỤC MUA SẮM
              </Text>
            </TouchableOpacity>
          </ScrollView>
        )}
      </View>

      <View style={styles.navigation}>
        <TouchableOpacity
          style={styles.navItem}
          onPress={() => setScreen('home')}
        >
          <Text style={styles.navIcon}>🏠</Text>

          <Text
            style={[
              styles.navText,
              screen === 'home' && styles.activeNav,
            ]}
          >
            Trang chủ
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.navItem}
          onPress={() => {
            setCategory('Tất cả');
            setSearch('');
            setScreen('home');
          }}
        >
          <Text style={styles.navIcon}>🖥️</Text>

          <Text style={styles.navText}>
            Sản phẩm
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.navItem}
          onPress={() => setScreen('cart')}
        >
          <Text style={styles.navIcon}>🛒</Text>

          <Text
            style={[
              styles.navText,
              screen === 'cart' && styles.activeNav,
            ]}
          >
            Giỏ hàng ({totalQuantity})
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

export default function App() {
  return (
    <Provider store={store}>
      <ShoppingApp />
    </Provider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#090B16',
    paddingTop: StatusBar.currentHeight || 0,
  },

  header: {
    padding: 18,
    backgroundColor: '#101426',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderBottomColor: '#303650',
  },

  brand: {
    color: '#A78BFA',
    fontSize: 24,
    fontWeight: '900',
  },

  headerSub: {
    color: '#8790A8',
    fontSize: 9,
    fontWeight: 'bold',
    marginTop: 5,
    letterSpacing: 1,
  },

  page: {
    padding: 16,
    paddingBottom: 30,
  },

  banner: {
    backgroundColor: '#251451',
    borderRadius: 22,
    borderWidth: 1,
    borderColor: '#8B5CF6',
    padding: 25,
    marginBottom: 18,
  },

  bannerLabel: {
    color: '#22D3EE',
    fontSize: 12,
    fontWeight: 'bold',
    letterSpacing: 2,
  },

  bannerTitle: {
    color: '#FFFFFF',
    fontSize: 36,
    fontWeight: '900',
    marginVertical: 15,
  },

  bannerDescription: {
    color: '#C4B5FD',
    fontSize: 15,
    lineHeight: 23,
  },

  bannerTag: {
    color: '#22D3EE',
    fontWeight: 'bold',
    marginTop: 20,
  },

  benefits: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },

  benefit: {
    width: '32%',
    backgroundColor: '#171B30',
    borderRadius: 12,
    paddingVertical: 15,
    alignItems: 'center',
  },

  benefitIcon: {
    fontSize: 25,
    marginBottom: 8,
  },

  benefitText: {
    color: '#C4B5FD',
    fontSize: 11,
    fontWeight: 'bold',
  },

  input: {
    backgroundColor: '#171B30',
    borderWidth: 1,
    borderColor: '#303650',
    borderRadius: 12,
    padding: 15,
    color: '#FFFFFF',
    fontSize: 15,
    marginBottom: 15,
  },

  categoryButton: {
    backgroundColor: '#1B2035',
    paddingHorizontal: 17,
    paddingVertical: 11,
    borderRadius: 22,
    marginRight: 8,
  },

  activeCategory: {
    backgroundColor: '#7C3AED',
  },

  categoryText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: 'bold',
  },

  sectionTitle: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
  },

  title: {
    color: '#FFFFFF',
    fontSize: 27,
    fontWeight: '900',
    marginBottom: 15,
  },

  description: {
    color: '#B4BDD3',
    fontSize: 14,
    lineHeight: 23,
    marginBottom: 8,
  },

  productGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginTop: 15,
  },

  back: {
    color: '#A78BFA',
    fontSize: 16,
    marginBottom: 20,
  },

  panel: {
    backgroundColor: '#15192C',
    borderWidth: 1,
    borderColor: '#303650',
    borderRadius: 17,
    padding: 18,
    marginBottom: 16,
  },

  label: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 8,
  },

  primaryButton: {
    backgroundColor: '#7C3AED',
    borderRadius: 13,
    paddingVertical: 17,
    paddingHorizontal: 20,
    marginTop: 12,
    alignItems: 'center',
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: 'bold',
    textAlign: 'center',
  },

  empty: {
    alignItems: 'center',
    paddingVertical: 45,
  },

  emptyIcon: {
    fontSize: 75,
    marginBottom: 20,
  },

  emptyText: {
    color: '#FFFFFF',
    fontSize: 21,
    fontWeight: 'bold',
    marginBottom: 12,
    textAlign: 'center',
  },

  clearButton: {
    borderWidth: 1,
    borderColor: '#FB7185',
    padding: 14,
    borderRadius: 12,
    marginTop: 20,
  },

  clearText: {
    color: '#FB7185',
    textAlign: 'center',
    fontWeight: 'bold',
  },

  paymentOption: {
    borderWidth: 1,
    borderColor: '#303650',
    borderRadius: 12,
    padding: 15,
    marginBottom: 10,
  },

  activePayment: {
    backgroundColor: '#251451',
    borderColor: '#A78BFA',
  },

  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 8,
  },

  white: {
    color: '#FFFFFF',
    fontSize: 14,
  },

  green: {
    color: '#34D399',
    fontWeight: 'bold',
  },

  price: {
    color: '#C4B5FD',
    fontSize: 18,
    fontWeight: 'bold',
  },

  divider: {
    height: 1,
    backgroundColor: '#303650',
    marginVertical: 15,
  },

  error: {
    color: '#FB7185',
    backgroundColor: '#351A2B',
    padding: 13,
    borderRadius: 10,
    marginBottom: 10,
    fontSize: 14,
  },

  note: {
    color: '#8790A8',
    fontSize: 12,
    textAlign: 'center',
    marginTop: 15,
    lineHeight: 20,
  },

  successPage: {
    padding: 22,
    paddingTop: 40,
    alignItems: 'center',
  },

  successCircle: {
    width: 110,
    height: 110,
    borderRadius: 55,
    backgroundColor: '#064E3B',
    borderWidth: 3,
    borderColor: '#34D399',
    alignItems: 'center',
    justifyContent: 'center',
  },

  successIcon: {
    color: '#34D399',
    fontSize: 70,
    fontWeight: 'bold',
  },

  successTitle: {
    color: '#34D399',
    fontSize: 26,
    fontWeight: '900',
    textAlign: 'center',
    marginVertical: 20,
  },

  successDescription: {
    color: '#B4BDD3',
    fontSize: 15,
    textAlign: 'center',
    lineHeight: 24,
  },

  orderPanel: {
    width: '100%',
    backgroundColor: '#171B30',
    borderWidth: 1,
    borderColor: '#303650',
    borderRadius: 18,
    padding: 20,
    marginVertical: 20,
  },

  orderCode: {
    color: '#22D3EE',
    fontSize: 22,
    fontWeight: 'bold',
  },

  successPrice: {
    color: '#A78BFA',
    fontSize: 28,
    fontWeight: '900',
    marginVertical: 12,
  },

  navigation: {
    flexDirection: 'row',
    backgroundColor: '#101426',
    borderTopWidth: 1,
    borderTopColor: '#303650',
    paddingVertical: 12,
  },

  navItem: {
    flex: 1,
    alignItems: 'center',
  },

  navIcon: {
    fontSize: 24,
    marginBottom: 5,
  },

  navText: {
    color: '#8790A8',
    fontSize: 12,
    fontWeight: 'bold',
  },

  activeNav: {
    color: '#A78BFA',
  },

  footer: {
    color: '#8790A8',
    textAlign: 'center',
    fontSize: 12,
    marginTop: 20,
  },
});

```

2. ProductCard.js
- Hiển thị tên, biểu tượng, danh mục và giá sản phẩm.
- Cho phép người dùng xem chi tiết sản phẩm.
- Thêm sản phẩm vào giỏ hàng thông qua Redux.
(CODE)

```
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useDispatch } from 'react-redux';

export default function ProductCard({ product, onPress }) {
  const dispatch = useDispatch();

  return (
    <View style={styles.card}>
      <TouchableOpacity onPress={onPress}>
        <View style={styles.image}>
          <Text style={{ fontSize: 60 }}>{product.icon}</Text>
        </View>
        <Text style={styles.category}>{product.category}</Text>
        <Text style={styles.name}>{product.name}</Text>
        <Text style={styles.price}>
          {product.price.toLocaleString('vi-VN')} đ
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.button}
        onPress={() => dispatch({
          type: 'ADD',
          payload: product
        })}
      >
        <Text style={styles.buttonText}>+ Thêm vào giỏ</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '48%',
    backgroundColor: '#15192C',
    padding: 12,
    borderRadius: 16,
    marginBottom: 15
  },
  image: {
    height: 120,
    backgroundColor: '#242047',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center'
  },
  category: {
    color: '#22D3EE',
    marginTop: 10
  },
  name: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: 'bold',
    minHeight: 40
  },
  price: {
    color: '#C4B5FD',
    fontWeight: 'bold',
    marginVertical: 10
  },
  button: {
    backgroundColor: '#7C3AED',
    padding: 12,
    borderRadius: 10
  },
  buttonText: {
    color: '#FFFFFF',
    textAlign: 'center',
    fontWeight: 'bold'
  }
});
```

3. ProductDetail.js
- Hiển thị thông tin chi tiết và mô tả sản phẩm.
- Hiển thị giá tiền và tình trạng còn hàng.
- Cung cấp chức năng thêm vào giỏ hàng và mua ngay.
(CODE)

```
import React from 'react';
import {
  View, Text, ScrollView,
  TouchableOpacity, StyleSheet, Alert
} from 'react-native';
import { useDispatch } from 'react-redux';

export default function ProductDetail({ product, goBack, goCart }) {
  const dispatch = useDispatch();

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <TouchableOpacity onPress={goBack}>
        <Text style={styles.back}>‹ Quay lại cửa hàng</Text>
      </TouchableOpacity>

      <View style={styles.image}>
        <Text style={{ fontSize: 110 }}>{product.icon}</Text>
      </View>

      <Text style={styles.name}>{product.name}</Text>

      <Text style={styles.price}>
        {product.price.toLocaleString('vi-VN')} đ
      </Text>

      <Text style={styles.stock}>● Còn hàng</Text>

      <Text style={styles.title}>Thông tin sản phẩm</Text>
      <Text style={styles.description}>
        {product.description}
      </Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => {
          dispatch({ type: 'ADD', payload: product });
          Alert.alert('Thành công', 'Đã thêm vào giỏ hàng');
        }}
      >
        <Text style={styles.buttonText}>THÊM VÀO GIỎ</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, { backgroundColor: '#0891B2' }]}
        onPress={() => {
          dispatch({ type: 'ADD', payload: product });
          goCart();
        }}
      >
        <Text style={styles.buttonText}>MUA NGAY</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#090B16',
    flexGrow: 1
  },
  back: {
    color: '#A78BFA',
    fontSize: 16,
    marginBottom: 20
  },
  image: {
    height: 230,
    backgroundColor: '#242047',
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center'
  },
  name: {
    color: '#FFFFFF',
    fontSize: 25,
    fontWeight: 'bold',
    marginTop: 20
  },
  price: {
    color: '#A78BFA',
    fontSize: 26,
    fontWeight: 'bold',
    marginVertical: 12
  },
  stock: {
    color: '#34D399',
    marginBottom: 20
  },
  title: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold'
  },
  description: {
    color: '#B4BDD3',
    fontSize: 16,
    lineHeight: 25,
    marginVertical: 15
  },
  button: {
    backgroundColor: '#7C3AED',
    padding: 16,
    borderRadius: 12,
    marginTop: 12
  },
  buttonText: {
    color: '#FFFFFF',
    textAlign: 'center',
    fontWeight: 'bold'
  }
});
```

4. CartItem.js
- Hiển thị từng sản phẩm trong giỏ hàng.
- Cho phép tăng, giảm số lượng sản phẩm.
- Xóa sản phẩm khỏi giỏ hàng.
- Tự động cập nhật thành tiền của từng sản phẩm.
(CODE)

```
import React from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet
} from 'react-native';
import { useDispatch } from 'react-redux';

export default function CartItem({ item }) {
  const dispatch = useDispatch();

  return (
    <View style={styles.card}>
      <Text style={styles.icon}>{item.icon}</Text>

      <View style={{ flex: 1 }}>
        <Text style={styles.name}>{item.name}</Text>

        <Text style={styles.price}>
          {item.price.toLocaleString('vi-VN')} đ
        </Text>

        <View style={styles.row}>
          <TouchableOpacity
            style={styles.button}
            onPress={() => dispatch({
              type: 'DECREASE',
              payload: item.id
            })}
          >
            <Text style={styles.white}>−</Text>
          </TouchableOpacity>

          <Text style={styles.quantity}>{item.quantity}</Text>

          <TouchableOpacity
            style={styles.button}
            onPress={() => dispatch({
              type: 'INCREASE',
              payload: item.id
            })}
          >
            <Text style={styles.white}>+</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => dispatch({
              type: 'REMOVE',
              payload: item.id
            })}
          >
            <Text style={styles.remove}>Xóa</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.total}>
          Thành tiền: {(item.price * item.quantity)
            .toLocaleString('vi-VN')} đ
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: '#171B30',
    padding: 15,
    borderRadius: 15,
    marginBottom: 12
  },
  icon: {
    fontSize: 45,
    marginRight: 15
  },
  name: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold'
  },
  price: {
    color: '#A78BFA',
    marginVertical: 10
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center'
  },
  button: {
    backgroundColor: '#7C3AED',
    width: 35,
    height: 35,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center'
  },
  white: {
    color: '#FFFFFF',
    fontSize: 20
  },
  quantity: {
    color: '#FFFFFF',
    fontSize: 17,
    marginHorizontal: 15
  },
  remove: {
    color: '#FB7185',
    marginLeft: 20
  },
  total: {
    color: '#B4BDD3',
    marginTop: 12
  }
});
```

5. CartBadge.js
- Hiển thị biểu tượng giỏ hàng.
- Hiển thị tổng số lượng sản phẩm trong giỏ.
- Tự động cập nhật số lượng khi dữ liệu Redux thay đổi.
- Cho phép chuyển đến màn hình giỏ hàng.
(CODE)

```
import React from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet
} from 'react-native';
import { useSelector } from 'react-redux';

export default function CartBadge({ onPress }) {
  const cart = useSelector(state => state.cart);

  const totalQuantity = cart.reduce(
    (sum, item) => sum + item.quantity, 0
  );

  return (
    <TouchableOpacity style={styles.container} onPress={onPress}>
      <Text style={styles.icon}>🛒</Text>

      <View style={styles.badge}>
        <Text style={styles.number}>{totalQuantity}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#242047',
    padding: 12,
    borderRadius: 15
  },
  icon: {
    fontSize: 28
  },
  badge: {
    position: 'absolute',
    top: -5,
    right: -5,
    backgroundColor: '#EC4899',
    minWidth: 24,
    height: 24,
    paddingHorizontal: 4,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center'
  },
  number: {
    color: '#FFFFFF',
    fontWeight: 'bold'
  }
});
```

6. CartSummary.js
- Tính tổng số lượng sản phẩm.
- Tính tổng số tiền cần thanh toán.
- Hiển thị thông tin phí vận chuyển.
- Cung cấp nút chuyển đến màn hình thanh toán.
(CODE)

```
import React from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet
} from 'react-native';
import { useSelector } from 'react-redux';

export default function CartSummary({ onCheckout }) {
  const cart = useSelector(state => state.cart);

  const totalQuantity = cart.reduce(
    (sum, item) => sum + item.quantity, 0
  );

  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.quantity, 0
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Tổng đơn hàng</Text>

      <View style={styles.row}>
        <Text style={styles.text}>Tổng số lượng</Text>
        <Text style={styles.text}>{totalQuantity}</Text>
      </View>

      <View style={styles.row}>
        <Text style={styles.text}>Phí vận chuyển</Text>
        <Text style={styles.free}>Miễn phí</Text>
      </View>

      <View style={styles.row}>
        <Text style={styles.text}>Tổng thanh toán</Text>
        <Text style={styles.price}>
          {totalPrice.toLocaleString('vi-VN')} đ
        </Text>
      </View>

      <TouchableOpacity
        style={[
          styles.button,
          cart.length === 0 && { opacity: 0.4 }
        ]}
        disabled={cart.length === 0}
        onPress={onCheckout}
      >
        <Text style={styles.buttonText}>THANH TOÁN</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#171B30',
    padding: 20,
    borderRadius: 15,
    marginTop: 15
  },
  title: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 15
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 10
  },
  text: {
    color: '#FFFFFF',
    fontSize: 15
  },
  free: {
    color: '#34D399'
  },
  price: {
    color: '#A78BFA',
    fontSize: 18,
    fontWeight: 'bold'
  },
  button: {
    backgroundColor: '#7C3AED',
    padding: 17,
    borderRadius: 12,
    marginTop: 15
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    textAlign: 'center'
  }
});
```

Ket Qua Hien Thi:

<img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/8cd221e6-b4ef-4b9e-95fd-f2dc311c16dc" />

<img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/f75bfb84-1f3b-478d-a47c-beccc81468bb" />

<img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/2f198232-3d1e-4fdd-967c-492cf2a3b3ac" />

<img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/143c4021-7bf1-4385-93ad-eecb6929d86c" />
