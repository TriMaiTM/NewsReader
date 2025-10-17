// Fallback service khi CORS hoặc network error
export const fallbackNewsData = [
  {
    id: 'fb_1',
    title: 'Demo: Ứng dụng VnExpress Reader đã sẵn sàng',
    summary: 'Ứng dụng đọc tin tức VnExpress offline với đầy đủ tính năng đã được hoàn thành.',
    content: `Ứng dụng VnExpress Offline Reader đã được phát triển thành công với các tính năng:

## Tính năng chính

### Kết nối VnExpress
- Lấy tin tức từ RSS feeds chính thức của VnExpress
- Hỗ trợ 13+ chuyên mục tin tức
- Cache thông minh với AsyncStorage

### Offline Support  
- Đọc tin tức khi không có mạng
- Hiển thị thông báo trạng thái offline
- Pull-to-refresh khi có kết nối

### Giao diện đẹp
- Thiết kế Material Design
- Màu sắc theo từng chuyên mục
- Modal chi tiết bài viết

Trên mobile (Android/iOS), app sẽ kết nối trực tiếp với VnExpress RSS feeds.
Trên web có thể gặp lỗi CORS, đã được xử lý với proxy service.`,
    category: 'trangchu',
    author: 'VnExpress Reader Team',
    publishedAt: new Date().toISOString(),
    imageUrl: 'https://via.placeholder.com/400x200/0066CC/FFFFFF?text=VnExpress+Reader',
    readTime: '2 phút đọc',
    url: ''
  },
  {
    id: 'fb_2', 
    title: 'Hướng dẫn sử dụng ứng dụng VnExpress Reader',
    summary: 'Cách sử dụng các tính năng chính của ứng dụng đọc tin VnExpress offline.',
    content: `Hướng dẫn chi tiết sử dụng VnExpress Offline Reader:

## Cách sử dụng

### Đọc tin tức
1. Mở ứng dụng và chờ tải tin từ VnExpress
2. Tap vào bài viết để đọc chi tiết  
3. Swipe để đóng màn hình chi tiết

### Lọc theo chuyên mục
- Tap vào các category ở phía trên
- Chọn "Tất cả" để xem tất cả tin
- Các chuyên mục: Thời sự, Thế giới, Kinh doanh, v.v.

### Làm mới tin tức
- Kéo xuống ở đầu danh sách để refresh
- Chỉ hoạt động khi có kết nối internet

### Chế độ offline
- App tự động lưu cache khi online
- Khi offline, hiển thị tin đã lưu
- Thông báo rõ ràng trạng thái mạng

Trải nghiệm tốt nhất trên mobile với Expo Go!`,
    category: 'sohoa',
    author: 'VnExpress Reader Guide',
    publishedAt: new Date(Date.now() - 3600000).toISOString(), // 1 hour ago
    imageUrl: 'https://via.placeholder.com/400x200/5AC8FA/FFFFFF?text=Hướng+dẫn',
    readTime: '3 phút đọc',
    url: ''
  },
  {
    id: 'fb_3',
    title: 'Thông báo: Sử dụng trên Mobile để trải nghiệm tốt nhất', 
    summary: 'Để kết nối trực tiếp với VnExpress RSS, nên sử dụng app trên điện thoại với Expo Go.',
    content: `Để có trải nghiệm tốt nhất với VnExpress Offline Reader:

## Khuyến nghị sử dụng

### Trên Mobile (Android/iOS)
✅ **Kết nối trực tiếp** với VnExpress RSS feeds
✅ **Không có lỗi CORS** như trên web
✅ **Hiệu năng tối ưu** với React Native
✅ **Push notifications** (trong tương lai)
✅ **Offline storage** hoạt động tốt nhất

### Cách test trên Mobile
1. Cài Expo Go từ App Store/Play Store
2. Quét QR code từ terminal
3. App sẽ tự động tải tin từ VnExpress

### Trên Web Browser  
⚠️ **CORS limitations** với RSS feeds
⚠️ **Proxy service** có thể chậm
⚠️ **Một số tính năng** bị giới hạn

## Kết luận
Mobile app cung cấp trải nghiệm hoàn chỉnh nhất với VnExpress Reader!`,
    category: 'giaoduc',
    author: 'VnExpress Reader Info',
    publishedAt: new Date(Date.now() - 7200000).toISOString(), // 2 hours ago  
    imageUrl: 'https://via.placeholder.com/400x200/007AFF/FFFFFF?text=Mobile+App',
    readTime: '2 phút đọc',
    url: ''
  }
];

export const fallbackCategories = [
  { id: 'all', name: 'Tất cả' },
  { id: 'trangchu', name: 'Trang chủ' },
  { id: 'thoisu', name: 'Thời sự' },
  { id: 'thegioi', name: 'Thế giới' },
  { id: 'kinhdoanh', name: 'Kinh doanh' },
  { id: 'giaitri', name: 'Giải trí' },
  { id: 'thethao', name: 'Thể thao' },
  { id: 'sohoa', name: 'Số hóa' },
  { id: 'giaoduc', name: 'Giáo dục' }
];