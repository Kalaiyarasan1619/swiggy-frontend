import { useCart } from "@/context/CartContext";
import {
  CartItem as CartItemType,
  CartSummary as CartSummaryType,
} from "@/types";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useStripe } from "@stripe/stripe-react-native";
import axios from "axios";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

interface CartSummaryProps {
  summary: CartSummaryType;
  foods: CartItemType[];
}

export const CartSummary: React.FC<CartSummaryProps> = ({ summary, foods }) => {
  const { initPaymentSheet, presentPaymentSheet } = useStripe();
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const API_BASE_URL = "https://swiggy-backend-wgqs.onrender.com";
  // const API_BASE_URL = "http://10.36.49.253:8080"

  const { items, clearCart } = useCart();
  console.log("🛒 Cart Items:", items);
  console.log("📊 Cart Summary:", summary);
  let customer: any = null;
  let email = "";
  let name = "";
  let id = "";

  const fetchPaymentSheetParams = async () => {
    let userToken = null;
    try {
      userToken = await AsyncStorage.getItem("token");
      const userData = await AsyncStorage.getItem("userData");
      customer = userData ? JSON.parse(userData) : null;

      email = customer.email;
      name = customer.name;
      id = customer.id;

      console.log("📌 UserData from storage:", customer);
    } catch (e) {
      Alert.alert("Error", "Could not retrieve user session.");
      return null;
    }

    try {
      const response = await axios.post(
        `${API_BASE_URL}/api/stripe/create-payment-sheet`,
        { amount: Math.round(summary.total * 100), currency: "inr" },
        { headers: { Authorization: `Bearer ${userToken}` } }
      );
      return response.data;
    } catch (error) {
      Alert.alert("Error", "Could not prepare payment.");
      return null;
    }
  };

  const handlePayment = async () => {
    setLoading(true);

    const params = await fetchPaymentSheetParams();
    if (!params) {
      setLoading(false);
      return;
    }

    const { paymentIntent, ephemeralKey, customer } = params;

    const { error: initError } = await initPaymentSheet({
      merchantDisplayName: "Food Delivery App",
      customerId: customer,
      customerEphemeralKeySecret: ephemeralKey,
      paymentIntentClientSecret: paymentIntent,
      style: "alwaysLight",
    });

    if (initError) {
      Alert.alert("Error", initError.message);
      setLoading(false);
      return;
    }

    const { error: presentError } = await presentPaymentSheet();

    if (!presentError) {
      // console.log("✅ Payment successful!");
      // console.log("🛒 Ordered Food Items:", foods);
      console.log("📊 Cart Summary:", summary);

      const order_id = "OR" + Math.floor(100000 + Math.random() * 900000);

      items.forEach(async (item) => {
        const food_orders = {
          food_id: item.id,
          food_name: item.name,
          customer_email: email,
          customer_name: name,
          customer_id: id,
          food_is_veg: item.isVeg,
          food_image: item.image,
          food_restaurant_id: item.restaurantId,
          food_restaurant_name: item.restaurantName,
          food_category: item.category,
          food_price: item.price,
          food_quantity: item.quantity,
          total_amount: summary.total,
          order_id,
        };
        //  console.log(food_orders, "Ordering Foods")
        let userToken = null;
        try {
          userToken = await AsyncStorage.getItem("token");
          console.log("Order Token:", userToken);
        } catch (e) {
          console.error("Failed to retrieve user token:", e);
        }

        await axios
          .post(`${API_BASE_URL}/api/orders`, food_orders, {
            headers: {
              Authorization: `Bearer ${String(userToken).trim()}`,
            },
          })
          .then((res) => console.log("Order placed successfully:", res.data))
          .catch((err) => console.error("Order placement failed:", err));
      });
      clearCart();
      router.push("/OrderSuccess");
    }

    setLoading(false);
  };

  return (
    <View className="bg-white p-4 mx-4 rounded-lg mb-4">
      <Text className="text-lg font-semibold mb-4">Bill Details</Text>

      <View className="space-y-2">
        <View className="flex-row justify-between">
          <Text className="text-secondary">Item Total</Text>
          <Text>₹{summary.itemTotal.toFixed(2)}</Text>
        </View>

        <View className="flex-row justify-between">
          <Text className="text-secondary">Delivery Fee</Text>
          <Text>₹{summary.deliveryFee.toFixed(2)}</Text>
        </View>

        <View className="flex-row justify-between">
          <Text className="text-secondary">Taxes & Charges</Text>
          <Text>₹{summary.taxes.toFixed(2)}</Text>
        </View>

        {summary.discount > 0 && (
          <View className="flex-row justify-between">
            <Text className="text-green-600">Discount</Text>
            <Text className="text-green-600">
              -₹{summary.discount.toFixed(2)}
            </Text>
          </View>
        )}

        <View className="border-t border-gray-200 pt-2 mt-4">
          <TouchableOpacity
            onPress={handlePayment}
            className="bg-blue-600 py-3 rounded-lg flex-row justify-between items-center px-4"
            disabled={loading}
          >
            <Text className="text-white text-lg font-semibold">To Pay</Text>
            {loading ? (
              <ActivityIndicator color="#ffffff" size="small" />
            ) : (
              <Text className="text-white text-lg font-semibold">
                ₹{summary.total.toFixed(2)}
              </Text>
            )}
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};
