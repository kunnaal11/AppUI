import React from 'react';
import { View, Text, TouchableOpacity, Linking, StyleSheet, Dimensions } from 'react-native';
import { ArrowRight } from 'lucide-react-native';  // npm install lucide-react-native

const ReadAboutHealth = () => {
  const openLink = () => {
    Linking.openURL('https://www.healthline.com/');
  };

  return (
    <View style={styles.screen}>
      <TouchableOpacity style={styles.button} onPress={openLink}>
        <Text style={styles.linkText}>Get to Know About Health</Text>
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

export default ReadAboutHealth;
