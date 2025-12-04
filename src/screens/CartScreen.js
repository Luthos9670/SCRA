// src/screens/CartScreen.js
// Shopping Cart Screen

import React from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import {
  selectCartItems,
  selectCartTotalAmount,
  selectCartTotalQuantity,
  selectIsCartEmpty,
  clearCart,
} from '../store/cartSlice';
import CartItem from '../components/CartItem';

const CartScreen = () => {
  // ============================
  // REDUX HOOKS
  // ============================
  const dispatch = useDispatch();
  const items = useSelector(selectCartItems);
  const totalAmount = useSelector(selectCartTotalAmount);
  const totalQuantity = useSelector(selectCartTotalQuantity);
  const isEmpty = useSelector(selectIsCartEmpty);

  // ============================
  // EVENT HANDLERS
  // ============================
  const handleClearCart = () => {
    if (isEmpty) {
      return;
    }

    Alert.alert(
      'Clear Cart',
      'Are you sure you want to remove all items from the cart?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Yes, clear',
          style: 'destructive',
          onPress: () => dispatch(clearCart()),
        },
      ]
    );
  };

  const handleCheckout = () => {
    if (isEmpty) {
      Alert.alert('Checkout', 'Your cart is empty.');
      return;
    }

    Alert.alert(
      'Checkout',
      `You have ${totalQuantity} item(s) with a total of $${totalAmount.toFixed(
        2
      )}.`,
      [{ text: 'OK' }]
    );
  };

  // ============================
  // RENDER EMPTY STATE
  // ============================
  if (isEmpty) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>Your cart is empty.</Text>
      </View>
    );
  }

  // ============================
  // RENDER CART
  // ============================
  return (
    <View style={styles.container}>
      {/* Cart items list */}
      <FlatList
        data={items}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => <CartItem item={item} />}
        contentContainerStyle={styles.listContent}
      />

      {/* Summary + actions */}
      <View style={styles.footer}>
        <View>
          <Text style={styles.summaryText}>Items: {totalQuantity}</Text>
          <Text style={styles.summaryText}>
            Total: ${totalAmount.toFixed(2)}
          </Text>
        </View>

        <View style={styles.footerButtons}>
          <TouchableOpacity style={styles.clearButton} onPress={handleClearCart}>
            <Text style={styles.buttonText}>Clear Cart</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.checkoutButton}
            onPress={handleCheckout}
          >
            <Text style={styles.buttonText}>Checkout</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

// ============================
// STYLES
// ============================
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
  },
  emptyText: {
    fontSize: 18,
    color: '#666',
  },
  listContent: {
    paddingVertical: 8,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
    backgroundColor: 'white',
  },
  summaryText: {
    fontSize: 16,
    fontWeight: '600',
  },
  footerButtons: {
    flexDirection: 'row',
  },
  clearButton: {
    backgroundColor: '#e74c3c',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 4,
    marginRight: 8,
  },
  checkoutButton: {
    backgroundColor: '#3498db',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 4,
  },
  buttonText: {
    color: 'white',
    fontWeight: '600',
  },
});

export default CartScreen;
