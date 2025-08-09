import React, { useState } from "react";
import {
  View,
  Text,
  Switch,
  TouchableOpacity,
  Linking,
  Vibration,
  StyleSheet,
} from "react-native";

const Settings = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [vibration, setVibration] = useState(true);
  const [notifications, setNotifications] = useState(true);

  const toggleDarkMode = () => setDarkMode(!darkMode);

  const toggleVibration = (value) => {
    setVibration(value);
    if (value) {
      Vibration.vibrate(150); // vibrate for 150ms when turned on
    }
  };

  const toggleNotifications = () => setNotifications(!notifications);

  const openPrivacyPolicy = () => {
    Linking.openURL("https://www.practo.com/company/privacy");
  };

  const handleLogout = () => {
    console.log("Logout Clicked");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Settings</Text>

      <View style={styles.settingItem}>
        <Text style={styles.label}>Dark Theme</Text>
        <Switch value={darkMode} onValueChange={toggleDarkMode} />
      </View>

      <View style={styles.settingItem}>
        <Text style={styles.label}>Vibration</Text>
        <Switch value={vibration} onValueChange={toggleVibration} />
      </View>

      <View style={styles.settingItem}>
        <Text style={styles.label}>Notifications</Text>
        <Switch value={notifications} onValueChange={toggleNotifications} />
      </View>

      <TouchableOpacity onPress={openPrivacyPolicy} style={styles.linkButton}>
        <Text style={styles.linkText}>Privacy Policy</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={handleLogout} style={styles.logoutButton}>
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { padding: 16 },
  header: { fontSize: 18, fontWeight: "bold", marginBottom: 20 },
  settingItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginVertical: 10,
  },
  label: { fontSize: 16 },
  linkButton: { marginTop: 20 },
  linkText: { fontSize: 16 },
  logoutButton: {
    marginTop: 20,
    backgroundColor: "#d32f2f",
    padding: 10,
    borderRadius: 8,
  },
  logoutText: { color: "#fff", textAlign: "center" },
});

export default Settings;
