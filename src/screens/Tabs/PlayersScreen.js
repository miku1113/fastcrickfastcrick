import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { User, Trophy } from 'lucide-react-native';
import { COLORS } from '../../theme/colors';
import { useAppContext } from '../../context/AppContext';
import SearchBar from '../../components/SearchBar';

const PlayersScreen = ({ navigation }) => {
  const { players } = useAppContext();
  const [searchQuery, setSearchQuery] = useState('');

  const filteredPlayers = players.filter(player => 
    player.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    player.phoneNumber.includes(searchQuery)
  );

  const renderPlayerItem = ({ item }) => (
    <TouchableOpacity 
      style={styles.playerCard}
      onPress={() => navigation.navigate('PlayerProfile', { player: item })}
    >
      <View style={styles.avatar}>
        <User color={COLORS.white} size={24} />
      </View>
      <View style={styles.playerInfo}>
        <Text style={styles.playerName}>{item.name}</Text>
        <Text style={styles.playerPhone}>{item.phoneNumber}</Text>
      </View>
      <Trophy color={COLORS.accent} size={20} />
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <SearchBar 
        value={searchQuery}
        onChangeText={setSearchQuery}
        onClear={() => setSearchQuery('')}
        placeholder="Search players by name or phone..."
      />

      <Text style={styles.sectionTitle}>Available Players</Text>
      
      {filteredPlayers.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>No players found.</Text>
        </View>
      ) : (
        <FlatList
          data={filteredPlayers}
          renderItem={renderPlayerItem}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: COLORS.text,
    padding: 16,
    paddingBottom: 8,
  },
  listContent: {
    padding: 16,
    paddingTop: 8,
  },
  playerCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 12,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
    elevation: 1,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: COLORS.secondary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  playerInfo: {
    marginLeft: 12,
    flex: 1,
  },
  playerName: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.text,
  },
  playerPhone: {
    fontSize: 14,
    color: COLORS.textSecondary,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 100,
  },
  emptyText: {
    fontSize: 16,
    color: COLORS.textSecondary,
  },
});

export default PlayersScreen;
