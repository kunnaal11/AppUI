// src/components/EmptyStateSection.js
import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
} from 'react-native';
import {
  Video,
  ShoppingBag,
} from 'lucide-react-native';

const EmptyStateSection = ({ type, onAction }) => {
  const getContent = () => {
    switch (type) {
      case 'consultations':
        return {
          icon: Video,
          title: 'No consultations yet',
          subtitle: 'Start your first video consultation with a doctor',
          actionText: 'Start Consultation',
          sectionTitle: 'Video Consultations'
        };
      case 'orders':
        return {
          icon: ShoppingBag,
          title: 'No orders yet',
          subtitle: 'Order medicines and get them delivered to your doorstep',
          actionText: 'Order Medicines',
          sectionTitle: 'Medicine Orders'
        };
      default:
        return {
          icon: Video,
          title: 'No content yet',
          subtitle: 'Start exploring our services',
          actionText: 'Get Started',
          sectionTitle: 'Content'
        };
    }
  };

  const content = getContent();
  const IconComponent = content.icon;

  return (
    <View style={styles.content}>
      <Text style={styles.sectionTitle}>{content.sectionTitle}</Text>
      <View style={styles.emptyState}>
        <IconComponent size={64} color="#ccc" />
        <Text style={styles.emptyTitle}>{content.title}</Text>
        <Text style={styles.emptySubtitle}>{content.subtitle}</Text>
        <TouchableOpacity style={styles.emptyActionButton} onPress={onAction}>
          <IconComponent size={16} color="#28328C" />
          <Text style={styles.emptyActionText}>{content.actionText}</Text>
        </TouchableOpacity>
      </View>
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
  emptyState: {
    alignItems: 'center',
    paddingVertical: 60,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 16,
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    marginBottom: 24,
    paddingHorizontal: 20,
  },
  emptyActionButton: {
    backgroundColor: '#fff',
    borderWidth: 2,
    borderColor: '#28328C',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  emptyActionText: {
    color: '#28328C',
    fontSize: 14,
    fontWeight: '600',
  },
});

export default EmptyStateSection;