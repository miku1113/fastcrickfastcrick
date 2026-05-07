import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { User, LogOut, ChevronRight, Settings, Bell, Shield } from 'lucide-react-native';
import { COLORS } from '../../theme/colors';
import { useAuth } from '../../context/AuthContext';

const ProfileScreen = () => {
  const { user, logout } = useAuth();

  const MenuItem = ({ icon: Icon, title, onPress }) => (
    <TouchableOpacity style={styles.menuItem} onPress={onPress}>
      <Icon color={COLORS.primary} size={22} />
      <Text style={styles.menuText}>{title}</Text>
      <ChevronRight color={COLORS.gray} size={20} />
    </TouchableOpacity>
  );

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.profileImage}>
          <User color={COLORS.white} size={50} />
        </View>
        <Text style={styles.userName}>{user?.name || 'Player'}</Text>
        <Text style={styles.userPhone}>{user?.phoneNumber}</Text>
      </View>

      <View style={styles.menuContainer}>
        <MenuItem icon={Settings} title="Account Settings" />
        <MenuItem icon={Bell} title="Notifications" />
        <MenuItem icon={Shield} title="Privacy Policy" />
        
        <TouchableOpacity style={[styles.menuItem, styles.logoutItem]} onPress={logout}>
          <LogOut color={COLORS.error} size={22} />
          <Text style={[styles.menuText, { color: COLORS.error }]}>Log Out</Text>
        </TouchableOpacity>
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
    paddingVertical: 30,
    backgroundColor: COLORS.surface,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    elevation: 4,
  },
  profileImage: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  userName: {
    fontSize: 22,
    fontWeight: '700',
    color: COLORS.text,
  },
  userPhone: {
    fontSize: 16,
    color: COLORS.textSecondary,
    marginTop: 4,
  },
  menuContainer: {
    padding: 20,
    marginTop: 10,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    elevation: 1,
  },
  menuText: {
    flex: 1,
    marginLeft: 16,
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.text,
  },
  logoutItem: {
    marginTop: 20,
    borderWidth: 1,
    borderColor: '#FF000020',
  },
});

export default ProfileScreen;
