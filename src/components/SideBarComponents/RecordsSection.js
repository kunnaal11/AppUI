// src/components/RecordsSection.js
import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
} from 'react-native';
import {
  FileText,
  Eye,
  Download,
} from 'lucide-react-native';

const RecordCard = ({ record, onView }) => (
  <View style={styles.recordCard}>
    <View style={styles.recordHeader}>
      <FileText size={24} color="#28328C" />
      <View style={styles.recordInfo}>
        <Text style={styles.recordTitle}>{record.title}</Text>
        <Text style={styles.recordDoctor}>{record.doctor}</Text>
      </View>
      <Text style={styles.recordDate}>{record.date}</Text>
    </View>
    <TouchableOpacity style={styles.viewButton} onPress={() => onView(record.id)}>
      {record.type === 'download' ? (
        <Download size={16} color="#fff" />
      ) : (
        <Eye size={16} color="#fff" />
      )}
      <Text style={styles.viewButtonText}>
        {record.type === 'download' ? 'Download' : `View ${record.buttonText || 'Report'}`}
      </Text>
    </TouchableOpacity>
  </View>
);

const RecordsSection = () => {
  const records = [
    {
      id: 1,
      title: 'Blood Test Report',
      doctor: 'Dr. Sarah Johnson',
      date: 'Dec 10, 2024',
      type: 'view',
      buttonText: 'Report'
    },
    {
      id: 2,
      title: 'ECG Report',
      doctor: 'Dr. Michael Chen',
      date: 'Nov 28, 2024',
      type: 'download'
    },
    {
      id: 3,
      title: 'Prescription',
      doctor: 'Dr. Emily Davis',
      date: 'Nov 25, 2024',
      type: 'view',
      buttonText: 'Prescription'
    }
  ];

  const handleView = (recordId) => {
    console.log('View record:', recordId);
  };

  return (
    <View style={styles.content}>
      <Text style={styles.sectionTitle}>Medical Records</Text>
      
      {records.map((record) => (
        <RecordCard
          key={record.id}
          record={record}
          onView={handleView}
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
  recordCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  recordHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  recordInfo: {
    flex: 1,
    marginLeft: 12,
  },
  recordTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  recordDoctor: {
    fontSize: 14,
    color: '#1e88e5',
    fontWeight: '500',
  },
  recordDate: {
    fontSize: 12,
    color: '#666',
  },
  viewButton: {
    backgroundColor: '#28328C',
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 6,
  },
  viewButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
});

export default RecordsSection;