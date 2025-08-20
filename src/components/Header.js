import React from "react";
import { StyleSheet, Text, View, TouchableOpacity } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { User } from "lucide-react-native"; // Lucide User Icon


const Header = () => {
  const navigation = useNavigation();

  // Opens the Drawer Navigator
  const openDrawer = () => {
    navigation.openDrawer();
  };     
 
  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <View>
          <Text style={styles.greeting}>Home</Text>
          {/* Optional subtitle (e.g., "Find your doctor") */}
          {/* <Text style={styles.subtitle}>Find your doctor</Text> */}
        </View>

        <View style={styles.rightSection}>
          <TouchableOpacity style={styles.profileButton}  onPress={openDrawer}>
           <Text><User size={38} color="#28328C" /> {/* Lucide User Icon */}  </Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#28328C",
    paddingTop: 10,
    paddingBottom: 20,
  },
  content: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
  },
  greeting: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: "#e3f2fd",
  },
  rightSection: {
    flexDirection: "row",
    alignItems: "center",
  },
  // Optional Icon Button (if you want multiple icons like bell, menu etc.)
  iconButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  // Profile Icon Button (User avatar)
  profileButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
  },
  // No longer used as text was replaced by Lucide Icon
  profileText: {
    fontSize: 18,
  },
});

export default Header;
