import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image
} from 'react-native';

const NewsCard = ({ article, onPress }) => {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const getCategoryColor = (category) => {
    const colors = {
      trangchu: '#0066CC',        // Trang chủ - VnExpress Blue
      thoisu: '#FF2D55',          // Thời sự - Red
      thegioi: '#AF52DE',         // Thế giới - Purple
      kinhdoanh: '#5856D6',       // Kinh doanh - Indigo
      giaitri: '#FF9500',         // Giải trí - Orange
      thethao: '#34C759',         // Thể thao - Green
      phapluat: '#FF3B30',        // Pháp luật - Red
      giaoduc: '#007AFF',         // Giáo dục - Blue
      suckhoe: '#FF2D92',         // Sức khỏe - Pink
      doisong: '#30B0C7',         // Đời sống - Cyan
      dulich: '#32ADE6',          // Du lịch - Light Blue
      sohoa: '#5AC8FA',           // Số hóa - Sky Blue
      xe: '#8E8E93',              // Xe - Gray
      all: '#0066CC',             // Tất cả - VnExpress Blue
      default: '#8E8E93'
    };
    return colors[category] || colors.default;
  };

  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.7}>
      <View style={styles.imageContainer}>
        <Image
          source={{ uri: article.imageUrl }}
          style={styles.image}
        />
        <View 
          style={[
            styles.categoryBadge, 
            { backgroundColor: getCategoryColor(article.category) }
          ]}
        >
          <Text style={styles.categoryText}>
            {article.category.toUpperCase()}
          </Text>
        </View>
      </View>
      
      <View style={styles.content}>
        <Text style={styles.title} numberOfLines={2}>
          {article.title}
        </Text>
        
        <Text style={styles.summary} numberOfLines={2}>
          {article.summary}
        </Text>
        
        <View style={styles.footer}>
          <View style={styles.authorInfo}>
            <Text style={styles.author}>{article.author}</Text>
            <Text style={styles.separator}>•</Text>
            <Text style={styles.date}>{formatDate(article.publishedAt)}</Text>
          </View>
          
          <Text style={styles.readTime}>{article.readTime}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    marginHorizontal: 16,
    marginVertical: 8,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 3,
    overflow: 'hidden',
  },
  imageContainer: {
    position: 'relative',
    height: 200,
  },
  image: {
    width: '100%',
    height: '100%',
    backgroundColor: '#f0f0f0',
  },
  categoryBadge: {
    position: 'absolute',
    top: 12,
    left: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  categoryText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  content: {
    padding: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1a1a1a',
    lineHeight: 24,
    marginBottom: 8,
  },
  summary: {
    fontSize: 14,
    color: '#6c757d',
    lineHeight: 20,
    marginBottom: 12,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  authorInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  author: {
    fontSize: 12,
    color: '#8E8E93',
    fontWeight: '500',
  },
  separator: {
    fontSize: 12,
    color: '#8E8E93',
    marginHorizontal: 6,
  },
  date: {
    fontSize: 12,
    color: '#8E8E93',
  },
  readTime: {
    fontSize: 12,
    color: '#8E8E93',
    fontWeight: '500',
  },
});

export default NewsCard;