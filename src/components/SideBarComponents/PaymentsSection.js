// src/components/PaymentsSection.js
import React from 'react';
import {
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {
  CreditCard,
  Wallet,
  ShoppingBag,
} from 'lucide-react-native';

const PaymentCard = ({ payment }) => {
  const getIcon = () => {
    switch (payment.type) {
      case 'consultation':
        return CreditCard;
      case 'wallet':
        return Wallet;
      case 'order':
        return ShoppingBag;
      default:
        return CreditCard;
    }
  };

  const IconComponent = getIcon();

  return (
    <View style={styles.paymentCard}>
      <View style={styles.paymentHeader}>
        <IconComponent size={24} color="#28328C" />
        <View style={styles.paymentInfo}>
          <Text style={styles.paymentTitle}>{payment.title}</Text>
          <Text style={styles.paymentDoctor}>{payment.subtitle}</Text>
        </View>
        <Text style={styles.paymentAmount}>₹{payment.amount}</Text>
      </View>
      <View style={styles.paymentDetails}>
        <Text style={styles.paymentDate}>{payment.dateTime}</Text>
        <View style={[styles.statusBadge, styles.paidBadge]}>
          <Text style={styles.statusText}>{payment.status}</Text>
        </View>
      </View>
    </View>
  );
};

const PaymentsSection = () => {
  const payments = [
    {
      id: 1,
      type: 'consultation',
      title: 'Consultation Fee',
      subtitle: 'Dr. Sarah Johnson',
      amount: '500',
      dateTime: 'Dec 10, 2024 - 10:30 AM',
      status: 'Paid'
    },
    {
      id: 2,
      type: 'wallet',
      title: 'HealthCash Recharge',
      subtitle: 'Wallet Top-up',
      amount: '1000',
      dateTime: 'Dec 08, 2024 - 03:45 PM',
      status: 'Completed'
    },
    {
      id: 3,
      type: 'order',
      title: 'Medicine Order',
      subtitle: 'Order #12345',
      amount: '285',
      dateTime: 'Nov 25, 2024 - 11:20 AM',
      status: 'Paid'
    }
  ];

  return (
    <View style={styles.content}>
      <Text style={styles.sectionTitle}>Payments & Transactions</Text>
      
      {payments.map((payment) => (
        <PaymentCard
          key={payment.id}
          payment={payment}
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
  paymentCard: {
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
  paymentHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  paymentInfo: {
    flex: 1,
    marginLeft: 12,
  },
  paymentTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  paymentDoctor: {
    fontSize: 14,
    color: '#666',
  },
  paymentAmount: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#28328C',
  },
  paymentDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  paymentDate: {
    fontSize: 12,
    color: '#666',
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  paidBadge: {
    backgroundColor: '#e8f5e8',
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#4caf50',
  },
});

export default PaymentsSection;