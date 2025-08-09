// Mock data for doctors
const mockDoctors = [
  {
    id: 1,
    name: 'Dr. Sarah Johnson',
    specialty: 'General Physician',
    experience: 8,
    rating: 4.8,
    reviews: 127,
    image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=300&h=300&fit=crop&crop=face',
    clinic: 'MediCare Clinic',
    address: '123 Health Street, Medical District',
    fee: 500,
    about: 'Dr. Sarah Johnson is a highly experienced general physician with over 8 years of practice. She specializes in preventive care and chronic disease management.',
    slots: ['09:00 AM', '11:30 AM', '02:00 PM', '04:30 PM'],
  },
  {
    id: 2,
    name: 'Dr. Michael Chen',
    specialty: 'Cardiologist',
    experience: 12,
    rating: 4.9,
    reviews: 203,
    image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=300&h=300&fit=crop&crop=face',
    clinic: 'Heart Care Center',
    address: '456 Cardiac Ave, Downtown',
    fee: 800,
    about: 'Dr. Michael Chen is a renowned cardiologist with extensive experience in treating heart conditions and performing cardiac procedures.',
    slots: ['10:00 AM', '01:00 PM', '03:30 PM', '05:00 PM'],
  },
  {
    id: 3,
    name: 'Dr. Emily Davis',
    specialty: 'Dermatologist',
    experience: 6,
    rating: 4.7,
    reviews: 89,
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
    clinic: 'SkinCare Clinic',
    address: '789 Beauty Blvd, Uptown',
    fee: 600,
    about: 'Dr. Emily Davis specializes in medical and cosmetic dermatology, helping patients achieve healthy and beautiful skin.',
    slots: ['09:30 AM', '12:00 PM', '02:30 PM', '04:00 PM'],
  },
  {
    id: 4,
    name: 'Dr. Robert Wilson',
    specialty: 'Dentist',
    experience: 10,
    rating: 4.6,
    reviews: 156,
    image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=300&h=300&fit=crop&crop=face',
    clinic: 'Smile Dental Care',
    address: '321 Dental Lane, Central City',
    fee: 400,
    about: 'Dr. Robert Wilson is an experienced dentist providing comprehensive dental care including preventive, restorative, and cosmetic treatments.',
    slots: ['08:00 AM', '10:00 AM', '01:30 PM', '03:30 PM'],
  },
  {
    id: 5,
    name: 'Dr. Lisa Thompson',
    specialty: 'Gynecologist',
    experience: 9,
    rating: 4.8,
    reviews: 172,
    image: 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=300&h=300&fit=crop&crop=face',
    clinic: 'Women\'s Health Center',
    address: '654 Women\'s Way, Health District',
    fee: 700,
    about: 'Dr. Lisa Thompson is a dedicated gynecologist specializing in women\'s reproductive health and prenatal care.',
    slots: ['09:00 AM', '11:00 AM', '02:00 PM', '05:00 PM'],
  },
  {
    id: 6,
    name: 'Dr. James Anderson',
    specialty: 'Orthopedic',
    experience: 15,
    rating: 4.9,
    reviews: 245,
    image: 'https://images.unsplash.com/photo-1651008376811-b90baee60c1f?w=300&h=300&fit=crop&crop=face',
    clinic: 'Bone & Joint Hospital',
    address: '987 Orthopedic Dr, Medical Plaza',
    fee: 900,
    about: 'Dr. James Anderson is a leading orthopedic surgeon with expertise in joint replacement and sports medicine.',
    slots: ['08:30 AM', '12:30 PM', '03:00 PM', '05:30 PM'],
  },
];

// API Functions
export const getDoctors = async (specialty = null) => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 500));
  
  if (specialty) {
    return mockDoctors.filter(doctor => 
      doctor.specialty.toLowerCase().includes(specialty.toLowerCase())
    );
  }
  
  return mockDoctors;
};

export const getDoctorById = async (id) => {
  await new Promise(resolve => setTimeout(resolve, 300));
  return mockDoctors.find(doctor => doctor.id === id);
};

export const bookAppointment = async (appointmentData) => {
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  // Simulate booking process
  const bookingId = Math.random().toString(36).substr(2, 9);
  
  return {
    success: true,
    bookingId,
    message: 'Appointment booked successfully',
    appointmentData,
  };
};

export const searchDoctors = async (query) => {
  await new Promise(resolve => setTimeout(resolve, 400));
  
  return mockDoctors.filter(doctor =>
    doctor.name.toLowerCase().includes(query.toLowerCase()) ||
    doctor.specialty.toLowerCase().includes(query.toLowerCase()) ||
    doctor.clinic.toLowerCase().includes(query.toLowerCase())
  );
};

// Health tips data
export const getHealthTips = async () => {
  await new Promise(resolve => setTimeout(resolve, 200));
  
  return [
    {
      id: 1,
      title: 'Stay Hydrated',
      description: 'Drink at least 8 glasses of water daily',
      icon: '💧',
    },
    {
      id: 2,
      title: 'Regular Exercise',
      description: 'Get at least 30 minutes of exercise daily',
      icon: '🏃‍♂️',
    },
    {
      id: 3,
      title: 'Healthy Diet',
      description: 'Eat plenty of fruits and vegetables',
      icon: '🥗',
    },
    {
      id: 4,
      title: 'Good Sleep',
      description: 'Get 7-9 hours of quality sleep',
      icon: '😴',
    },
  ];
};