import React from 'react';
import { View, Text, TouchableOpacity, Linking, StyleSheet } from 'react-native';

const HelpCenter = () => {
  const openLink = () => {
    Linking.openURL('https://www.practo.com/help');
  };

  return (
    <TouchableOpacity style={styles.container} onPress={openLink}>
      <Text style={styles.linkText}>Help Center</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: { padding: 16 },
  linkText: { color: '#1e88e5', fontSize: 16, fontWeight: 'bold' },
});

export default HelpCenter;
