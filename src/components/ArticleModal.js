import React from 'react';
import {
  Modal,
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  SafeAreaView,
  StatusBar
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const ArticleModal = ({ visible, article, onClose }) => {
  if (!article) return null;

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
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

  const formatContent = (content) => {
    // Simple markdown-like formatting for better display
    return content
      .split('\n\n')
      .map((paragraph, index) => {
        if (paragraph.startsWith('## ')) {
          return (
            <Text key={index} style={styles.subheading}>
              {paragraph.replace('## ', '')}
            </Text>
          );
        }
        if (paragraph.startsWith('### ')) {
          return (
            <Text key={index} style={styles.subSubheading}>
              {paragraph.replace('### ', '')}
            </Text>
          );
        }
        if (paragraph.startsWith('- ')) {
          return (
            <Text key={index} style={styles.bulletPoint}>
              • {paragraph.replace('- ', '')}
            </Text>
          );
        }
        return (
          <Text key={index} style={styles.paragraph}>
            {paragraph}
          </Text>
        );
      });
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={onClose}
    >
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="light-content" backgroundColor="#1a1a1a" />
        
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={onClose} style={styles.closeButton}>
            <Ionicons name="close" size={24} color="#fff" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Bài viết</Text>
          <View style={styles.placeholder} />
        </View>

        <ScrollView style={styles.scrollContainer} showsVerticalScrollIndicator={false}>
          {/* Hero Image */}
          <View style={styles.imageContainer}>
            <Image
              source={{ uri: article.imageUrl }}
              style={styles.heroImage}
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

          {/* Content */}
          <View style={styles.contentContainer}>
            <Text style={styles.title}>{article.title}</Text>
            
            <View style={styles.metaInfo}>
              <Text style={styles.author}>Nguồn: {article.author}</Text>
              <Text style={styles.date}>{formatDate(article.publishedAt)}</Text>
              <Text style={styles.readTime}>{article.readTime}</Text>
            </View>

            <Text style={styles.summary}>{article.summary}</Text>

            <View style={styles.contentBody}>
              {formatContent(article.content)}
            </View>
          </View>
        </ScrollView>
      </SafeAreaView>
    </Modal>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#1a1a1a',
  },
  closeButton: {
    padding: 4,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#fff',
  },
  placeholder: {
    width: 32,
  },
  scrollContainer: {
    flex: 1,
  },
  imageContainer: {
    position: 'relative',
    height: 250,
  },
  heroImage: {
    width: '100%',
    height: '100%',
    backgroundColor: '#f0f0f0',
  },
  categoryBadge: {
    position: 'absolute',
    top: 16,
    left: 16,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  categoryText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  contentContainer: {
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#1a1a1a',
    lineHeight: 36,
    marginBottom: 16,
  },
  metaInfo: {
    borderBottomWidth: 1,
    borderBottomColor: '#e1e5e9',
    paddingBottom: 16,
    marginBottom: 20,
  },
  author: {
    fontSize: 16,
    color: '#007AFF',
    fontWeight: '600',
    marginBottom: 4,
  },
  date: {
    fontSize: 14,
    color: '#6c757d',
    marginBottom: 4,
  },
  readTime: {
    fontSize: 14,
    color: '#8E8E93',
    fontWeight: '500',
  },
  summary: {
    fontSize: 18,
    color: '#495057',
    lineHeight: 26,
    marginBottom: 24,
    fontStyle: 'italic',
  },
  contentBody: {
    marginBottom: 40,
  },
  paragraph: {
    fontSize: 16,
    color: '#1a1a1a',
    lineHeight: 24,
    marginBottom: 16,
  },
  subheading: {
    fontSize: 22,
    fontWeight: '700',
    color: '#1a1a1a',
    marginTop: 24,
    marginBottom: 12,
  },
  subSubheading: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1a1a1a',
    marginTop: 20,
    marginBottom: 8,
  },
  bulletPoint: {
    fontSize: 16,
    color: '#1a1a1a',
    lineHeight: 24,
    marginBottom: 8,
    paddingLeft: 16,
  },
});

export default ArticleModal;