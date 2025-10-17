import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  RefreshControl,
  TouchableOpacity,
  Alert,
  ActivityIndicator
} from 'react-native';
import { useNews } from '../context/NewsContext';
import NewsCard from '../components/NewsCard';
import CategoryFilter from '../components/CategoryFilter';
import ArticleModal from '../components/ArticleModal';

const NewsScreen = ({ isConnected }) => {
  const {
    loading,
    error,
    refreshing,
    selectedCategory,
    fetchNews,
    refreshNews,
    selectCategory,
    getFilteredNews
  } = useNews();

  const [selectedArticle, setSelectedArticle] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);

  useEffect(() => {
    if (isConnected) {
      fetchNews(selectedCategory);
    }
  }, [isConnected, selectedCategory]);

  const handleRefresh = async () => {
    if (!isConnected) {
      Alert.alert(
        'Không có kết nối internet',
        'Vui lòng kiểm tra kết nối internet và thử lại.',
        [{ text: 'OK' }]
      );
      return;
    }
    
    await refreshNews();
  };

  const handleCategorySelect = (category) => {
    selectCategory(category);
  };

  const handleArticlePress = (article) => {
    setSelectedArticle(article);
    setModalVisible(true);
  };

  const handleCloseModal = () => {
    setModalVisible(false);
    setSelectedArticle(null);
  };

  const filteredNews = getFilteredNews();

  const renderNewsItem = ({ item }) => (
    <NewsCard
      article={item}
      onPress={() => handleArticlePress(item)}
    />
  );

  const renderEmptyState = () => (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyTitle}>📰</Text>
      <Text style={styles.emptyText}>
        {error ? 'Không thể tải tin tức' : 'Chưa có tin tức'}
      </Text>
      <Text style={styles.emptySubtext}>
        {!isConnected 
          ? 'Kết nối internet để tải tin tức mới từ VnExpress'
          : 'Kéo xuống để làm mới hoặc thử lại sau'
        }
      </Text>
    </View>
  );

  if (loading && filteredNews.length === 0) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#007AFF" />
        <Text style={styles.loadingText}>Đang tải tin tức từ VnExpress...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>📰 VnExpress Reader</Text>
        <Text style={styles.headerSubtitle}>
          {isConnected ? 'Đang online - Tin tức từ VnExpress' : 'Chế độ offline - Hiển thị tin đã lưu'}
        </Text>
      </View>

      <CategoryFilter
        selectedCategory={selectedCategory}
        onCategorySelect={handleCategorySelect}
      />

      <FlatList
        data={filteredNews}
        renderItem={renderNewsItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={handleRefresh}
            colors={['#007AFF']}
            tintColor="#007AFF"
          />
        }
        ListEmptyComponent={renderEmptyState}
      />

      <ArticleModal
        visible={modalVisible}
        article={selectedArticle}
        onClose={handleCloseModal}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  header: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e1e5e9',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1a1a1a',
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#6c757d',
    marginTop: 4,
  },
  listContainer: {
    paddingVertical: 8,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f8f9fa',
  },
  loadingText: {
    marginTop: 12,
    fontSize: 16,
    color: '#6c757d',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
    paddingVertical: 60,
  },
  emptyTitle: {
    fontSize: 48,
    marginBottom: 16,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1a1a1a',
    textAlign: 'center',
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#6c757d',
    textAlign: 'center',
    lineHeight: 20,
  },
});

export default NewsScreen;