import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, Alert } from "react-native";

const PaymentScreen = ({ route, navigation }) => {
  const { amount, orderId } = route.params || {};

  const handlePayment = () => {
    Alert.alert("Payment", `Payment of ₹${amount.toFixed(2)} initiated.`);
    // Here you would integrate Razorpay / Stripe, etc.
    // After success:
    navigation.navigate("HOME"); // or navigate to OrderSuccess screen
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Payment Page</Text>

      <View style={styles.infoBox}>
        <Text style={styles.label}>Amount to Pay:</Text>
        <Text style={styles.value}>₹{amount?.toFixed(2)}</Text>

        {orderId && (
          <>
            <Text style={styles.label}>Order ID:</Text>
            <Text style={styles.value}>{orderId}</Text>
          </>
        )}
      </View>

      <TouchableOpacity style={styles.payButton} onPress={handlePayment}>
        <Text style={styles.payButtonText}>Proceed to Pay</Text>
      </TouchableOpacity>
    </View>
  );
};

export default PaymentScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 25,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f2f2f2",
  },
  heading: {
    fontSize: 28,
    fontWeight: "700",
    color: "#007AFF",
    marginBottom: 30,
  },
  infoBox: {
    width: "100%",
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 20,
    marginBottom: 40,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  label: {
    fontSize: 16,
    color: "#777",
    marginTop: 10,
  },
  value: {
    fontSize: 18,
    fontWeight: "600",
    color: "#000",
  },
  payButton: {
    backgroundColor: "#007AFF",
    paddingVertical: 15,
    paddingHorizontal: 60,
    borderRadius: 10,
  },
  payButtonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
});
