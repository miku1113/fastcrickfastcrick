import React, { useState } from 'react';
import { View, Text, StyleSheet, Modal, TextInput, TouchableOpacity } from 'react-native';
import { BarChart2, X } from 'lucide-react-native';
import { COLORS } from '../theme/colors';

const CreatePollModal = ({ visible, onClose, onCreate }) => {
  const [question, setQuestion] = useState('');
  const [option1, setOption1] = useState('');
  const [option2, setOption2] = useState('');

  const handleSubmit = () => {
    if (question && option1 && option2) {
      onCreate({
        question,
        options: [
          { id: '1', text: option1, votes: 0 },
          { id: '2', text: option2, votes: 0 },
        ]
      });
      setQuestion('');
      setOption1('');
      setOption2('');
      onClose();
    }
  };

  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={styles.overlay}>
        <View style={styles.modalContent}>
          <View style={styles.header}>
            <Text style={styles.title}>New Poll</Text>
            <TouchableOpacity onPress={onClose}>
              <X color={COLORS.textSecondary} size={24} />
            </TouchableOpacity>
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>Question</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g., Who is coming on Sunday?"
              value={question}
              onChangeText={setQuestion}
            />
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>Option 1</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g., Yes"
              value={option1}
              onChangeText={setOption1}
            />
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>Option 2</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g., No"
              value={option2}
              onChangeText={setOption2}
            />
          </View>

          <TouchableOpacity 
            style={[styles.submitBtn, (!question || !option1 || !option2) && styles.disabledBtn]} 
            onPress={handleSubmit}
            disabled={!question || !option1 || !option2}
          >
            <BarChart2 color={COLORS.white} size={20} />
            <Text style={styles.submitBtnText}>Create Poll</Text>
          </TouchableOpacity>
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
    width: '90%',
    borderRadius: 24,
    padding: 24,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
    color: COLORS.primary,
  },
  inputContainer: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 8,
  },
  input: {
    backgroundColor: COLORS.background,
    borderRadius: 12,
    padding: 12,
    fontSize: 16,
    color: COLORS.text,
    borderWidth: 1,
    borderColor: COLORS.lightGray,
  },
  submitBtn: {
    backgroundColor: COLORS.primary,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    marginTop: 10,
  },
  disabledBtn: {
    opacity: 0.5,
  },
  submitBtnText: {
    color: COLORS.white,
    fontSize: 18,
    fontWeight: '700',
    marginLeft: 10,
  },
});

export default CreatePollModal;
