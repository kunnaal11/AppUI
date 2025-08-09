import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';

const CategoryCard = ({ category, onPress }) => {
  return (
    <TouchableOpacity 
      style={[styles.card, { backgroundColor: category.color }]}  // Apply dynamic background color
      onPress={onPress}
    >
      <Image 
        source={category.image} 
        style={styles.image}
        resizeMode="contain"  // Ensures the image is fully visible and centered
      />
      <View style={styles.textContainer}>
        <Text style={styles.name}>{category.name}</Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    width: '48%',
    height: 180,  // Adjust height for better visuals, leaving space for text
    marginBottom: 12,
    borderRadius: 12,
    overflow: 'hidden',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    position: 'relative',
  },
  image: {
    width: '100%',
    height: '70%',  // Image will take 70% of the card height
  },
  textContainer: {
    width: '100%',
    height: '30%',  // Text container takes 30% of the card height
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.8)',  // Semi-transparent background for text visibility
    borderBottomLeftRadius: 12,
    borderBottomRightRadius: 12,
    paddingVertical: 8,
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
    textAlign: 'center',
  },
});

export default CategoryCard;
