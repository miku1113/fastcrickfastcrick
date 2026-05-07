import { View, Text, StyleSheet, ScrollView, TouchableOpacity, FlatList, TextInput } from 'react-native';
import { Users, UserCheck, ShieldCheck, ChevronRight, PlusCircle, Trash2, UserPlus, CheckCircle } from 'lucide-react-native';
import { COLORS } from '../../theme/colors';
import CustomButton from '../../components/CustomButton';
import { useAppContext } from '../../context/AppContext';

const TeamGenerationScreen = ({ navigation, route }) => {
  const { group } = route.params;
  const { players } = useAppContext();
  const [step, setStep] = useState('participants'); // 'participants', 'mode', 'captains'
  const [mode, setMode] = useState(null); // 'random', 'captains'
  const [selectedPlayers, setSelectedPlayers] = useState(group.playerIds);
  const [guests, setGuests] = useState([]);
  const [guestName, setGuestName] = useState('');
  const [guestPhone, setGuestPhone] = useState('');
  const [selectedCaptains, setSelectedCaptains] = useState([]);

  const groupPlayers = players.filter(p => group.playerIds.includes(p.id));
  const activeParticipants = [
    ...groupPlayers.filter(p => selectedPlayers.includes(p.id)).map(p => ({ id: p.id, name: p.name, type: 'member' })),
    ...guests.map(g => ({ id: g.id, name: g.name, type: 'guest' }))
  ];

  const handleRandomGeneration = () => {
    const shuffled = [...activeParticipants].sort(() => 0.5 - Math.random());
    const half = Math.ceil(shuffled.length / 2);
    const result = {
      teamA: shuffled.slice(0, half).map(p => p.name),
      teamB: shuffled.slice(half).map(p => p.name)
    };
    navigation.navigate('GroupDetails', { group, generatedTeams: result });
  };

  const togglePlayer = (pId) => {
    if (selectedPlayers.includes(pId)) {
      setSelectedPlayers(selectedPlayers.filter(id => id !== pId));
    } else {
      setSelectedPlayers([...selectedPlayers, pId]);
    }
  };

  const addGuest = () => {
    if (guestName) {
      setGuests([...guests, { id: `guest-${Date.now()}`, name: guestName, phone: guestPhone }]);
      setGuestName('');
      setGuestPhone('');
    }
  };

  const removeGuest = (gId) => {
    setGuests(guests.filter(g => g.id !== gId));
  };

  const toggleCaptain = (pId) => {
    if (selectedCaptains.includes(pId)) {
      setSelectedCaptains(selectedCaptains.filter(id => id !== pId));
    } else if (selectedCaptains.length < 2) {
      setSelectedCaptains([...selectedCaptains, pId]);
    }
  };

  const handleCaptainGeneration = () => {
    if (selectedCaptains.length === 2) {
      const caps = activeParticipants.filter(p => selectedCaptains.includes(p.id)).map(p => p.name);
      const others = activeParticipants.filter(p => !selectedCaptains.includes(p.id)).map(p => p.name);
      
      const half = Math.ceil(others.length / 2);
      const result = {
        teamA: [caps[0], ...others.slice(0, half)],
        teamB: [caps[1], ...others.slice(half)]
      };
      navigation.navigate('GroupDetails', { group, generatedTeams: result });
    }
  };

  return (
    <View style={styles.container}>
      {step === 'participants' ? (
        <ScrollView style={styles.selectionView} showsVerticalScrollIndicator={false}>
          <Text style={styles.selectionTitle}>Who is playing?</Text>
          <Text style={styles.selectionSub}>Select members and add guests.</Text>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Group Members ({groupPlayers.length})</Text>
            {groupPlayers.map(p => (
              <TouchableOpacity 
                key={p.id} 
                style={[styles.participantItem, selectedPlayers.includes(p.id) && styles.selectedParticipant]}
                onPress={() => togglePlayer(p.id)}
              >
                <View style={styles.participantInfo}>
                  <Text style={[styles.participantName, selectedPlayers.includes(p.id) && styles.selectedText]}>{p.name}</Text>
                  <Text style={[styles.participantPhone, selectedPlayers.includes(p.id) && styles.selectedSubText]}>{p.phoneNumber}</Text>
                </View>
                {selectedPlayers.includes(p.id) ? (
                  <CheckCircle color={COLORS.white} size={22} />
                ) : (
                  <View style={styles.checkbox} />
                )}
              </TouchableOpacity>
            ))}
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Add Guests</Text>
            <View style={styles.guestForm}>
              <TextInput 
                style={styles.guestInput} 
                placeholder="Guest Name" 
                value={guestName}
                onChangeText={setGuestName}
              />
              <TextInput 
                style={styles.guestInput} 
                placeholder="Phone (Optional)" 
                value={guestPhone}
                onChangeText={setGuestPhone}
                keyboardType="phone-pad"
              />
              <TouchableOpacity style={styles.addGuestBtn} onPress={addGuest}>
                <PlusCircle color={COLORS.primary} size={32} />
              </TouchableOpacity>
            </View>

            {guests.map(g => (
              <View key={g.id} style={styles.guestItem}>
                <View style={styles.participantInfo}>
                  <Text style={styles.participantName}>{g.name} (Guest)</Text>
                  {g.phone ? <Text style={styles.participantPhone}>{g.phone}</Text> : null}
                </View>
                <TouchableOpacity onPress={() => removeGuest(g.id)}>
                  <Trash2 color="#FF3B30" size={20} />
                </TouchableOpacity>
              </View>
            ))}
          </View>

          <View style={{ marginBottom: 40 }}>
            <CustomButton 
              title={`Proceed with ${activeParticipants.length} Players`} 
              onPress={() => setStep('mode')}
              disabled={activeParticipants.length < 2}
              style={activeParticipants.length < 2 && { opacity: 0.5 }}
            />
          </View>
        </ScrollView>
      ) : step === 'mode' ? (
        <View style={styles.modeSelection}>
          <Text style={styles.title}>How do you want to form teams?</Text>
          
          <TouchableOpacity style={styles.modeCard} onPress={() => { setMode('random'); setStep('random'); }}>
            <View style={[styles.iconBox, { backgroundColor: COLORS.secondary + '20' }]}>
              <Users color={COLORS.secondary} size={32} />
            </View>
            <View style={styles.modeInfo}>
              <Text style={styles.modeTitle}>Random Generation</Text>
              <Text style={styles.modeDesc}>Fairly split all {activeParticipants.length} players into two teams.</Text>
            </View>
            <ChevronRight color={COLORS.gray} />
          </TouchableOpacity>

          <TouchableOpacity style={styles.modeCard} onPress={() => { setMode('captains'); setStep('captains'); }}>
            <View style={[styles.iconBox, { backgroundColor: COLORS.primary + '20' }]}>
              <ShieldCheck color={COLORS.primary} size={32} />
            </View>
            <View style={styles.modeInfo}>
              <Text style={styles.modeTitle}>Select Captains</Text>
              <Text style={styles.modeDesc}>Pick 2 leaders to form teams around them.</Text>
            </View>
            <ChevronRight color={COLORS.gray} />
          </TouchableOpacity>

          <TouchableOpacity style={styles.backBtn} onPress={() => setStep('participants')}>
            <Text style={styles.backBtnText}>Change Players</Text>
          </TouchableOpacity>
        </View>
      ) : step === 'captains' ? (
        <View style={styles.selectionView}>
          <Text style={styles.selectionTitle}>Select 2 Captains</Text>
          <Text style={styles.selectionSub}>Pick the players who will lead the teams.</Text>
          
          <FlatList
            data={activeParticipants}
            keyExtractor={p => p.id}
            renderItem={({ item }) => (
              <TouchableOpacity 
                style={[styles.playerItem, selectedCaptains.includes(item.id) && styles.selectedPlayer]}
                onPress={() => toggleCaptain(item.id)}
              >
                <Text style={[styles.playerName, selectedCaptains.includes(item.id) && styles.selectedPlayerText]}>
                  {item.name} {item.type === 'guest' && '(Guest)'}
                </Text>
                {selectedCaptains.includes(item.id) && <UserCheck color={COLORS.white} size={20} />}
              </TouchableOpacity>
            )}
            style={styles.playerList}
          />

          <CustomButton 
            title="Confirm Captains" 
            onPress={handleCaptainGeneration}
            disabled={selectedCaptains.length !== 2}
            style={selectedCaptains.length !== 2 && { opacity: 0.5 }}
          />
          <TouchableOpacity style={styles.backBtn} onPress={() => setStep('mode')}>
            <Text style={styles.backBtnText}>Go Back</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <View style={styles.selectionView}>
          <Text style={styles.selectionTitle}>Random Generation</Text>
          <Text style={styles.selectionSub}>Splitting {activeParticipants.length} players into two balanced teams.</Text>
          
          <View style={styles.illustrationBox}>
             <Users color={COLORS.secondary} size={80} />
          </View>

          <CustomButton title="Generate Now" onPress={handleRandomGeneration} />
          <TouchableOpacity style={styles.backBtn} onPress={() => setStep('mode')}>
            <Text style={styles.backBtnText}>Go Back</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    padding: 20,
  },
  modeSelection: {
    flex: 1,
    justifyContent: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: COLORS.black,
    marginBottom: 30,
    textAlign: 'center',
  },
  modeCard: {
    backgroundColor: COLORS.white,
    padding: 20,
    borderRadius: 20,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    elevation: 3,
  },
  iconBox: {
    width: 60,
    height: 60,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modeInfo: {
    flex: 1,
    marginLeft: 16,
    marginRight: 8,
  },
  modeTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.text,
  },
  modeDesc: {
    fontSize: 14,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  selectionView: {
    flex: 1,
    paddingTop: 40,
  },
  selectionTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: COLORS.black,
  },
  selectionSub: {
    fontSize: 16,
    color: COLORS.textSecondary,
    marginTop: 4,
    marginBottom: 30,
  },
  playerList: {
    marginBottom: 20,
  },
  playerItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    padding: 16,
    borderRadius: 12,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: COLORS.lightGray,
  },
  selectedPlayer: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  playerName: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.text,
  },
  selectedPlayerText: {
    color: COLORS.white,
  },
  backBtn: {
    alignItems: 'center',
    padding: 15,
  },
  backBtnText: {
    color: COLORS.textSecondary,
    fontSize: 15,
    fontWeight: '600',
  },
  illustrationBox: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.textSecondary,
    marginBottom: 12,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  participantItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    padding: 12,
    borderRadius: 12,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: COLORS.lightGray,
  },
  selectedParticipant: {
    backgroundColor: COLORS.secondary,
    borderColor: COLORS.secondary,
  },
  participantInfo: {
    flex: 1,
  },
  participantName: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.text,
  },
  participantPhone: {
    fontSize: 12,
    color: COLORS.textSecondary,
  },
  selectedText: {
    color: COLORS.white,
  },
  selectedSubText: {
    color: 'rgba(255,255,255,0.7)',
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: COLORS.lightGray,
  },
  guestForm: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  guestInput: {
    flex: 1,
    backgroundColor: COLORS.white,
    borderRadius: 10,
    padding: 10,
    marginRight: 8,
    borderWidth: 1,
    borderColor: COLORS.lightGray,
  },
  addGuestBtn: {
    padding: 4,
  },
  guestItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 149, 0, 0.1)', // Light orange for guests
    padding: 12,
    borderRadius: 12,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: 'rgba(255, 149, 0, 0.3)',
  },
});

export default TeamGenerationScreen;
