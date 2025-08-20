import React, { useState, useEffect } from "react";
import {
  StyleSheet,
  Text,
  View,
  FlatList,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";
import DoctorCard from "../components/DoctorCard";
import { getDoctors } from "../utils/api";


const SearchScreen = ({ navigation, route }) => {
  const [doctors, setDoctors] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [filteredDoctors, setFilteredDoctors] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  

  // Debounce search input
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedQuery(searchQuery);
    }, 300);

    return () => clearTimeout(handler);
  }, [searchQuery]);

  // Load doctors on mount
  useEffect(() => {
    loadDoctors();
  }, []);

  // Filter doctors whenever debouncedQuery or doctors change
  useEffect(() => {
    filterDoctors(debouncedQuery);
  }, [debouncedQuery, doctors]);

  const loadDoctors = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getDoctors();
      setDoctors(data);
      setFilteredDoctors(data);
    } catch (err) {
      setError("Failed to load doctors. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const filterDoctors = (query) => {
    if (!query) {
      setFilteredDoctors(doctors);
      return;
    }

    const filtered = doctors.filter(
      (doctor) =>
        doctor.name.toLowerCase().includes(query.toLowerCase()) ||
        doctor.specialty.toLowerCase().includes(query.toLowerCase())
    );
    setFilteredDoctors(filtered);
  };

  const renderDoctor = ({ item }) => (
    <DoctorCard
      doctor={item}
      onPress={() => navigation.navigate("Doctor", { doctor: item })}
    />
  );

  const clearSearch = () => setSearchQuery("");

  return (
    <View style={styles.container}>
      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="Search doctors, specialties..."
          value={searchQuery}
          onChangeText={setSearchQuery}
          accessibilityLabel="Search doctors and specialties"
          accessibilityRole="search"
        />
        {searchQuery.length > 0 && (
          <TouchableOpacity
            onPress={clearSearch}
            style={styles.clearButton}
            accessibilityLabel="Clear search"
            accessibilityRole="button"
          >
            <Text style={styles.clearButtonText}>✕</Text>
          </TouchableOpacity>
        )}
        <TouchableOpacity
          style={[styles.filterButton, { opacity: 0.6 }]} // Disabled look
          disabled
          accessibilityLabel="Filter doctors"
          accessibilityRole="button"
        >
          <Text style={styles.filterText}>Filter</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.resultsHeader}>
        {loading ? (
          <ActivityIndicator size="small" color="#28328C" />
        ) : error ? (
          <Text style={[styles.resultsText, { color: "red" }]}>{error}</Text>
        ) : (
          <Text style={styles.resultsText}>
            {filteredDoctors.length} doctor
            {filteredDoctors.length !== 1 ? "s" : ""} found
          </Text>
        )}
      </View>

      {!loading && !error && filteredDoctors.length === 0 && (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>No doctors found.</Text>
        </View>
      )}

      <FlatList
        data={filteredDoctors}
        renderItem={renderDoctor}
        keyExtractor={(item) => item.id.toString()}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContainer}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  searchContainer: {
    flexDirection: "row",
    padding: 16,
    backgroundColor: "#fff",
    alignItems: "center",
  },
  searchInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginRight: 8,
  },
  clearButton: {
    paddingHorizontal: 8,
  },
  clearButtonText: {
    fontSize: 18,
    color: "#888",
  },
  filterButton: {
    backgroundColor: "#28328C",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 6,
  },
  filterText: {
    color: "#fff",
    fontWeight: "bold",
  },
  resultsHeader: {
    padding: 16,
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
    minHeight: 40,
    justifyContent: "center",
  },
  resultsText: {
    fontSize: 14,
    color: "#666",
  },
  listContainer: {
    padding: 16,
  },
  emptyContainer: {
    padding: 20,
    alignItems: "center",
  },
  emptyText: {
    fontSize: 16,
    color: "#999",
  },
});

export default SearchScreen;
