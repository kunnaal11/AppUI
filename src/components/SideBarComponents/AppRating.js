import React from 'react';
import { View, Text, TouchableOpacity, Linking, StyleSheet, Dimensions } from 'react-native';
import { ArrowRight } from 'lucide-react-native';  // npm install lucide-react-native

const AppRating = () => {
  const openAppStore = () => {
    Linking.openURL('https://play.google.com/store/apps/details?id=com.practo'); // Change link to your app
  };
  return (
    <View style={styles.screen}>
      <TouchableOpacity style={styles.button} onPress={openAppStore}>
        <Text style={styles.linkText}>Like Us? Give 5 Stars!</Text>
        <ArrowRight size={24} color="#28328C" />
      </TouchableOpacity>
    </View>
  );
};

const { height } = Dimensions.get('window');

const styles = StyleSheet.create({
  screen: {
    height: height/2,  // Full height of screen
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    backgroundColor: '#ffffff',
    borderRadius: 10,
  },
  linkText: {
    color: '#28328C',
    fontSize: 18,
    fontWeight: 'bold',
    marginRight: 8,
  },
});

export default AppRating;
