import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, FlatList, TouchableOpacity } from 'react-native';
import { Check } from 'lucide-react-native';
import { COLORS } from '../../theme/colors';
import CustomButton from '../../components/CustomButton';
import CustomInput from '../../components/CustomInput';
import { useAppContext } from '../../context/AppContext';

const CreateGroupScreen = ({ navigation }) => {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [selectedPlayers, setSelectedPlayers] = useState([]);
  const { players, createGroup } = useAppContext();

  const togglePlayer = (id) => {
    if (selectedPlayers.includes(id)) {
      setSelectedPlayers(selectedPlayers.filter(p => p !== id));
    } else {
      setSelectedPlayers([...selectedPlayers, id]);
    }
  };

  const handleCreateGroup = () => {
    if (name && description) {
      createGroup({
        name,
        description,
        playerIds: selectedPlayers,
      });
      navigation.goBack();
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.form}>
        <CustomInput
          label="Group Name"
          placeholder="e.g. Sunday Warriors"
          value={name}
          onChangeText={setName}
        />
        <CustomInput
          label="Description"
          placeholder="Match timings and location"
          value={description}
          onChangeText={setDescription}
        />

        <Text style={styles.label}>Add Players</Text>
        <View style={styles.playerList}>
          {players.map(player => (
            <TouchableOpacity
              key={player.id}
              style={[
                styles.playerChip,
                selectedPlayers.includes(player.id) && styles.playerChipSelected
              ]}
              onPress={() => togglePlayer(player.id)}
            >
              <Text style={[
                styles.chipText,
                selectedPlayers.includes(player.id) && styles.chipTextSelected
              ]}>
                {player.name}
              </Text>
              {selectedPlayers.includes(player.id) && (
                <Check color={COLORS.white} size={14} style={{ marginLeft: 4 }} />
              )}
            </TouchableOpacity>
          ))}
        </View>

        <CustomButton
          title="Create Group"
          onPress={handleCreateGroup}
          style={{ marginTop: 20 }}
        />
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  form: {
    padding: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.text,
    marginTop: 10,
    marginBottom: 10,
    marginLeft: 4,
  },
  playerList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  playerChip: {
    backgroundColor: COLORS.surface,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 8,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: COLORS.lightGray,
    flexDirection: 'row',
    alignItems: 'center',
  },
  playerChipSelected: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  chipText: {
    fontSize: 14,
    color: COLORS.text,
  },
  chipTextSelected: {
    color: COLORS.white,
    fontWeight: '600',
  },
});

export default CreateGroupScreen;
