import React from 'react';
import { View, Text, StyleSheet, Modal, TouchableOpacity, TouchableWithoutFeedback } from 'react-native';
import { BarChart2, UserPlus, Image as ImageIcon, X } from 'lucide-react-native';
import { COLORS } from '../theme/colors';

const PlusMenuModal = ({ visible, onClose, onAction }) => {
  const actions = [
    { id: 'poll', label: 'Create Poll', icon: BarChart2, color: '#FF9500' },
    { id: 'contact', label: 'Share Contact', icon: UserPlus, color: '#5856D6' },
    { id: 'image', label: 'Send Image', icon: ImageIcon, color: '#FF2D55' },
  ];

  return (
    <Modal visible={visible} transparent animationType="slide">
      <TouchableWithoutFeedback onPress={onClose}>
        <View style={styles.overlay}>
          <TouchableWithoutFeedback>
            <View style={styles.menuContainer}>
              <View style={styles.header}>
                <Text style={styles.title}>Add to Group</Text>
                <TouchableOpacity onPress={onClose}>
                  <X color={COLORS.textSecondary} size={24} />
                </TouchableOpacity>
              </View>
              
              <View style={styles.actionsGrid}>
                {actions.map((action) => (
                  <TouchableOpacity 
                    key={action.id} 
                    style={styles.actionItem}
                    onPress={() => {
                        onAction(action.id);
                        onClose();
                    }}
                  >
                    <View style={[styles.iconBox, { backgroundColor: action.color + '20' }]}>
                      <action.icon color={action.color} size={28} />
                    </View>
                    <Text style={styles.actionLabel}>{action.label}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          </TouchableWithoutFeedback>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  menuContainer: {
    backgroundColor: COLORS.white,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 24,
    paddingBottom: 40,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: COLORS.text,
  },
  actionsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  actionItem: {
    alignItems: 'center',
    width: 80,
  },
  iconBox: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  actionLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.text,
    textAlign: 'center',
  },
});

export default PlusMenuModal;
