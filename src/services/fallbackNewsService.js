// Fallback News Service với dữ liệu mẫu tiếng Việt
// Sử dụng khi RSS feeds bị CORS hoặc lỗi mạng

const fallbackNewsData = [
  {
    id: 'vn_1',
    title: 'Thủ tướng chủ trì phiên họp Chính phủ thường kỳ tháng 10',
    summary: 'Phiên họp tập trung thảo luận về các biện pháp thúc đẩy tăng trưởng kinh tế và giải quyết những khó khăn trong sản xuất kinh doanh.',
    content: `Sáng 17/10, Thủ tướng Phạm Minh Chính chủ trì phiên họp Chính phủ thường kỳ tháng 10 tại Hà Nội.

## Nội dung chính

### Tình hình kinh tế
Chính phủ đánh giá tích cực về tình hình phát triển kinh tế-xã hội 9 tháng đầu năm, với nhiều chỉ số tăng trưởng đạt mức cao.

### Các giải pháp trọng tâm
- Đẩy mạnh giải ngân vốn đầu tư công
- Hỗ trợ doanh nghiệp vượt qua khó khăn
- Tăng cường quản lý thị trường

Thủ tướng nhấn mạnh cần tiếp tục thực hiện quyết liệt các giải pháp để đạt mục tiêu tăng trưởng 6,5-7% cả năm.`,
    category: 'thoisu',
    author: 'VnExpress',
    publishedAt: '2024-10-17T02:30:00Z',
    imageUrl: 'https://i.vnexpress.net/2024/10/17/thu-tuong-4351-1729128600.jpg',
    readTime: '3 phút đọc'
  },
  {
    id: 'vn_2',
    title: 'Giá vàng trong nước tăng mạnh, tiệm cận mốc 87 triệu đồng',
    summary: 'Giá vàng miếng SJC và DOJI cùng tăng thêm 500.000 đồng, lên mức 86,5-87 triệu đồng mỗi lượng.',
    content: `Tại thời điểm 10h30 ngày 17/10, giá vàng miếng SJC tại các công ty kinh doanh vàng lớn như Sacombank, Eximbank được niêm yết ở mức 85-87 triệu đồng một lượng.

## Diễn biến thị trường

### Nguyên nhân tăng giá
- Giá vàng thế giới tăng mạnh do căng thẳng địa chính trị
- Đồng USD suy yếu trước kỳ vọng Fed cắt giảm lãi suất
- Nhu cầu trú ẩn an toàn tăng cao

### Dự báo
Các chuyên gia cho rằng giá vàng có thể tiếp tục dao động ở mức cao trong thời gian tới do nhiều yếu tố bất định từ kinh tế thế giới.`,
    category: 'kinhdoanh',
    author: 'VnExpress',
    publishedAt: '2024-10-17T03:30:00Z',
    imageUrl: 'https://i.vnexpress.net/2024/10/17/vang-sjc-4352-1729129800.jpg',
    readTime: '4 phút đọc'
  },
  {
    id: 'vn_3',
    title: 'Đội tuyển Việt Nam chuẩn bị cho trận gặp Thái Lan',
    summary: 'HLV Kim Sang-sik cho các cầu thủ tập luyện cường độ cao, quyết tâm có kết quả tốt tại vòng loại World Cup 2026.',
    content: `Chiều 16/10, đội tuyển Việt Nam đã có buổi tập đầu tiên tại sân Mỹ Đình, chuẩn bị cho trận đấu quan trọng gặp Thái Lan trong khuôn khổ vòng loại World Cup 2026.

## Chuẩn bị cho trận đấu

### Đội hình dự kiến
HLV Kim Sang-sik sẽ tung ra đội hình mạnh nhất với sự góp mặt của các ngôi sao như Nguyễn Quang Hải, Phan Văn Đức.

### Tâm lý cầu thủ
Các cầu thủ thể hiện tinh thần tự tin và quyết tâm cao, mong muốn mang về chiến thắng trước khán giả nhà.

Trận đấu Việt Nam vs Thái Lan sẽ diễn ra vào 19h00 ngày 19/10 tại sân vận động Mỹ Đình.`,
    category: 'thethao',
    author: 'VnExpress',
    publishedAt: '2024-10-16T10:45:00Z',
    imageUrl: 'https://i.vnexpress.net/2024/10/16/doi-tuyen-viet-nam-4350-1729087200.jpg',
    readTime: '3 phút đọc'
  },
  {
    id: 'vn_4',
    title: 'AI và robotics - xu hướng công nghệ dẫn đầu năm 2024',
    summary: 'Trí tuệ nhân tạo và robot tiếp tục là lĩnh vực được đầu tư mạnh nhất, mở ra nhiều cơ hội việc làm mới.',
    content: `Theo báo cáo mới nhất từ Bộ Khoa học và Công nghệ, ngành AI và robotics đang trở thành động lực chính của cuộc cách mạng công nghiệp 4.0 tại Việt Nam.

## Phát triển AI tại Việt Nam

### Những thành tựu nổi bật
- Nhiều startup AI Việt Nam được đầu tư từ quỹ nước ngoài
- Ứng dụng AI trong y tế, giáo dục ngày càng phổ biến
- Chính phủ ban hành chính sách hỗ trợ phát triển AI

### Cơ hội việc làm
Ngành AI tạo ra hàng nghìn việc làm mới với mức lương hấp dẫn, đặc biệt cho các kỹ sư phần mềm và data scientist.

Việt Nam đang trên đường trở thành một trong những trung tâm AI hàng đầu Đông Nam Á.`,
    category: 'sohoa',
    author: 'VnExpress',
    publishedAt: '2024-10-16T14:15:00Z',
    imageUrl: 'https://i.vnexpress.net/2024/10/16/ai-robot-4348-1729087000.jpg',
    readTime: '5 phút đọc'
  },
  {
    id: 'vn_5',
    title: 'Mùa du lịch cuối năm: Đà Nẵng đón hàng triệu lượt khách',
    summary: 'Thành phố Đà Nẵng chuẩn bị cho mùa du lịch cao điểm cuối năm với nhiều sự kiện và lễ hội hấp dẫn.',
    content: `Sở Du lịch Đà Nẵng cho biết thành phố đang chuẩn bị chu đáo cho mùa du lịch cuối năm, dự kiến đón hàng triệu lượt khách trong và ngoài nước.

## Chuẩn bị cho mùa cao điểm

### Các sự kiện nổi bật
- Lễ hội pháo hoa quốc tế Đà Nẵng 2024
- Festival ẩm thực đường phố
- Chương trình nghệ thuật trên sông Hàn

### Dịch vụ du lịch
Các khách sạn, resort đã sẵn sàng phục vụ với công suất tối đa, nhiều tour mới được thiết kế để phục vụ du khách.

Đà Nẵng cam kết mang đến trải nghiệm du lịch an toàn, chất lượng cao cho mọi du khách.`,
    category: 'dulich',
    author: 'VnExpress',
    publishedAt: '2024-10-16T16:20:00Z',
    imageUrl: 'https://i.vnexpress.net/2024/10/16/da-nang-tourism-4349-1729086000.jpg',
    readTime: '4 phút đọc'
  },
  {
    id: 'vn_6',
    title: 'Vinfast ra mắt mẫu xe điện mới cho thị trường quốc tế',
    summary: 'Vinfast công bố kế hoạch xuất khẩu mẫu xe điện VF 9 sang thị trường Mỹ và châu Âu trong quý I/2025.',
    content: `Hôm nay, công ty Vinfast đã chính thức ra mắt mẫu xe điện VF 9 thế hệ mới, được thiết kế đặc biệt cho thị trường quốc tế.

## Thông số kỹ thuật

### Tính năng vượt trội
- Phạm vi hoạt động lên đến 500km với một lần sạc
- Hệ thống tự lái thông minh cấp độ 3
- Nội thất sang trọng với công nghệ hiện đại

### Kế hoạch xuất khẩu
Vinfast dự định xuất khẩu 10.000 chiếc VF 9 sang thị trường Mỹ và 5.000 chiếc sang châu Âu trong năm 2025.

Đây là bước tiến quan trọng khẳng định vị thế của thương hiệu ô tô Việt Nam trên thị trường thế giới.`,
    category: 'xe',
    author: 'VnExpress',
    publishedAt: '2024-10-16T11:30:00Z',
    imageUrl: 'https://i.vnexpress.net/2024/10/16/vinfast-vf9-4347-1729083000.jpg',
    readTime: '4 phút đọc'
  }
];

const categories = [
  { id: 'all', name: 'Tất cả' },
  { id: 'trangchu', name: 'Trang chủ' },
  { id: 'thoisu', name: 'Thời sự' },
  { id: 'thegioi', name: 'Thế giới' },
  { id: 'kinhdoanh', name: 'Kinh doanh' },
  { id: 'giaitri', name: 'Giải trí' },
  { id: 'thethao', name: 'Thể thao' },
  { id: 'phapluat', name: 'Pháp luật' },
  { id: 'giaoduc', name: 'Giáo dục' },
  { id: 'suckhoe', name: 'Sức khỏe' },
  { id: 'doisong', name: 'Đời sống' },
  { id: 'dulich', name: 'Du lịch' },
  { id: 'sohoa', name: 'Số hóa' },
  { id: 'xe', name: 'Xe' }
];

export const fallbackNewsService = {
  async getNews(category = 'all') {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 800));
    
    if (category === 'all' || category === 'trangchu') {
      return fallbackNewsData;
    }
    
    // Filter by category
    const filtered = fallbackNewsData.filter(article => article.category === category);
    
    // If no articles in that category, return all with updated category
    if (filtered.length === 0) {
      return fallbackNewsData.map(article => ({
        ...article,
        category: category
      }));
    }
    
    return filtered;
  },

  getCategories() {
    return categories;
  },

  calculateReadTime(text) {
    const wordsPerMinute = 200;
    const wordCount = text.split(' ').length;
    const readTime = Math.ceil(wordCount / wordsPerMinute);
    return readTime <= 1 ? '1 phút đọc' : `${readTime} phút đọc`;
  }
};