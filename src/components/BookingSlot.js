import React from 'react';
import {StyleSheet, Text, TouchableOpacity} from 'react-native';

const BookingSlot = ({text, selected, onPress, style}) => {
  return (
    <TouchableOpacity
      style={[
        styles.container,
        selected && styles.selected,
        style,
      ]}
      onPress={onPress}>
      <Text style={[styles.text, selected && styles.selectedText]}>
        {text}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 10,
    marginRight: 12,
    backgroundColor: '#fff',
  },
  selected: {
    backgroundColor: '#28328C',
    borderColor: '#28328C',
  },
  text: {
    fontSize: 14,
    color: '#333',
    fontWeight: '500',
  },
  selectedText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});

export default BookingSlot;