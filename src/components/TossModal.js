import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Modal, TouchableOpacity, Animated, Easing } from 'react-native';
import { Trophy } from 'lucide-react-native';
import { COLORS } from '../theme/colors';

const TossModal = ({ visible, onClose, onResult }) => {
  const [spinValue] = useState(new Animated.Value(0));
  const [result, setResult] = useState(null);
  const [flipping, setFlipping] = useState(false);

  const flipCoin = () => {
    setFlipping(true);
    setResult(null);
    spinValue.setValue(0);

    const randomResult = Math.random() > 0.5 ? 'Heads' : 'Tails';
    
    Animated.timing(spinValue, {
      toValue: 10,
      duration: 2000,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    }).start(() => {
      setFlipping(false);
      setResult(randomResult);
      if (onResult) onResult(randomResult);
    });
  };

  const spin = spinValue.interpolate({
    inputRange: [0, 10],
    outputRange: ['0deg', '3600deg']
  });

  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={styles.overlay}>
        <View style={styles.modalContent}>
          <Text style={styles.title}>Match Toss</Text>
          
          <View style={styles.coinContainer}>
            <Animated.View style={[styles.coin, { transform: [{ rotateY: spin }] }]}>
              <View style={styles.coinFace}>
                <Text style={styles.coinText}>{result ? result[0] : '?'}</Text>
              </View>
            </Animated.View>
          </View>

          {result ? (
            <View style={styles.resultContainer}>
              <Trophy color={COLORS.accent} size={32} />
              <Text style={styles.resultText}>{result}!</Text>
              <TouchableOpacity style={styles.doneBtn} onPress={onClose}>
                <Text style={styles.doneBtnText}>Continue</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <TouchableOpacity 
              style={[styles.flipBtn, flipping && styles.disabledBtn]} 
              onPress={flipCoin}
              disabled={flipping}
            >
              <Text style={styles.flipBtnText}>{flipping ? 'Flipping...' : 'Tap to Flip'}</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.7)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: COLORS.white,
    width: '85%',
    borderRadius: 24,
    padding: 30,
    alignItems: 'center',
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
    color: COLORS.primary,
    marginBottom: 30,
  },
  coinContainer: {
    width: 120,
    height: 120,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 40,
  },
  coin: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: COLORS.accent,
    borderWidth: 5,
    borderColor: '#D4AF37', // Gold border
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
  },
  coinFace: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  coinText: {
    fontSize: 40,
    fontWeight: '900',
    color: COLORS.primary,
  },
  flipBtn: {
    backgroundColor: COLORS.primary,
    paddingVertical: 14,
    paddingHorizontal: 40,
    borderRadius: 30,
  },
  disabledBtn: {
    opacity: 0.6,
  },
  flipBtnText: {
    color: COLORS.white,
    fontSize: 18,
    fontWeight: '700',
  },
  resultContainer: {
    alignItems: 'center',
  },
  resultText: {
    fontSize: 28,
    fontWeight: '900',
    color: COLORS.primary,
    marginVertical: 10,
  },
  doneBtn: {
    marginTop: 10,
    paddingVertical: 10,
    paddingHorizontal: 20,
  },
  doneBtnText: {
    color: COLORS.secondary,
    fontSize: 16,
    fontWeight: '700',
  },
});

export default TossModal;
