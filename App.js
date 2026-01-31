import React, { useState } from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  ScrollView, 
  FlatList, 
  Image, 
  TouchableOpacity, 
  SafeAreaView 
} from 'react-native';

// 1. Kateqoriyalar Datası
const categories = [
  { id: 1, title: 'All' },
  { id: 2, title: 'Tech' },
  { id: 3, title: 'Sports' },
  { id: 4, title: 'Food' },
  { id: 5, title: 'Movies' },
  { id: 6, title: 'Fashion' },
  { id: 7, title: 'Books' },
];

// 2. Məhsullar Datası
const products = [
  {
    id: 1,
    title: 'Macbook Pro',
    category: 'Tech',
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=500&q=80',
    price: 1999
  },
  {
    id: 2,
    title: 'Iphone 14 Pro',
    category: 'Tech',
    image: 'https://m.media-amazon.com/images/I/61HHS0HrjpL._UF1000,1000_QL80_.jpg',
    price: 999
  },
  {
    id: 3,
    title: 'Football',
    category: 'Sports',
    image: 'https://contents.mediadecathlon.com/p2154018/k$62eddd5da1ca0c3add68b47c60eee952/football-size-5-first-kick-for-kids-ages-to-12-years-yellow.jpg',
    price: 49
  },
  {
    id: 4,
    title: 'Pizza',
    category: 'Food',
    image: 'https://www.tasteofhome.com/wp-content/uploads/2018/01/Homemade-Pizza_EXPS_FT23_376_EC_120123_3.jpg',
    price: 19
  },
];

export default function App() {
  // Aktiv kateqoriyanı saxlamaq üçün State
  const [selectedCategory, setSelectedCategory] = useState('All');

  // Filtrasiya məntiqi
  const filteredProducts = selectedCategory === 'All' 
    ? products 
    : products.filter(p => p.category === selectedCategory);

  // Məhsul Kartı Komponenti (FlatList üçün)
  const renderProduct = ({ item }) => (
    <View style={styles.productCard}>
      <Image source={{ uri: item.image }} style={styles.productImage} />
      <View style={styles.productInfo}>
        <Text style={styles.productTitle}>{item.title}</Text>
        <Text style={styles.productCategory}>{item.category}</Text>
        <Text style={styles.productPrice}>${item.price}</Text>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.mainTitle}>Brend Mağaza</Text>

      {/* 3. Categories - ScrollView (Horizontal) */}
      <View style={styles.categoryContainer}>
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoryScroll}
        >
          {categories.map((cat) => (
            <TouchableOpacity 
              key={cat.id} 
              onPress={() => setSelectedCategory(cat.title)}
              style={[
                styles.categoryBadge,
                selectedCategory === cat.title && styles.activeBadge
              ]}
            >
              <Text style={[
                styles.categoryText,
                selectedCategory === cat.title && styles.activeText
              ]}>
                {cat.title}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <Text style={styles.subTitle}>{selectedCategory} Məhsulları</Text>

      {/* 4. Products - FlatList (Vertical) */}
      <FlatList
        data={filteredProducts}
        renderItem={renderProduct}
        keyExtractor={item => item.id.toString()}
        contentContainerStyle={styles.productList}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>Bu kateqoriyada məhsul yoxdur.</Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingTop: 50,
  },
  mainTitle: {
    fontSize: 26,
    fontWeight: 'bold',
    paddingHorizontal: 20,
    marginBottom: 10,
  },
  subTitle: {
    fontSize: 18,
    fontWeight: '600',
    paddingHorizontal: 20,
    marginBottom: 15,
    color: '#555',
  },
  categoryContainer: {
    height: 60,
    marginBottom: 10,
  },
  categoryScroll: {
    paddingHorizontal: 15,
    alignItems: 'center',
  },
  categoryBadge: {
    backgroundColor: '#f0f0f0',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 25,
    marginHorizontal: 5,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  activeBadge: {
    backgroundColor: '#3498db',
    borderColor: '#3498db',
  },
  categoryText: {
    color: '#333',
    fontWeight: '500',
  },
  activeText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  productList: {
    paddingHorizontal: 20,
    paddingBottom: 30,
  },
  productCard: {
    flexDirection: 'row',
    backgroundColor: '#f9f9f9',
    borderRadius: 15,
    marginBottom: 15,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#eee',
  },
  productImage: {
    width: 110,
    height: 110,
  },
  productInfo: {
    flex: 1,
    padding: 12,
    justifyContent: 'center',
  },
  productTitle: {
    fontSize: 17,
    fontWeight: 'bold',
  },
  productCategory: {
    fontSize: 13,
    color: '#888',
    marginVertical: 4,
  },
  productPrice: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#27ae60',
  },
  emptyContainer: {
    alignItems: 'center',
    marginTop: 50,
  },
  emptyText: {
    color: '#999',
    fontSize: 16,
  },
}); 