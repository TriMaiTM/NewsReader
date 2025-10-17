# 📰 VnExpress Offline Reader

# 📰 VnExpress Offline Reader

Ứng dụng đọc tin tức VnExpress offline được xây dựng bằng React Native với Expo, kết nối RSS feeds của VnExpress, hỗ trợ cache dữ liệu và hoạt động offline.

## ✨ Tính năng

### Core Features
- **📱 Offline Reading**: Cache tin tức từ VnExpress khi online, đọc được khi offline
- **🔄 Real VnExpress Data**: Lấy tin tức thật từ RSS feeds của VnExpress
- **📶 Network Status**: Hiển thị trạng thái online/offline bằng tiếng Việt
- **🎯 Category Filter**: Lọc tin theo chuyên mục VnExpress (Số hóa, Thể thao, Kinh doanh, v.v.)
- **📖 Article Details**: Màn hình chi tiết bài viết với định dạng đẹp
- **↻ Pull to Refresh**: Kéo để làm mới tin tức từ VnExpress khi online

### Advanced Features
- **💾 Smart Caching**: Cache với thời gian hết hạn (30 phút)
- **🚫 Offline Indicators**: Thông báo rõ ràng khi offline
- **🎨 Beautiful UI**: Giao diện hiện đại với Material Design
- **⚡ Performance**: Tối ưu hiệu suất với FlatList và lazy loading

## 🛠 Technology Stack

- **React Native** `0.74.5` - Framework chính
- **Expo** `~51.0.28` - Development platform
- **AsyncStorage** - Cache offline data
- **NetInfo** - Kiểm tra trạng thái mạng
- **Context API** - State management
- **RSS Parser** - Parse VnExpress RSS feeds
- **Fetch API** - HTTP requests to VnExpress RSS

## 🚀 Cài đặt và Chạy

### Prerequisites
- Node.js (version 18 hoặc cao hơn)
- npm hoặc yarn
- Expo CLI
- Expo Go app (cho điện thoại)

### Installation
```bash
# Clone repository
git clone <repository-url>
cd offline-news-reader

# Cài đặt dependencies
npm install

# Chạy project
npm start
# hoặc
npx expo start
```

### Chạy trên thiết bị
1. **Android/iOS**: Quét QR code với Expo Go app
2. **Web**: Nhấn `w` trong terminal để mở trên web browser
3. **Android Emulator**: Nhấn `a` (cần cài Android Studio)
4. **iOS Simulator**: Nhấn `i` (chỉ trên macOS với Xcode)

## � VnExpress RSS Endpoints

App kết nối với các RSS feeds chính thức của VnExpress:

- **Trang chủ**: `https://vnexpress.net/rss/tin-moi-nhat.rss`
- **Thời sự**: `https://vnexpress.net/rss/thoi-su.rss`
- **Thế giới**: `https://vnexpress.net/rss/the-gioi.rss`
- **Kinh doanh**: `https://vnexpress.net/rss/kinh-doanh.rss`
- **Giải trí**: `https://vnexpress.net/rss/giai-tri.rss`
- **Thể thao**: `https://vnexpress.net/rss/the-thao.rss`
- **Pháp luật**: `https://vnexpress.net/rss/phap-luat.rss`
- **Giáo dục**: `https://vnexpress.net/rss/giao-duc.rss`
- **Sức khỏe**: `https://vnexpress.net/rss/suc-khoe.rss`
- **Đời sống**: `https://vnexpress.net/rss/gia-dinh.rss`
- **Du lịch**: `https://vnexpress.net/rss/du-lich.rss`
- **Số hóa**: `https://vnexpress.net/rss/so-hoa.rss`
- **Xe**: `https://vnexpress.net/rss/oto-xe-may.rss`

## �📁 Cấu trúc Project

```
src/
├── components/          # React components
│   ├── NewsCard.js     # Card hiển thị tin tức VnExpress
│   ├── CategoryFilter.js # Bộ lọc chuyên mục VnExpress
│   └── ArticleModal.js # Modal chi tiết bài viết
├── context/            # Context API
│   └── NewsContext.js  # State management cho VnExpress news
├── screens/            # Màn hình chính
│   └── NewsScreen.js   # Màn hình danh sách tin VnExpress
└── services/           # API services
    ├── newsAPI.js      # Mock API (không sử dụng)
    └── vnExpressAPI.js # VnExpress RSS API service
```

## 🎯 Cách sử dụng

### Khi Online
- App tự động fetch tin tức từ VnExpress RSS feeds
- Dữ liệu được cache trong AsyncStorage
- Pull-to-refresh để cập nhật tin mới từ VnExpress
- Lọc theo chuyên mục: Tin mới nhất, Số hóa, Thể thao, Kinh doanh, Sức khỏe, Giải trí, Thế giới, Thời sự

### Khi Offline
- Hiển thị banner "Offline - Hiển thị tin đã lưu"
- Load dữ liệu từ cache VnExpress
- Vẫn có thể đọc chi tiết bài viết
- Lọc theo chuyên mục vẫn hoạt động với dữ liệu đã cache

### Tương tác
- **Tap vào tin**: Xem chi tiết bài viết
- **Pull-to-refresh**: Làm mới (chỉ khi online)
- **Chọn category**: Lọc tin theo chuyên mục
- **Đóng modal**: Nhấn nút X hoặc swipe down

## 🔧 Customization

### Thay đổi nguồn RSS
Chỉnh sửa file `src/services/newsAPI.js` để:
- Thêm/sửa RSS URLs của VnExpress
- Thay đổi categories theo VnExpress
- Kết nối với RSS feeds khác (Dân trí, Tuổi trẻ, etc.)

### VnExpress RSS URLs được sử dụng
```javascript
const RSS_URLS = {
  'all': 'https://vnexpress.net/rss/tin-moi-nhat.rss',
  'technology': 'https://vnexpress.net/rss/so-hoa.rss',
  'sports': 'https://vnexpress.net/rss/the-thao.rss', 
  'business': 'https://vnexpress.net/rss/kinh-doanh.rss',
  'health': 'https://vnexpress.net/rss/suc-khoe.rss',
  'entertainment': 'https://vnexpress.net/rss/giai-tri.rss',
  'world': 'https://vnexpress.net/rss/the-gioi.rss',
  'politics': 'https://vnexpress.net/rss/thoi-su.rss'
};
```

### Thay đổi Cache Settings
Trong `src/context/NewsContext.js`:
```javascript
const CACHE_EXPIRY = 30 * 60 * 1000; // 30 phút
```

### Styling
Tất cả styles được định nghĩa trong StyleSheet của từng component, dễ dàng customize.

## 🧪 Testing

### Manual Testing
1. **Offline Test**: Tắt wifi/data để test offline mode
2. **Cache Test**: Refresh app nhiều lần để test cache
3. **Category Filter**: Test tất cả categories
4. **Pull-to-refresh**: Test với network on/off

### Performance Testing
- Monitor memory usage với Expo Dev Tools
- Test với large datasets
- Check render performance với FlatList

## 📈 Future Enhancements

### Planned Features
- [ ] Search functionality
- [ ] Bookmark articles
- [ ] Dark mode support
- [ ] Push notifications
- [ ] Image caching
- [ ] Infinite scroll
- [ ] Share articles
- [ ] Multiple languages

### Technical Improvements
- [ ] Add TypeScript
- [ ] Unit tests với Jest
- [ ] E2E tests với Detox
- [ ] Redux/Zustand for complex state
- [ ] Offline-first architecture
- [ ] Background sync

## 🐛 Troubleshooting

### Common Issues
1. **Metro bundler errors**: Clear cache với `npx expo start -c`
2. **Network request failed**: Kiểm tra internet connection
3. **AsyncStorage errors**: Clear app data trên device
4. **Image loading issues**: Kiểm tra image URLs

### Debug Mode
```bash
# Enable remote debugging
npx expo start --dev-client
```

## 📝 License

This project is licensed under the MIT License.

## 👤 Author

Created with ❤️ using React Native & Expo

---

**Note**: App này sử dụng dữ liệu thật từ VnExpress RSS feeds. Không cần API key hay authentication. Dữ liệu được tự động cập nhật từ VnExpress.