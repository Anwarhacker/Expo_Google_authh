import React from "react";
import { StyleSheet, View, ActivityIndicator, Image, Text } from "react-native";
import { ClerkProvider } from "./components/ClerkProvider";
import { SignedIn, SignedOut, useAuth } from "@clerk/clerk-expo";
import { LoginScreen } from "./screens/LoginScreen";
import { UserProfile } from "./components/UserProfile";

function IndexContent() {
  const { isLoaded } = useAuth();

  if (!isLoaded) {
    return (
      <View style={styles.loadingContainer}>
        <Image
          source={{
            uri: "https://upload.wikimedia.org/wikipedia/commons/5/53/Google_%22G%22_Logo.svg",
          }}
          style={styles.loadingLogo}
        />
        <ActivityIndicator
          size="large"
          color="#4285F4"
          style={styles.loadingIndicator}
        />
        <Text style={styles.loadingText}>Initializing app...</Text>
      </View>
    );
  }

  return (
    <>
      <SignedIn>
        <UserProfile />
      </SignedIn>
      <SignedOut>
        <LoginScreen />
      </SignedOut>
    </>
  );
}

export default function App() {
  return (
    <ClerkProvider>
      <IndexContent />
    </ClerkProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f5f5f5",
  },
  loadingLogo: {
    width: 120,
    height: 120,
    marginBottom: 20,
  },
  loadingIndicator: {
    marginVertical: 20,
  },
  loadingText: {
    fontSize: 18,
    color: "#4285F4",
    fontWeight: "500",
  },
});
