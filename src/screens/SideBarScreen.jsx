import React, { useState, useEffect } from "react";
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { ArrowLeft } from "lucide-react-native";


import AppointmentsSection from "../components/SideBarComponents/AppointmentsSection";
import DoctorsSection from "../components/SideBarComponents/DoctorsSection";
import RecordsSection from "../components/SideBarComponents/RecordsSection";
import EmptyStateSection from "../components/SideBarComponents/EmptyStateSection";
import PaymentsSection from "../components/SideBarComponents/PaymentsSection";
import ProfileTabBar from "../components/SideBarComponents/ProfileTabBar"; // <-- Import it here

import ReminderSection from "../components/SideBarComponents/ReminderSection";
import HelpCenter from "../components/SideBarComponents/HelpCenter";
import ReadAboutHealth from "../components/SideBarComponents/ReadAboutHealth";
import Settings from "../components/SideBarComponents/Settings";
import AppRating from "../components/SideBarComponents/AppRating";

const ProfileScreen = ({ route, navigation }) => {
  const [activeSection, setActiveSection] = useState("null"); // default to profile



  useEffect(() => {
    if (route.params?.section) {
      setActiveSection(route.params.section);
    }
  }, [route.params]);

  const renderContent = () => {
    switch (activeSection) {
      case "appointments":
        return <AppointmentsSection />
      case "doctors":
        return <DoctorsSection />
      case "records":
        return <RecordsSection />
      case "consultations":
        return (
          <EmptyStateSection
            type="consultations"
            onAction={() => console.log("Start consultation")}
          />
        )
      case "orders":
        return (
          <EmptyStateSection
            type="orders"
            onAction={() => console.log("Order medicines")}
          />
        )
      case "payments":
        return <PaymentsSection />
      case "reminders":
        return <ReminderSection />
      case "helpCenter":
        return <HelpCenter />
      case "readAboutHealth":
        return <ReadAboutHealth />
      case "likeUs":
        return <AppRating />
      case "settings":
        return <Settings />
      case "profile":
        return <ProfileTabBar />
      default:
        return (
          <View style={styles.overviewContainer}>
            <Text style={styles.overviewTitle}>
              Select a section from Sidebar
            </Text>
          </View>
        )
    }
  };

  const getHeaderTitle = () => {
    const titleMap = {
      appointments: "Appointments",
      doctors: "My Doctors",
      records: "Medical Records",
      consultations: "Consultations",
      orders: "Orders",
      payments: "Payments",
      reminders: "Reminders",
      helpCenter: "Help Center",
      readAboutHealth: "Health Articles",
      likeUs: "Support Us",
      settings: "Settings",
      profile: "Profile",
    };
    return titleMap[activeSection] || "Profile";
  };

  const handleBackPress = () => {
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={handleBackPress}
          activeOpacity={0.7}
        >
          <ArrowLeft size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{getHeaderTitle()}</Text>
      </View>

      <ScrollView
        style={styles.scrollContainer}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {renderContent()}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f9fa",
  },
  header: {
    backgroundColor: "#28328C",
    paddingTop: 40,
    paddingBottom: 16,
    paddingHorizontal: 16,
    flexDirection: "row",
    alignItems: "center",
  },
  backButton: {
    marginRight: 16,
    padding: 4,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#fff",
  },
  scrollContainer: {
    flex: 1,
  },
  overviewContainer: {
    padding: 16,
    alignItems: "center",
    justifyContent: "center",
    flex: 1,
  },
  overviewTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#333",
    marginTop: 20,
  },
});

export default ProfileScreen;
