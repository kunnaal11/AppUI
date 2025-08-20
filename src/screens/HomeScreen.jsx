import React from "react";
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import Header from "../components/Header";
import SearchBar from "../components/SearchBar";
import CategoryCard from "../components/CategoryCard";
import DoctorReviewsSection from "./DoctorReviewsSection"; // Import the review section
import Footer from "../components/Footer";


// Use require() for importing images in React Native
const doctor1Img = require("../assets/doctor1.jpg");
const doctor2Img = require("../assets/doctor2.jpg");
const doctor3Img = require("../assets/doctor3.jpg");
const dentalImg = require("../assets/dental.jpg");
const pre1Img = require("../assets/pre2.jpg");
const orthoImg = require("../assets/ortho.jpg");

const HomeScreen = ({ navigation }) => {
  const categories = [
    { id: 1, name: "General Physician", image: doctor1Img, color: "#e3f2fd" },
    { id: 2, name: "Cardiologist", image: doctor2Img, color: "#fce4ec" },
    { id: 3, name: "Dermatologist", image: doctor3Img, color: "#f3e5f5" },
    { id: 4, name: "Dentist", image: dentalImg, color: "#e8f5e8" },
    { id: 5, name: "Gynecologist", image: pre1Img, color: "#fff3e0" },
    { id: 6, name: "Orthopedic", image: orthoImg, color: "#e1f5fe" },
  ];

    

  return (
    <View style={styles.container}>
      <Header/>
      {/* Main content area */}
      <ScrollView showsVerticalScrollIndicator={false}>
        <SearchBar onPress={() => navigation.navigate("Search")} />

        {/* Banner Section */}
        <TouchableOpacity
          style={styles.bannerContainer}
          activeOpacity={0.8}
          onPress={() =>
            navigation.navigate("Search", { specialty: "General Physician" })
          }
        >
          <View style={styles.banner}>
            <Text style={styles.bannerTitle}>Find & Book</Text>
            <Text style={styles.bannerSubtitle}>Appointment with doctors</Text>

            {/* You can keep this button for visual purposes */}
            <View style={styles.bannerButton}>
              <Text style={styles.bannerButtonText}>Book Now</Text>
            </View>
          </View>
        </TouchableOpacity>
        {/* Specialties Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Specialties</Text>
          <View style={styles.categoriesGrid}>
            {categories.map((category) => (
              <CategoryCard
                key={category.id}
                category={category}
                onPress={() =>
                  navigation.navigate("Search", { specialty: category.name })
                }
              />
            ))}
          </View>
        </View>
        {/* Doctor Reviews Section */}
        <DoctorReviewsSection />
        {/* Add the doctor review section here */}
        {/* Health Tips Section */}
        {/* <View style={styles.section}>
          <Text style={styles.sectionTitle}>Health Tips</Text>
          <View style={styles.tipCard}>
            <Text style={styles.tipTitle}>Stay Hydrated</Text>
            <Text style={styles.tipText}>
              Drink at least 8 glasses of water daily
            </Text>
          </View>
        </View> */}
        <Footer/>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  bannerContainer: {
    padding: 16,
  },
  banner: {
    backgroundColor: "#28328C",
    borderRadius: 12,
    padding: 20,
    alignItems: "center",
  },
  bannerTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 8,
  },
  bannerSubtitle: {
    fontSize: 16,
    color: "#e3f2fd",
    marginBottom: 16,
  },
  bannerButton: {
    backgroundColor: "#fff",
    paddingHorizontal: 24,
    paddingVertical: 8,
    borderRadius: 20,
  },
  bannerButtonText: {
    color: "#28328C",
    fontWeight: "bold",
  },
  section: {
    padding: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 12,
    color: "#333",
  },
  categoriesGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  tipCard: {
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 8,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  tipTitle: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 4,
  },
  tipText: {
    fontSize: 14,
    color: "#666",
  },
});

export default HomeScreen;
