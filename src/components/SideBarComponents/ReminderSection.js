import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
  Platform,
} from "react-native";
import { Trash2 } from "lucide-react-native";
import DateTimePicker from "@react-native-community/datetimepicker";

const ReminderSection = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [date, setDate] = useState(null);
  const [time, setTime] = useState(null);
  const [reminders, setReminders] = useState([]);
  const [pickerMode, setPickerMode] = useState(null); // 'date' | 'time'
  const [showPicker, setShowPicker] = useState(false);

  const onPickerChange = (event, selectedValue) => {
    if (pickerMode === "date") {
      setShowPicker(false);
      if (selectedValue) setDate(selectedValue);
    } else if (pickerMode === "time") {
      setShowPicker(false);
      if (selectedValue) setTime(selectedValue);
    }
  };

  const openDatePicker = () => {
    setPickerMode("date");
    setShowPicker(true);
  };

  const openTimePicker = () => {
    setPickerMode("time");
    setShowPicker(true);
  };

  const formatDate = (dateObj) => {
    if (!dateObj) return "Select Date *";
    return dateObj.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const formatTime = (timeObj) => {
    if (!timeObj) return "Select Time *";
    return timeObj.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });
  };

  const addReminder = () => {
    if (!title.trim()) {
      Alert.alert("Missing Title", "Please enter a reminder title");
      return;
    }
    if (!date || !time) {
      Alert.alert("Missing Date/Time", "Please select both date and time");
      return;
    }

    const reminderDateTime = new Date(date);
    reminderDateTime.setHours(time.getHours(), time.getMinutes());

    if (reminderDateTime <= new Date()) {
      Alert.alert("Invalid Time", "Please select a future date and time");
      return;
    }

    const newReminder = {
      id: Date.now().toString(),
      title: title.trim(),
      description: description.trim(),
      date: date,
      time: time,
    };

    setReminders((prev) => [...prev, newReminder]);
    Alert.alert(
      "Reminder Set!",
      `${title} on ${formatDate(date)} at ${formatTime(time)}`
    );
    setTitle("");
    setDescription("");
    setDate(null);
    setTime(null);
  };

  const deleteReminder = (id) => {
    setReminders((prev) => prev.filter((r) => r.id !== id));
  };

  const ReminderCard = ({ reminder }) => (
    <View style={styles.reminderCard}>
      <View style={styles.cardContent}>
        <View style={styles.reminderInfo}>
          <Text style={styles.reminderTitle}>{reminder.title}</Text>
          {reminder.description ? (
            <Text style={styles.reminderDescription}>
              {reminder.description}
            </Text>
          ) : null}
          <Text style={styles.dateTimeText}>
            {formatDate(reminder.date)} • {formatTime(reminder.time)}
          </Text>
        </View>

        <TouchableOpacity
          style={styles.deleteButton}
          onPress={() => deleteReminder(reminder.id)}
        >
          <Trash2 size={14} color="#fff" />
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.mainTitle}>Reminders</Text>

      <View style={styles.formContainer}>
        <TextInput
          placeholder="Enter reminder title *"
          value={title}
          onChangeText={setTitle}
          style={styles.input}
        />
        <TextInput
          placeholder="Add description (optional)"
          value={description}
          onChangeText={setDescription}
          style={[styles.input, styles.textArea]}
          multiline
        />

        <View style={styles.dateTimeContainer}>
          <TouchableOpacity
            style={styles.dateTimeButton}
            onPress={openDatePicker}
          >
            <Text style={styles.dateTimeButtonText}>{formatDate(date)}</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.dateTimeButton}
            onPress={openTimePicker}
          >
            <Text style={styles.dateTimeButtonText}>{formatTime(time)}</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={[
            styles.addButton,
            (!title.trim() || !date || !time) && styles.addButtonDisabled,
          ]}
          onPress={addReminder}
          disabled={!title.trim() || !date || !time}
        >
          <Text style={styles.addButtonText}>Add Reminder</Text>
        </TouchableOpacity>
      </View>

      {reminders.length > 0 ? (
        <View style={styles.remindersContainer}>
          {reminders.map((reminder) => (
            <ReminderCard key={reminder.id} reminder={reminder} />
          ))}
        </View>
      ) : (
        <View style={styles.emptyState}>
          <Text>No Reminders Yet</Text>
        </View>
      )}

      {showPicker && (
        <DateTimePicker
          value={new Date()}
          mode={pickerMode}
          is24Hour={false}
          display="default"
          onChange={onPickerChange}
        />
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#f8f9fa" },
  mainTitle: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    marginVertical: 10,
  },
  formContainer: {
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 10,
    marginBottom: 16,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 10,
    marginBottom: 12,
  },
  textArea: { height: 80, textAlignVertical: "top" },
  dateTimeContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  dateTimeButton: {
    flex: 0.48,
    padding: 12,
    borderWidth: 1,
    borderColor: "#3498db",
    backgroundColor: "#28328C",
    borderRadius: 8,
    alignItems: "center",
  },
  dateTimeButtonText: { color: "#fff", fontWeight: "600" },
  addButton: {
    backgroundColor: "#28328C",
    padding: 14,
    borderRadius: 8,
    alignItems: "center",
  },
  addButtonDisabled: { backgroundColor: "#28328C" },
  addButtonText: { color: "#fff", fontWeight: "bold" },
  remindersContainer: { marginTop: 20 },

  // Simple Card Styles
  reminderCard: {
    backgroundColor: "#fff",
    marginBottom: 12,
    borderRadius: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardContent: {
    flexDirection: "row",
    padding: 16,
    alignItems: "flex-start",
  },
  reminderInfo: {
    flex: 1,
    marginRight: 12,
  },
  reminderTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#2c3e50",
    marginBottom: 4,
  },
  reminderDescription: {
    fontSize: 14,
    color: "#7f8c8d",
    marginBottom: 8,
    lineHeight: 18,
  },
  dateTimeText: {
    fontSize: 13,
    color: "#95a5a6",
    fontWeight: "500",
  },

  // Small Round Delete Button
  deleteButton: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: "#bd2b37ff",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#bd2b37ff",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.3,
    shadowRadius: 2,
    elevation: 2,
  },
  deleteIcon: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
    lineHeight: 16,
  },

  emptyState: { alignItems: "center", marginTop: 40 },
});

export default ReminderSection;
