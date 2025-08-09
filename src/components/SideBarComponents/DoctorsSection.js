// src/components/DoctorsSection.js
import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Image,
} from 'react-native';
import {
  Phone,
  Clock,
  Star
} from 'lucide-react-native';

const DoctorProfileCard = ({ doctor, onCall }) => (
  <View style={styles.doctorCard}>
    <Image 
      source={{uri: doctor.image}}
      style={styles.doctorImage}
    />
    <View style={styles.doctorDetails}>
      <Text style={styles.doctorName}>{doctor.name}</Text>
      <Text style={styles.specialty}>{doctor.specialty}</Text>
      <View style={styles.doctorMeta}>
        <View style={styles.metaRow}>
          <Clock size={14} color="#666" />
          <Text style={styles.metaText}>Last visit: {doctor.lastVisit}</Text>
        </View>
        <View style={styles.metaRow}>
          <Star size={14} color="#ffc107" />
          <Text style={styles.metaText}>{doctor.rating} rating</Text>
        </View>
      </View>
    </View>
    <TouchableOpacity style={styles.contactButton} onPress={() => onCall(doctor.id)}>
      <Phone size={16} color="#fff" />
    </TouchableOpacity>
  </View>
);

const DoctorsSection = () => {
  const doctors = [
    {
      id: 1,
      name: 'Dr. Sarah Johnson',
      specialty: 'General Physician',
      image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=300&h=300&fit=crop&crop=face',
      lastVisit: 'Dec 10, 2024',
      rating: '4.9'
    },
    {
      id: 2,
      name: 'Dr. Michael Chen',
      specialty: 'Cardiologist',
      image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=300&h=300&fit=crop&crop=face',
      lastVisit: 'Nov 28, 2024',
      rating: '4.8'
    }
  ];

  const handleCall = (doctorId) => {
    console.log('Calling doctor:', doctorId);
  };

  return (
    <View style={styles.content}>
      <Text style={styles.sectionTitle}>My Doctors</Text>
      
      {doctors.map((doctor) => (
        <DoctorProfileCard
          key={doctor.id}
          doctor={doctor}
          onCall={handleCall}
        />
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  content: {
    padding: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#333',
  },
  doctorCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  doctorImage: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginRight: 16,
  },
  doctorDetails: {
    flex: 1,
  },
  doctorName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  specialty: {
    fontSize: 14,
    color: '#1e88e5',
    fontWeight: '500',
  },
  doctorMeta: {
    marginTop: 8,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  metaText: {
    fontSize: 12,
    color: '#666',
    marginLeft: 6,
  },
  contactButton: {
    backgroundColor: '#28328C',
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default DoctorsSection;