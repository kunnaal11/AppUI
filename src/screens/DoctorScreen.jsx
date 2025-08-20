import React from "react";
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  Image,
} from "react-native";


const DoctorScreen = ({ navigation, route }) => {
  const { doctor } = route.params;


  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.profileCard}>
          <View style={styles.profileHeader}>
            <Image source={{ uri: doctor.image }} style={styles.doctorImage} />
            <View style={styles.doctorInfo}>
              <Text style={styles.doctorName}>{doctor.name}</Text>
              <Text style={styles.specialty}>{doctor.specialty}</Text>
              <Text style={styles.experience}>
                {doctor.experience} years exp
              </Text>
              <View style={styles.ratingContainer}>
                <Text style={styles.rating}>⭐ {doctor.rating}</Text>
                <Text style={styles.reviews}>({doctor.reviews} reviews)</Text>
              </View>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>About</Text>
          <Text style={styles.aboutText}>{doctor.about}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Clinic Details</Text>
          <View style={styles.clinicCard}>
            <Text style={styles.clinicName}>{doctor.clinic}</Text>
            <Text style={styles.clinicAddress}>{doctor.address}</Text>
            <Text style={styles.fee}>Consultation Fee: ₹{doctor.fee}</Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Available Slots</Text>
          <View style={styles.slotsContainer}>
            {doctor.slots.map((slot, index) => (
              <TouchableOpacity key={index} style={styles.slotButton}>
                <Text style={styles.slotText}>{slot}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Reviews</Text>
          <View style={styles.reviewCard}>
            <Text style={styles.reviewerName}>John Doe</Text>
            <Text style={styles.reviewText}>
              "Excellent doctor, very patient and helpful."
            </Text>
            <Text style={styles.reviewRating}>⭐⭐⭐⭐⭐</Text>
          </View>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.bookButton}
          onPress={() => navigation.navigate("Booking", { doctor })}
        >
          <Text style={styles.bookButtonText}>Book Appointment</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  profileCard: {
    backgroundColor: "#fff",
    margin: 16,
    borderRadius: 12,
    padding: 16,
    elevation: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  profileHeader: {
    flexDirection: "row",
  },
  doctorImage: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginRight: 16,
  },
  doctorInfo: {
    flex: 1,
  },
  doctorName: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 4,
  },
  specialty: {
    fontSize: 16,
    color: "#28328C",
    marginBottom: 4,
  },
  experience: {
    fontSize: 14,
    color: "#666",
    marginBottom: 8,
  },
  ratingContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  rating: {
    fontSize: 14,
    fontWeight: "bold",
    marginRight: 8,
  },
  reviews: {
    fontSize: 12,
    color: "#666",
  },
  section: {
    backgroundColor: "#fff",
    margin: 16,
    marginTop: 0,
    borderRadius: 8,
    padding: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 12,
    color: "#333",
  },
  aboutText: {
    fontSize: 14,
    color: "#666",
    lineHeight: 20,
  },
  clinicCard: {
    borderLeftWidth: 3,
    borderLeftColor: "#28328C",
    paddingLeft: 12,
  },
  clinicName: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 4,
  },
  clinicAddress: {
    fontSize: 14,
    color: "#666",
    marginBottom: 8,
  },
  fee: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#28328C",
  },
  slotsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
  },
  slotButton: {
    borderWidth: 1,
    borderColor: "#28328C",
    borderRadius: 6,
    paddingHorizontal: 12,
    paddingVertical: 6,
    margin: 4,
  },
  slotText: {
    color: "#1e88e5",
    fontSize: 12,
  },
  reviewCard: {
    borderWidth: 1,
    borderColor: "#eee",
    borderRadius: 8,
    padding: 12,
  },
  reviewerName: {
    fontSize: 14,
    fontWeight: "bold",
    marginBottom: 4,
  },
  reviewText: {
    fontSize: 14,
    color: "#666",
    marginBottom: 8,
  },
  reviewRating: {
    fontSize: 12,
  },
  footer: {
    backgroundColor: "#fff",
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: "#eee",
  },
  bookButton: {
    backgroundColor: "#28328C",
    borderRadius: 8,
    paddingVertical: 16,
    alignItems: "center",
  },
  bookButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
});

export default DoctorScreen;
