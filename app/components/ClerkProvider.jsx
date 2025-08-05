import React from "react";
import { ClerkProvider as BaseClerkProvider } from "@clerk/clerk-expo";
import * as SecureStore from "expo-secure-store";
import Constants from "expo-constants";

// Get the publishable key from env or app.json extras
const publishableKey =
  process.env.EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY ||
  Constants.expoConfig?.extra?.clerkPublishableKey;

const tokenCache = {
  async getToken(key) {
    try {
      return await SecureStore.getItemAsync(key);
    } catch (err) {
      console.error("Error getting token from SecureStore:", err);
      return null;
    }
  },
  async saveToken(key, value) {
    try {
      return await SecureStore.setItemAsync(key, value);
    } catch (err) {
      console.error("Error saving token to SecureStore:", err);
    }
  },
};

export const ClerkProvider = ({ children }) => (
  <BaseClerkProvider publishableKey={publishableKey} tokenCache={tokenCache}>
    {children}
  </BaseClerkProvider>
);
