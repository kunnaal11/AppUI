import React from 'react';
import {StyleSheet, Text, View, TouchableOpacity, Image} from 'react-native';

const DoctorCard = ({doctor, onPress}) => {
  return (
    <TouchableOpacity style={styles.container} onPress={onPress}>
      <View style={styles.card}>
        <Image source={{uri: doctor.image}} style={styles.doctorImage} />
        
        <View style={styles.doctorInfo}>
          <Text style={styles.doctorName}>{doctor.name}</Text>
          <Text style={styles.specialty}>{doctor.specialty}</Text>
          <Text style={styles.experience}>{doctor.experience} years experience</Text>
          
          <View style={styles.ratingRow}>
            <Text style={styles.rating}>⭐ {doctor.rating}</Text>
            <Text style={styles.reviews}>({doctor.reviews} reviews)</Text>
          </View>
          
          <View style={styles.clinicRow}>
            <Text style={styles.clinicIcon}>🏥</Text>
            <Text style={styles.clinicName}>{doctor.clinic}</Text>
          </View>
          
          <View style={styles.feeRow}>
            <Text style={styles.fee}>₹{doctor.fee}</Text>
            <Text style={styles.feeLabel}>Consultation Fee</Text>
          </View>
        </View>
        
        <View style={styles.rightSection}>
          <View style={styles.availabilityBadge}>
            <Text style={styles.availabilityText}>Available</Text>
          </View>
          <TouchableOpacity style={styles.bookButton}>
            <Text style={styles.bookButtonText}>Book</Text>
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  doctorImage: {
    width: 70,
    height: 70,
    borderRadius: 35,
    marginRight: 16,
  },
  doctorInfo: {
    flex: 1,
  },
  doctorName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  specialty: {
    fontSize: 14,
    color: '#28328C',
    marginBottom: 4,
  },
  experience: {
    fontSize: 12,
    color: '#666',
    marginBottom: 6,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  rating: {
    fontSize: 12,
    fontWeight: 'bold',
    marginRight: 8,
  },
  reviews: {
    fontSize: 11,
    color: '#666',
  },
  clinicRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  clinicIcon: {
    fontSize: 12,
    marginRight: 6,
  },
  clinicName: {
    fontSize: 12,
    color: '#666',
    flex: 1,
  },
  feeRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  fee: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#28328C',
    marginRight: 6,
  },
  feeLabel: {
    fontSize: 11,
    color: '#999',
  },
  rightSection: {
    alignItems: 'flex-end',
    justifyContent: 'space-between',
  },
  availabilityBadge: {
    backgroundColor: '#e8f5e8',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  availabilityText: {
    fontSize: 10,
    color: '#4caf50',
    fontWeight: 'bold',
  },
  bookButton: {
    backgroundColor: '#28328C',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 6,
  },
  bookButtonText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
});

export default DoctorCard;