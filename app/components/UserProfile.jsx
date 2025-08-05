import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
} from "react-native";
import { useUser, useAuth } from "@clerk/clerk-expo";

export const UserProfile = () => {
  const { user } = useUser();
  const { signOut, isLoaded } = useAuth();
  const [isSigningOut, setIsSigningOut] = React.useState(false);

  if (!isLoaded) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#4285F4" />
        <Text style={styles.loadingText}>Loading profile...</Text>
      </View>
    );
  }

  if (!user) {
    return null;
  }

  const handleSignOut = async () => {
    try {
      setIsSigningOut(true);
      await signOut();
    } catch (err) {
      console.error("Error signing out:", err);
      setIsSigningOut(false);
    }
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
    >
      <View style={styles.card}>
        <View style={styles.profileHeader}>
          <Image source={{ uri: user.imageUrl }} style={styles.profileImage} />
          <View style={styles.profileBadge}>
            <Text style={styles.profileBadgeText}>Verified</Text>
          </View>
          <Text style={styles.name}>{user.fullName}</Text>
          <Text style={styles.email}>
            {user.primaryEmailAddress?.emailAddress}
          </Text>
        </View>
      </View>

      <View style={styles.sectionTitle}>
        <Text style={styles.sectionTitleText}>Account Information</Text>
      </View>

      <View style={styles.infoContainer}>
        <InfoItem label="User ID" value={user.id} />
        <InfoItem label="First Name" value={user.firstName} />
        <InfoItem label="Last Name" value={user.lastName} />
        <InfoItem
          label="Created"
          value={new Date(user.createdAt).toLocaleDateString()}
        />
      </View>

      <TouchableOpacity
        style={[
          styles.signOutButton,
          isSigningOut && styles.signOutButtonDisabled,
        ]}
        onPress={handleSignOut}
        disabled={isSigningOut}
        activeOpacity={0.8}
      >
        {isSigningOut ? (
          <ActivityIndicator size="small" color="#fff" />
        ) : (
          <Text style={styles.signOutText}>Sign Out</Text>
        )}
      </TouchableOpacity>
    </ScrollView>
  );
};

const InfoItem = ({ label, value }) => (
  <View style={styles.infoItem}>
    <Text style={styles.infoLabel}>{label}:</Text>
    <Text style={styles.infoValue}>{value}</Text>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  contentContainer: {
    padding: 20,
    paddingBottom: 40,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f5f5f5",
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: "#666",
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 15,
    padding: 20,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 5,
  },
  profileHeader: {
    alignItems: "center",
    position: "relative",
  },
  profileImage: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 15,
    borderWidth: 4,
    borderColor: "#fff",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 5,
  },
  profileBadge: {
    position: "absolute",
    top: 90,
    right: "30%",
    backgroundColor: "#4285F4",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 15,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
    elevation: 2,
  },
  profileBadgeText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "bold",
  },
  name: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 5,
    color: "#333",
  },
  email: {
    fontSize: 16,
    color: "#666",
  },
  sectionTitle: {
    marginBottom: 10,
    marginTop: 10,
  },
  sectionTitleText: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#4285F4",
  },
  infoContainer: {
    backgroundColor: "#fff",
    borderRadius: 15,
    padding: 15,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  infoItem: {
    flexDirection: "row",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  infoLabel: {
    width: 100,
    fontWeight: "600",
    color: "#333",
  },
  infoValue: {
    flex: 1,
    color: "#666",
  },
  signOutButton: {
    backgroundColor: "#ff3b30",
    paddingVertical: 15,
    borderRadius: 50,
    alignItems: "center",
    marginTop: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 4,
  },
  signOutButtonDisabled: {
    backgroundColor: "#ffaa9f",
  },
  signOutText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});
