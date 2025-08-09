// src/components/AppointmentsSection.js
import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
} from 'react-native';
import {
  Calendar,
  UserCheck,
  RotateCcw,
  X,
  Eye,
  MapPin,
  Star
} from 'lucide-react-native';

const AppointmentCard = ({ appointment, onReschedule, onCancel, onViewReport, onBookAgain }) => {
  const isCompleted = appointment.status === 'completed';
  
  return (
    <View style={styles.appointmentCard}>
      <View style={styles.cardHeader}>
        <View style={styles.doctorSection}>
          <UserCheck size={24} color="#28328C" />
          <View style={styles.doctorInfo}>
            <Text style={styles.doctorName}>{appointment.doctorName}</Text>
            <Text style={styles.specialty}>{appointment.specialty}</Text>
          </View>
        </View>
        <View style={[
          styles.statusBadge, 
          isCompleted ? styles.completedBadge : styles.confirmedBadge
        ]}>
          <Text style={[
            styles.statusText, 
            isCompleted && styles.completedText
          ]}>
            {appointment.status}
          </Text>
        </View>
      </View>
      
      <View style={styles.appointmentDetails}>
        <View style={styles.detailRow}>
          <Calendar size={16} color="#666" />
          <Text style={styles.detailText}>{appointment.dateTime}</Text>
        </View>
        <View style={styles.detailRow}>
          {isCompleted ? (
            <>
              <Star size={16} color="#ffc107" />
              <Text style={styles.detailText}>{appointment.rating}</Text>
            </>
          ) : (
            <>
              <MapPin size={16} color="#666" />
              <Text style={styles.detailText}>{appointment.location}</Text>
            </>
          )}
        </View>
      </View>
      
      <View style={styles.appointmentActions}>
        {isCompleted ? (
          <>
            <TouchableOpacity style={styles.primaryButton} onPress={onViewReport}>
              <Eye size={16} color="#fff" />
              <Text style={styles.primaryButtonText}>View Report</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.secondaryButton} onPress={onBookAgain}>
              <Calendar size={16} color="#28328C" />
              <Text style={[styles.secondaryButtonText, {color: '#28328C'}]}>Book Again</Text>
            </TouchableOpacity>
          </>
        ) : (
          <>
            <TouchableOpacity style={styles.primaryButton} onPress={onReschedule}>
              <RotateCcw size={16} color="#fff" />
              <Text style={styles.primaryButtonText}>Reschedule</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.secondaryButton} onPress={onCancel}>
              <X size={16} color="#d32f2f" />
              <Text style={styles.secondaryButtonText}>Cancel</Text>
            </TouchableOpacity>
          </>
        )}
      </View>
    </View>
  );
};

const AppointmentsSection = () => {
  const appointments = [
    {
      id: 1,
      doctorName: 'Dr. Sarah Johnson',
      specialty: 'General Physician',
      dateTime: 'Dec 15, 2024 - 10:30 AM',
      location: 'City Hospital, Room 205',
      status: 'Confirmed'
    },
    {
      id: 2,
      doctorName: 'Dr. Michael Chen',
      specialty: 'Cardiologist',
      dateTime: 'Dec 10, 2024 - 02:00 PM',
      rating: 'Rated 5.0 stars',
      status: 'completed'
    }
  ];

  const handleReschedule = (appointmentId) => {
    console.log('Reschedule appointment:', appointmentId);
  };

  const handleCancel = (appointmentId) => {
    console.log('Cancel appointment:', appointmentId);
  };

  const handleViewReport = (appointmentId) => {
    console.log('View report:', appointmentId);
  };

  const handleBookAgain = (appointmentId) => {
    console.log('Book again:', appointmentId);
  };

  return (
    <View style={styles.content}>
      <Text style={styles.sectionTitle}>My Appointments</Text>
      
      {appointments.map((appointment) => (
        <AppointmentCard
          key={appointment.id}
          appointment={appointment}
          onReschedule={() => handleReschedule(appointment.id)}
          onCancel={() => handleCancel(appointment.id)}
          onViewReport={() => handleViewReport(appointment.id)}
          onBookAgain={() => handleBookAgain(appointment.id)}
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
  appointmentCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  doctorSection: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  doctorInfo: {
    marginLeft: 12,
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
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  confirmedBadge: {
    backgroundColor: '#e8f5e8',
  },
  completedBadge: {
    backgroundColor: '#f0f0f0',
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#4caf50',
  },
  completedText: {
    color: '#666',
  },
  appointmentDetails: {
    marginBottom: 16,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  detailText: {
    fontSize: 14,
    color: '#666',
    marginLeft: 8,
  },
  appointmentActions: {
    flexDirection: 'row',
    gap: 12,
  },
  primaryButton: {
    flex: 1,
    backgroundColor: '#28328C',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 6,
  },
  secondaryButton: {
    flex: 1,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#d32f2f',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 6,
  },
  primaryButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  secondaryButtonText: {
    color: '#d32f2f',
    fontSize: 14,
    fontWeight: '600',
  },
});

export default AppointmentsSection;