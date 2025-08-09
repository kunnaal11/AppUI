import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { Search, Filter } from 'lucide-react-native';


const SearchBar = ({ onPress }) => {
  return (
    <TouchableOpacity style={styles.container} onPress={onPress}>
      <View style={styles.searchBar}>
        <Search size={20} color="#888" style={styles.searchIcon} />
        <Text style={styles.placeholder}>Search doctors, hospitals...</Text>
       {/* <Filter size={20} color="#888" style={styles.filterIcon} /> */}
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 8,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f1f3f6', // Soft light background
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
   
  },
  searchIcon: {
    marginRight: 12,
  },
  placeholder: {
    flex: 1,
    fontSize: 16,
    color: '#4F5B67',
    fontWeight: '500',
  },
  filterIcon: {
    marginLeft: 12,
  },
});


export default SearchBar;
