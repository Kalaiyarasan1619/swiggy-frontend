import AsyncStorage from "@react-native-async-storage/async-storage";
import axios from "axios";
import { LinearGradient } from "expo-linear-gradient";
import React, { useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  Animated,
  Easing,
  FlatList,
  Image,
  Modal,
  ScrollView,
  Text,
  TouchableOpacity,
  View
} from "react-native";

interface OrderSummary {
  foodCount: number;
  orderId: string | null;
  totalAmount: number;
}

interface FoodOrder {
  id: number;
  food_name: string;
  food_quantity: number;
  food_price: number;
  food_category: string;
  food_restaurant_name: string;
  food_image: string;
  total_amount: number;
}

export default function OrdersScreen() {

  const API_BASE_URL = "https://swiggy-backend-wgqs.onrender.com";
  // const API_BASE_URL = "http://10.36.49.253:8080"

  const [orders, setOrders] = useState<OrderSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalVisible, setModalVisible] = useState(false);
  const [orderDetails, setOrderDetails] = useState<FoodOrder[]>([]);
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);
  const [detailsLoading, setDetailsLoading] = useState(false);
  
  // Initialize animations in component body
  const pulseAnim = useRef(new Animated.Value(0)).current;
  const modalAnim = useRef(new Animated.Value(0)).current;
  const glowAnim = useRef(new Animated.Value(0)).current;
  
  // Create an array of animations for each order item
  const itemAnims = useRef<Animated.Value[]>([]).current;
  // Create an array of animations for food items in modal
  const foodAnims = useRef<Animated.Value[]>([]).current;

  // Setup animations when component mounts
  useEffect(() => {
    // Initialize animations for all potential orders
    if (orders.length > 0 && itemAnims.length === 0) {
      orders.forEach((_, index) => {
        const anim = new Animated.Value(0);
        itemAnims[index] = anim;
        
        // Start the animation loop for each item
        Animated.loop(
          Animated.sequence([
            Animated.timing(anim, {
              toValue: 1,
              duration: 2000,
              delay: index * 150,
              useNativeDriver: false,
              easing: Easing.inOut(Easing.ease)
            }),
            Animated.timing(anim, {
              toValue: 0,
              duration: 2000,
              useNativeDriver: false,
              easing: Easing.inOut(Easing.ease)
            })
          ])
        ).start();
      });
    }
  }, [orders]);

  // Initialize food item animations when orderDetails changes
  useEffect(() => {
    if (orderDetails.length > 0 && foodAnims.length === 0) {
      // Reset food animations array
      foodAnims.length = 0;
      
      orderDetails.forEach((_, index) => {
        const anim = new Animated.Value(0);
        foodAnims[index] = anim;
        
        // Start animation for each food item
        Animated.timing(anim, {
          toValue: 1,
          duration: 400,
          delay: index * 100,
          useNativeDriver: false,
          easing: Easing.out(Easing.ease)
        }).start();
      });
    }
  }, [orderDetails]);

  // Global pulse animation
  useEffect(() => {
    // Pulse animation
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 2000,
          useNativeDriver: false,
          easing: Easing.inOut(Easing.ease)
        }),
        Animated.timing(pulseAnim, {
          toValue: 0,
          duration: 2000,
          useNativeDriver: false,
          easing: Easing.inOut(Easing.ease)
        })
      ])
    ).start();
    
    // Glow animation
    Animated.loop(
      Animated.sequence([
        Animated.timing(glowAnim, {
          toValue: 1,
          duration: 1500,
          useNativeDriver: false,
          easing: Easing.inOut(Easing.ease)
        }),
        Animated.timing(glowAnim, {
          toValue: 0,
          duration: 1500,
          useNativeDriver: false,
          easing: Easing.inOut(Easing.ease)
        })
      ])
    ).start();
  }, []);
  
  // Modal animation
  useEffect(() => {
    if (modalVisible) {
      Animated.spring(modalAnim, {
        toValue: 1,
        useNativeDriver: false,
        friction: 8,
        tension: 40
      }).start();
    } else {
      Animated.timing(modalAnim, {
        toValue: 0,
        duration: 300,
        useNativeDriver: false,
        easing: Easing.out(Easing.ease)
      }).start();
    }
  }, [modalVisible]);

  useEffect(() => {
    const fetchOrders = async () => {
      const token = await AsyncStorage.getItem("token");
      try {
        const res = await axios.get(
          `${API_BASE_URL}/api/orders/summary`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
        setOrders(res.data);
      } catch (err) {
        console.error("Failed to fetch orders:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  const fetchOrderDetails = async (orderId: string) => {
    setDetailsLoading(true);
    setSelectedOrderId(orderId);
    setModalVisible(true);
    
    // Reset food animations when fetching new details
    foodAnims.length = 0;

    const token = await AsyncStorage.getItem("token");
    try {
      const res = await axios.get(
        `${API_BASE_URL}/api/orders/${orderId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      setOrderDetails(res.data);
    } catch (err) {
      console.error("Failed to fetch order details:", err);
    } finally {
      setDetailsLoading(false);
    }
  };

  // Dynamic styles for animations
  const headerGlowStyle = {
    shadowColor: glowAnim.interpolate({
      inputRange: [0, 1],
      outputRange: ['rgba(6, 182, 212, 0.5)', 'rgba(168, 85, 247, 0.7)']
    }),
    shadowOffset: { width: 0, height: 0 },
    shadowRadius: glowAnim.interpolate({
      inputRange: [0, 1],
      outputRange: [10, 20]
    }),
    shadowOpacity: 1
  };
  
  const modalSlideStyle = {
    transform: [{
      translateY: modalAnim.interpolate({
        inputRange: [0, 1],
        outputRange: [600, 0]
      })
    }]
  };

  if (loading) {
    return (
      <View className="flex-1 justify-center items-center bg-black">
        <Animated.View 
          style={{
            shadowColor: pulseAnim.interpolate({
              inputRange: [0, 1],
              outputRange: ['#0ff', '#f0f']
            }),
            shadowOpacity: 1,
            shadowRadius: pulseAnim.interpolate({
              inputRange: [0, 1],
              outputRange: [15, 25]
            }),
            elevation: 20,
          }}
        >
          <ActivityIndicator size="large" color="#0ff" />
        </Animated.View>
        <Animated.Text 
          style={{
            color: pulseAnim.interpolate({
              inputRange: [0, 1],
              outputRange: ['#0ff', '#f0f']
            }),
            fontWeight: 'bold',
            fontSize: 18,
            marginTop: 20,
            textShadowColor: pulseAnim.interpolate({
              inputRange: [0, 1],
              outputRange: ['#0ff', '#f0f']
            }),
            textShadowRadius: pulseAnim.interpolate({
              inputRange: [0, 1],
              outputRange: [10, 20]
            }),
            textShadowOffset: { width: 0, height: 0 }
          }}
        >
          Loading your orders...
        </Animated.Text>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-black">
      {/* Header with intense neon glow */}
      <Animated.View 
        className="pt-16 pb-8 bg-black" 
        style={headerGlowStyle}
      >
        <Animated.Text 
          style={{
            fontSize: 36,
            fontWeight: 'bold',
            textAlign: 'center',
            color: 'white',
            textShadowColor: pulseAnim.interpolate({
              inputRange: [0, 1],
              outputRange: ['rgba(6, 182, 212, 0.9)', 'rgba(168, 85, 247, 0.9)']
            }),
            textShadowRadius: pulseAnim.interpolate({
              inputRange: [0, 1], 
              outputRange: [8, 15]
            }),
            textShadowOffset: { width: 0, height: 0 }
          }}
        >
          MY ORDERS
        </Animated.Text>
      </Animated.View>

      <FlatList
        data={orders}
        keyExtractor={(item, index) => index.toString()}
        contentContainerStyle={{ padding: 12 }}
        renderItem={({ item, index }) => {
          // Use pre-created animation for this item
          const itemAnim = itemAnims[index] || pulseAnim;
          
          return (
            <Animated.View 
              style={[
                {
                  marginBottom: 20,
                  borderRadius: 20,
                  overflow: 'hidden',
                  borderWidth: 2,
                  borderColor: itemAnim.interpolate({
                    inputRange: [0, 1],
                    outputRange: ['rgba(6, 182, 212, 0.7)', 'rgba(168, 85, 247, 0.7)']
                  }),
                  shadowColor: itemAnim.interpolate({
                    inputRange: [0, 1],
                    outputRange: ['#0ff', '#f0f']
                  }),
                  shadowOpacity: itemAnim.interpolate({
                    inputRange: [0, 1],
                    outputRange: [0.5, 0.8]
                  }),
                  shadowRadius: itemAnim.interpolate({
                    inputRange: [0, 1],
                    outputRange: [8, 15]
                  }),
                  shadowOffset: { width: 0, height: 0 },
                  transform: [
                    { translateX: itemAnim.interpolate({
                        inputRange: [0, 0.5, 1],
                        outputRange: [0, -3, 0]
                      }) 
                    }
                  ]
                }
              ]}
            >
              <LinearGradient
                colors={['#0f0f1a', '#000']}
                className="p-6"
              >
                <View className="flex-row justify-between items-center mb-5">
                  <Text className="text-lg font-bold text-white">
                    <Animated.Text 
                      style={{
                        color: itemAnim.interpolate({
                          inputRange: [0, 1],
                          outputRange: ['#0ff', '#f0f']
                        }),
                        textShadowColor: itemAnim.interpolate({
                          inputRange: [0, 1],
                          outputRange: ['rgba(6, 182, 212, 0.9)', 'rgba(168, 85, 247, 0.9)']
                        }),
                        textShadowRadius: 10,
                        textShadowOffset: { width: 0, height: 0 },
                        fontWeight: 'bold',
                        fontSize: 18
                      }}
                    >
                      #ORDER_{item.orderId?.substring(0, 6) ?? "N/A"}
                    </Animated.Text>
                  </Text>
                  <Animated.View
                    style={{
                      backgroundColor: 'rgba(0,0,0,0.7)',
                      borderRadius: 20,
                      paddingHorizontal: 12,
                      paddingVertical: 6,
                      borderWidth: 1,
                      borderColor: itemAnim.interpolate({
                        inputRange: [0, 1],
                        outputRange: ['rgba(6, 182, 212, 0.7)', 'rgba(168, 85, 247, 0.7)']
                      }),
                    }}
                  >
                    <Animated.Text
                      style={{
                        color: itemAnim.interpolate({
                          inputRange: [0, 1],
                          outputRange: ['#0ff', '#f0f']
                        }),
                        fontWeight: 'bold',
                        textShadowColor: itemAnim.interpolate({
                          inputRange: [0, 1],
                          outputRange: ['rgba(6, 182, 212, 0.9)', 'rgba(168, 85, 247, 0.9)']
                        }),
                        textShadowRadius: 5,
                      }}
                    >
                      ₹{item.totalAmount.toFixed(2)}
                    </Animated.Text>
                  </Animated.View>
                </View>
                
                <View className="flex-row items-center mb-5">
                  <Animated.View 
                    style={{
                      height: 45,
                      width: 45,
                      borderRadius: 25,
                      backgroundColor: 'rgba(0,0,0,0.6)',
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginRight: 12,
                      borderWidth: 1,
                      borderColor: itemAnim.interpolate({
                        inputRange: [0, 1],
                        outputRange: ['rgba(6, 182, 212, 0.7)', 'rgba(168, 85, 247, 0.7)']
                      }),
                    }}
                  >
                    <Text className="text-white text-2xl">🍽</Text>
                  </Animated.View>
                  <Text className="text-gray-300 text-base font-bold">
                    {item.foodCount} {item.foodCount === 1 ? 'item' : 'items'} ordered
                  </Text>
                </View>

                <TouchableOpacity
                  onPress={() => fetchOrderDetails(item.orderId!)}
                  className="overflow-hidden"
                >
                  <Animated.View
                    style={{
                      borderRadius: 10,
                      padding: 1,
                      backgroundColor: itemAnim.interpolate({
                        inputRange: [0, 0.5, 1],
                        outputRange: ['rgba(6, 182, 212, 0.8)', 'rgba(109, 40, 217, 0.8)', 'rgba(168, 85, 247, 0.8)']
                      })
                    }}
                  >
                    <View className="bg-black rounded-lg py-3.5">
                      <Animated.Text
                        style={{
                          textAlign: 'center',
                          fontWeight: 'bold',
                          color: itemAnim.interpolate({
                            inputRange: [0, 1],
                            outputRange: ['#0ff', '#f0f']
                          }),
                          textShadowColor: itemAnim.interpolate({
                            inputRange: [0, 1],
                            outputRange: ['#0ff', '#f0f']
                          }),
                          textShadowRadius: 10,
                          fontSize: 16,
                          letterSpacing: 1
                        }}
                      >
                        VIEW DETAILS
                      </Animated.Text>
                    </View>
                  </Animated.View>
                </TouchableOpacity>
              </LinearGradient>
            </Animated.View>
          );
        }}
      />

      {/* Modal with animations */}
      <Modal
        visible={modalVisible}
        animationType="none" // We'll handle our own animation
        transparent={true}
        onRequestClose={() => setModalVisible(false)}
      >
        <View className="flex-1 justify-end bg-black/90">
          <Animated.View style={[modalSlideStyle, { borderTopLeftRadius: 30, borderTopRightRadius: 30, overflow: 'hidden' }]}>
            <Animated.View
              style={{
                backgroundColor: '#000',
                borderTopWidth: 2,
                borderLeftWidth: 2,
                borderRightWidth: 2,
                borderTopLeftRadius: 30,
                borderTopRightRadius: 30,
                borderColor: glowAnim.interpolate({
                  inputRange: [0, 1],
                  outputRange: ['rgba(6, 182, 212, 0.8)', 'rgba(168, 85, 247, 0.8)']
                }),
                shadowColor: glowAnim.interpolate({
                  inputRange: [0, 1],
                  outputRange: ['#0ff', '#f0f']
                }),
                shadowOpacity: 0.8,
                shadowRadius: 15,
              }}
            >
              <View className="w-16 h-1 bg-gray-600 rounded-full mx-auto my-3" />
              
              <Animated.Text
                style={{
                  fontSize: 24,
                  fontWeight: 'bold',
                  textAlign: 'center',
                  marginBottom: 20,
                  marginTop: 10,
                  color: glowAnim.interpolate({
                    inputRange: [0, 1],
                    outputRange: ['#0ff', '#f0f']
                  }),
                  textShadowColor: glowAnim.interpolate({
                    inputRange: [0, 1],
                    outputRange: ['#0ff', '#f0f']
                  }),
                  textShadowRadius: 15,
                }}
              >
                Order Details
              </Animated.Text>
              
              {detailsLoading ? (
                <View className="justify-center items-center py-20">
                  <ActivityIndicator size="large" color="#0ff" />
                  <Animated.Text
                    style={{
                      marginTop: 20,
                      color: glowAnim.interpolate({
                        inputRange: [0, 1],
                        outputRange: ['#0ff', '#f0f']
                      }),
                      textShadowColor: glowAnim.interpolate({
                        inputRange: [0, 1],
                        outputRange: ['#0ff', '#f0f']
                      }),
                      textShadowRadius: 10,
                      fontSize: 18
                    }}
                  >
                    Loading details...
                  </Animated.Text>
                </View>
              ) : (
                <ScrollView className="max-h-[60%] px-5">
                  {orderDetails.map((food, index) => {
                    // Use pre-created animation for this food item or fallback
                    const foodAnim = foodAnims[index] || glowAnim;
                    
                    return (
                      <Animated.View
                        key={food.id}
                        style={{
                          opacity: foodAnim,
                          transform: [
                            { translateX: foodAnim.interpolate({
                                inputRange: [0, 1],
                                outputRange: [-20, 0]
                              }) 
                            }
                          ],
                          marginBottom: 20,
                          borderBottomWidth: 1,
                          borderBottomColor: 'rgba(75, 85, 99, 0.5)',
                          paddingBottom: 15,
                          flexDirection: 'row'
                        }}
                      >
                        <Animated.View
                          style={{
                            borderWidth: 2,
                            borderColor: glowAnim.interpolate({
                              inputRange: [0, 1],
                              outputRange: ['rgba(6, 182, 212, 0.7)', 'rgba(168, 85, 247, 0.7)']
                            }),
                            borderRadius: 15,
                            overflow: 'hidden',
                            marginRight: 12,
                            shadowColor: glowAnim.interpolate({
                              inputRange: [0, 1],
                              outputRange: ['#0ff', '#f0f']
                            }),
                            shadowOpacity: 0.7,
                            shadowRadius: 10
                          }}
                        >
                          <Image
                            source={{ uri: food.food_image }}
                            className="w-24 h-24"
                          />
                        </Animated.View>
                        <View className="flex-1">
                          <Text className="text-xl font-bold text-white mb-1">
                            {food.food_name}
                          </Text>
                          <Text className="text-gray-400 text-sm mb-2">
                            {food.food_restaurant_name}
                          </Text>
                          <View className="flex-row items-center mb-2">
                            <Animated.View
                              style={{
                                backgroundColor: 'rgba(0,0,0,0.7)',
                                borderRadius: 20,
                                paddingHorizontal: 10,
                                paddingVertical: 4,
                                marginRight: 10,
                                borderWidth: 1,
                                borderColor: glowAnim.interpolate({
                                  inputRange: [0, 1],
                                  outputRange: ['rgba(6, 182, 212, 0.7)', 'rgba(168, 85, 247, 0.7)']
                                }),
                              }}
                            >
                              <Animated.Text
                                style={{
                                  color: glowAnim.interpolate({
                                    inputRange: [0, 1],
                                    outputRange: ['#0ff', '#f0f']
                                  }),
                                  fontSize: 12,
                                  fontWeight: 'bold'
                                }}
                              >
                                {food.food_category}
                              </Animated.Text>
                            </Animated.View>
                            <Text className="text-gray-300 text-sm">
                              Qty: {food.food_quantity}
                            </Text>
                          </View>
                          <Animated.Text
                            style={{
                              fontSize: 20,
                              fontWeight: 'bold',
                              color: glowAnim.interpolate({
                                inputRange: [0, 1],
                                outputRange: ['#0ff', '#f0f']
                              }),
                              textShadowColor: glowAnim.interpolate({
                                inputRange: [0, 1],
                                outputRange: ['rgba(6, 182, 212, 0.7)', 'rgba(168, 85, 247, 0.7)']
                              }),
                              textShadowRadius: 8
                            }}
                          >
                            ₹{(food.food_quantity * food.food_price).toFixed(2)}
                          </Animated.Text>
                        </View>
                      </Animated.View>
                    );
                  })}
                </ScrollView>
              )}

              <View className="p-5 border-t border-gray-800 mt-2">
                <TouchableOpacity
                  onPress={() => setModalVisible(false)}
                  className="overflow-hidden"
                >
                  <Animated.View
                    style={{
                      borderRadius: 15,
                      padding: 1,
                      backgroundColor: glowAnim.interpolate({
                        inputRange: [0, 0.5, 1],
                        outputRange: ['rgba(6, 182, 212, 0.8)', 'rgba(109, 40, 217, 0.8)', 'rgba(168, 85, 247, 0.8)']
                      }),
                      shadowColor: glowAnim.interpolate({
                        inputRange: [0, 1],
                        outputRange: ['#0ff', '#f0f']
                      }),
                      shadowOpacity: 0.8,
                      shadowRadius: 15,
                    }}
                  >
                    <View className="bg-black rounded-xl py-4">
                      <Animated.Text
                        style={{
                          textAlign: 'center',
                          fontWeight: 'bold',
                          fontSize: 18,
                          color: glowAnim.interpolate({
                            inputRange: [0, 1],
                            outputRange: ['#0ff', '#f0f']
                          }),
                          textShadowColor: glowAnim.interpolate({
                            inputRange: [0, 1],
                            outputRange: ['#0ff', '#f0f']
                          }),
                          textShadowRadius: 8,
                          letterSpacing: 2
                        }}
                      >
                        CLOSE
                      </Animated.Text>
                    </View>
                  </Animated.View>
                </TouchableOpacity>
              </View>
            </Animated.View>
          </Animated.View>
        </View>
      </Modal>
    </View>
  );
}
