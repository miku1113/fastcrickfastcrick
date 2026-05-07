import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image } from 'react-native';
import { User, Trophy, Zap, Target } from 'lucide-react-native';
import { COLORS } from '../../theme/colors';

const PlayerProfileScreen = ({ route }) => {
  const { player } = route.params;

  const StatCard = ({ icon: Icon, label, value, color }) => (
    <View style={styles.statCard}>
      <View style={[styles.statIconContainer, { backgroundColor: color + '20' }]}>
        <Icon color={color} size={24} />
      </View>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.avatarContainer}>
          <User color={COLORS.white} size={60} />
        </View>
        <Text style={styles.playerName}>{player.name}</Text>
        <Text style={styles.playerPhone}>{player.phoneNumber}</Text>
      </View>

      <View style={styles.statsContainer}>
        <Text style={styles.sectionTitle}>Performance Stats</Text>
        <View style={styles.statsGrid}>
          <StatCard 
            icon={Trophy} 
            label="Matches" 
            value={player.stats?.matches || 0} 
            color={COLORS.primary} 
          />
          <StatCard 
            icon={Zap} 
            label="Runs" 
            value={player.stats?.runs || 0} 
            color={COLORS.secondary} 
          />
          <StatCard 
            icon={Target} 
            label="Wickets" 
            value={player.stats?.wickets || 0} 
            color={COLORS.accent} 
          />
        </View>

        <View style={styles.extraStats}>
          <View style={styles.extraStatItem}>
            <Text style={styles.extraStatLabel}>Batting Avg</Text>
            <Text style={styles.extraStatValue}>{player.stats?.avg || '0.0'}</Text>
          </View>
          <View style={styles.extraStatItem}>
            <Text style={styles.extraStatLabel}>Strike Rate</Text>
            <Text style={styles.extraStatValue}>{player.stats?.strikeRate || '0.0'}</Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    alignItems: 'center',
    paddingVertical: 40,
    backgroundColor: COLORS.surface,
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  avatarContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  playerName: {
    fontSize: 26,
    fontWeight: '800',
    color: COLORS.text,
  },
  playerPhone: {
    fontSize: 16,
    color: COLORS.textSecondary,
    marginTop: 4,
  },
  statsContainer: {
    padding: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 20,
  },
  statsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  statCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 20,
    padding: 16,
    width: '30%',
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
  statIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  statValue: {
    fontSize: 18,
    fontWeight: '800',
    color: COLORS.text,
  },
  statLabel: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginTop: 2,
    fontWeight: '600',
  },
  extraStats: {
    backgroundColor: COLORS.surface,
    borderRadius: 20,
    padding: 20,
    flexDirection: 'row',
    justifyContent: 'space-around',
    elevation: 2,
  },
  extraStatItem: {
    alignItems: 'center',
  },
  extraStatLabel: {
    fontSize: 14,
    color: COLORS.textSecondary,
    marginBottom: 4,
  },
  extraStatValue: {
    fontSize: 20,
    fontWeight: '700',
    color: COLORS.primary,
  },
});

export default PlayerProfileScreen;
