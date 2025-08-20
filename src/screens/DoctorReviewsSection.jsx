import React from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import { Rating } from "react-native-ratings"; // Star rating component


// Review data object with one review per doctor
const doctorReviews = [
  {
    id: 1,
    doctorName: "Dr. Aditi Mehra",
    specialty: "General Physician",
    review: {
      rating: 3.5,
      comment:
        "Dr. Mehra is extremely attentive and explains everything clearly. Her diagnosis was spot-on and treatment effective.",
    },
  },
  {
    id: 2,
    doctorName: "Dr. Rajeev Nair",
    specialty: "Cardiologist",
    review: {
      rating: 3.5,
      comment:
        "Very professional and calm. He took the time to understand my concerns and guided me through the treatment options.",
    },
  },
  {
    id: 3,
    doctorName: "Dr. Sneha Kulkarni",
    specialty: "Dermatologist",
    review: {
      rating: 3,
      comment:
        "Dr. Sneha is highly knowledgeable and her approach is very reassuring. My skin issues were resolved quickly.",
    },
  },
  {
    id: 4,
    doctorName: "Dr. Ganesh Iyer",
    specialty: "Dentist",
    review: {
      rating: 3.5,
      comment:
        "Dr. Ganesh and his clinic transformed my oral health. The procedure was pain-free and the results were excellent.",
    },
  },
  {
    id: 5,
    doctorName: "Dr. Priya Singh",
    specialty: "Gynecologist",
    review: {
      rating: 4.5,
      comment:
        "Dr. Priya is very compassionate and understanding. She made me feel comfortable during my visit and provided great care.",
    },
  },
  {
    id: 6,
    doctorName: "Dr. Vikram Rao",
    specialty: "Orthopedic",
    review: {
      rating: 4,
      comment:
        "Dr. Vikram is an expert in his field. He diagnosed my knee issue quickly and the treatment plan worked wonders.",
    },
  },
];

const DoctorReviewsSection = () => {

   
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Doctor Reviews</Text>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.horizontalReviews}
      >
        {/* Map through the doctorReviews object to display each review */}
        {doctorReviews.map((doctor) => (
          <View key={doctor.id} style={styles.reviewCard}>
            <Text style={styles.doctorName}>{doctor.doctorName}</Text>
            <Text style={styles.specialty}>{doctor.specialty}</Text>

            {/* Display Rating */}
            <Rating
              imageSize={20}
              readonly
              startingValue={doctor.review.rating}
              style={styles.rating}
            />
            <Text style={styles.reviewText}>{doctor.review.comment}</Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
    color: "#28328C",
  },
  horizontalReviews: {
    marginBottom: 20,
  },
  reviewCard: {
    backgroundColor: "#f8f8f8",
    padding: 16,
    marginRight: 12,
    borderRadius: 10,
    width: 280, // Adjust width to fit the card layout
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  doctorName: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 8,
  },
  specialty: {
    fontSize: 14,
    color: "#777",
    marginBottom: 12,
  },
  rating: {
    marginBottom: 8,
  },
  reviewText: {
    fontSize: 14,
    color: "#555",
    marginTop: 8,
    textAlign: "center",
  },
});

export default DoctorReviewsSection;
