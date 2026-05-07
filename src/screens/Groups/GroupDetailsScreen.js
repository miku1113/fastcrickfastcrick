import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, FlatList, TextInput, Image } from 'react-native';
import { Send, PlusCircle, Users, Trophy, MessageSquare, BarChart2 } from 'lucide-react-native';
import { COLORS } from '../../theme/colors';
import CustomButton from '../../components/CustomButton';
import TossModal from '../../components/TossModal';
import PlusMenuModal from '../../components/PlusMenuModal';
import CreatePollModal from '../../components/CreatePollModal';

const GroupDetailsScreen = ({ route, navigation }) => {
  const { group } = route.params;
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([
    { id: '1', sender: 'Rohit', text: 'Hey guys, ready for Sunday?', type: 'text', time: '10:00 AM' },
    { 
      id: '2', 
      type: 'poll', 
      question: 'Who is coming to play on Sunday?', 
      options: [
        { id: '1', text: 'Coming', votes: 12 },
        { id: '2', text: 'Not Coming', votes: 2 }
      ],
      closed: false,
      time: '10:05 AM'
    }
  ]);
  const [step, setStep] = useState('poll'); // poll, teams, toss
  const [teams, setTeams] = useState(null);
  const [tossResult, setTossResult] = useState(null);
  const [showTossModal, setShowTossModal] = useState(false);
  const [showPlusMenu, setShowPlusMenu] = useState(false);
  const [showPollModal, setShowPollModal] = useState(false);

  useEffect(() => {
    if (route.params?.generatedTeams) {
      setTeams(route.params.generatedTeams);
      setStep('toss');
    }
  }, [route.params?.generatedTeams]);

  const closePoll = (pollId) => {
    setMessages(msgs => msgs.map(m => m.id === pollId ? { ...m, closed: true } : m));
    setStep('teams');
  };

  const navigateToTeamGen = () => {
    navigation.navigate('TeamGeneration', { group });
  };

  const handleCreatePoll = (pollData) => {
    const newPoll = {
      id: Date.now().toString(),
      type: 'poll',
      ...pollData,
      closed: false,
      time: 'Just now'
    };
    setMessages([...messages, newPoll]);
  };

  const handleShareContact = () => {
    const contactMsg = {
      id: Date.now().toString(),
      sender: 'Me',
      type: 'contact',
      contactName: 'Virat Kohli',
      contactPhone: '9999999999',
      time: 'Just now'
    };
    setMessages([...messages, contactMsg]);
  };

  const handleSendImage = () => {
    const imageMsg = {
      id: Date.now().toString(),
      sender: 'Me',
      type: 'image',
      imageUrl: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?q=80&w=500&auto=format&fit=crop', // Cricket stadium image
      time: 'Just now'
    };
    setMessages([...messages, imageMsg]);
  };

  const handlePlusAction = (actionId) => {
    if (actionId === 'poll') setShowPollModal(true);
    if (actionId === 'contact') handleShareContact();
    if (actionId === 'image') handleSendImage();
  };

  const handleToss = () => {
    setTossResult(Math.random() > 0.5 ? 'Heads' : 'Tails');
  };

  const renderMessage = (item) => {
    if (item.type === 'text') {
      return (
        <View key={item.id} style={[styles.messageBubble, item.sender === 'Me' ? styles.myMessage : styles.theirMessage]}>
          {item.sender !== 'Me' && <Text style={styles.senderName}>{item.sender}</Text>}
          <Text style={styles.messageText}>{item.text}</Text>
          <Text style={styles.messageTime}>{item.time}</Text>
        </View>
      );
    }

    if (item.type === 'poll') {
      return (
        <View key={item.id} style={styles.pollContainer}>
          <Text style={styles.pollQuestion}>{item.question}</Text>
          {item.options.map(opt => (
            <TouchableOpacity key={opt.id} style={styles.pollOption}>
              <Text style={styles.optionText}>{opt.text}</Text>
              <Text style={styles.voteCount}>{opt.votes} votes</Text>
            </TouchableOpacity>
          ))}
          {!item.closed ? (
            <TouchableOpacity style={styles.closePollBtn} onPress={() => closePoll(item.id)}>
              <Text style={styles.closePollText}>Close Poll & Generate Teams</Text>
            </TouchableOpacity>
          ) : (
            <View style={styles.pollClosedBadge}>
              <Text style={styles.pollClosedText}>Poll Closed</Text>
            </View>
          )}
        </View>
      );
    }

    if (item.type === 'contact') {
      return (
        <View key={item.id} style={[styles.messageBubble, styles.myMessage]}>
          <View style={styles.contactHeader}>
             <Users color={COLORS.primary} size={20} />
             <Text style={styles.contactTitle}>Contact</Text>
          </View>
          <Text style={styles.contactName}>{item.contactName}</Text>
          <Text style={styles.contactPhone}>{item.contactPhone}</Text>
          <Text style={styles.messageTime}>{item.time}</Text>
        </View>
      );
    }

    if (item.type === 'image') {
      return (
        <View key={item.id} style={[styles.messageBubble, styles.myMessage, styles.imageBubble]}>
          <Image source={{ uri: item.imageUrl }} style={styles.messageImage} />
          <Text style={styles.messageTime}>{item.time}</Text>
        </View>
      );
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.chatScroll}>
        {messages.map(renderMessage)}
        
        {step === 'teams' && (
          <View style={styles.systemActionContainer}>
            <Text style={styles.systemActionTitle}>Poll is closed! Time to form teams.</Text>
            <CustomButton title="Generate Teams Options" onPress={navigateToTeamGen} />
          </View>
        )}

        {teams && (
          <View style={styles.teamsCard}>
            <Text style={styles.teamsTitle}>Match Teams</Text>
            <View style={styles.teamsGrid}>
              <View style={styles.teamBox}>
                <Text style={styles.teamLabel}>Team A</Text>
                {teams.teamA.map(p => <Text key={p} style={styles.teamPlayer}>{p}</Text>)}
              </View>
              <View style={styles.teamBox}>
                <Text style={styles.teamLabel}>Team B</Text>
                {teams.teamB.map(p => <Text key={p} style={styles.teamPlayer}>{p}</Text>)}
              </View>
            </View>
            {step === 'toss' && !tossResult && (
              <TouchableOpacity style={styles.tossBtn} onPress={() => setShowTossModal(true)}>
                <Text style={styles.tossBtnText}>Perform Toss</Text>
              </TouchableOpacity>
            )}
          </View>
        )}

        {tossResult && (
          <View style={styles.tossResultCard}>
            <Trophy color={COLORS.accent} size={40} />
            <Text style={styles.tossResultTitle}>Toss Result</Text>
            <Text style={styles.tossResultValue}>{tossResult} won the toss!</Text>
          </View>
        )}
      </ScrollView>

      <TossModal 
        visible={showTossModal} 
        onClose={() => setShowTossModal(false)} 
        onResult={setTossResult} 
      />

      <PlusMenuModal
        visible={showPlusMenu}
        onClose={() => setShowPlusMenu(false)}
        onAction={handlePlusAction}
      />

      <CreatePollModal 
        visible={showPollModal}
        onClose={() => setShowPollModal(false)}
        onCreate={handleCreatePoll}
      />

      <View style={styles.inputArea}>
        <TouchableOpacity style={styles.attachBtn} onPress={() => setShowPlusMenu(true)}>
          <PlusCircle color={COLORS.gray} size={28} />
        </TouchableOpacity>
        <TextInput
          style={styles.input}
          placeholder="Type a message..."
          value={message}
          onChangeText={setMessage}
          multiline
        />
        <TouchableOpacity style={styles.sendButton}>
          <Send color={COLORS.white} size={22} />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#E5DDD5', // WhatsApp chat background color
  },
  chatScroll: {
    padding: 12,
    paddingBottom: 30,
  },
  messageBubble: {
    padding: 8,
    borderRadius: 8,
    marginBottom: 10,
    maxWidth: '85%',
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 1,
  },
  theirMessage: {
    backgroundColor: COLORS.white,
    alignSelf: 'flex-start',
    borderTopLeftRadius: 0,
  },
  myMessage: {
    backgroundColor: '#DCF8C6', // WhatsApp my message green
    alignSelf: 'flex-end',
    borderTopRightRadius: 0,
  },
  senderName: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.primary,
    marginBottom: 2,
  },
  messageText: {
    fontSize: 15,
    color: COLORS.black,
  },
  messageTime: {
    fontSize: 10,
    color: COLORS.textSecondary,
    alignSelf: 'flex-end',
    marginTop: 2,
  },
  pollContainer: {
    backgroundColor: COLORS.white,
    borderRadius: 12,
    padding: 16,
    marginVertical: 10,
    alignSelf: 'center',
    width: '90%',
    elevation: 3,
  },
  pollQuestion: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.black,
    marginBottom: 12,
    textAlign: 'center',
  },
  pollOption: {
    backgroundColor: '#F0F0F0',
    padding: 12,
    borderRadius: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  optionText: {
    fontSize: 14,
    color: COLORS.black,
  },
  voteCount: {
    fontSize: 12,
    color: COLORS.textSecondary,
  },
  closePollBtn: {
    backgroundColor: COLORS.primary,
    paddingVertical: 10,
    borderRadius: 8,
    marginTop: 8,
    alignItems: 'center',
  },
  closePollText: {
    color: COLORS.white,
    fontWeight: '700',
    fontSize: 14,
  },
  pollClosedBadge: {
    backgroundColor: COLORS.lightGray,
    padding: 8,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 8,
  },
  pollClosedText: {
    color: COLORS.textSecondary,
    fontWeight: '600',
  },
  systemActionContainer: {
    backgroundColor: COLORS.surface,
    padding: 16,
    borderRadius: 12,
    marginVertical: 10,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.primary + '30',
  },
  systemActionTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 12,
    textAlign: 'center',
  },
  teamsCard: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 16,
    marginVertical: 10,
    elevation: 4,
  },
  teamsTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.primary,
    marginBottom: 16,
    textAlign: 'center',
  },
  teamsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  teamBox: {
    flex: 1,
    padding: 10,
    backgroundColor: COLORS.background,
    borderRadius: 8,
    marginHorizontal: 4,
  },
  teamLabel: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.secondary,
    marginBottom: 8,
    textAlign: 'center',
  },
  teamPlayer: {
    fontSize: 14,
    color: COLORS.text,
    marginVertical: 2,
    textAlign: 'center',
  },
  tossBtn: {
    backgroundColor: COLORS.accent,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  tossBtnText: {
    color: COLORS.primary,
    fontWeight: '800',
    fontSize: 15,
  },
  tossResultCard: {
    backgroundColor: COLORS.primary,
    padding: 24,
    borderRadius: 16,
    marginVertical: 10,
    alignItems: 'center',
    elevation: 5,
  },
  tossResultTitle: {
    color: COLORS.accent,
    fontSize: 18,
    fontWeight: '700',
    marginTop: 12,
  },
  tossResultValue: {
    color: COLORS.white,
    fontSize: 20,
    fontWeight: '800',
    marginTop: 8,
    textAlign: 'center',
  },
  inputArea: {
    flexDirection: 'row',
    padding: 8,
    backgroundColor: COLORS.surface,
    alignItems: 'center',
  },
  attachBtn: {
    padding: 8,
  },
  input: {
    flex: 1,
    backgroundColor: COLORS.background,
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 8,
    maxHeight: 100,
    fontSize: 16,
    color: COLORS.black,
  },
  sendButton: {
    backgroundColor: COLORS.primary,
    width: 45,
    height: 45,
    borderRadius: 22.5,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 8,
    elevation: 3,
  },
  contactHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
    borderBottomWidth: 0.5,
    borderBottomColor: COLORS.primary + '30',
    paddingBottom: 4,
  },
  contactTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.primary,
    marginLeft: 6,
  },
  contactName: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.black,
  },
  contactPhone: {
    fontSize: 14,
    color: COLORS.textSecondary,
    marginBottom: 4,
  },
  imageBubble: {
    padding: 4,
    borderRadius: 8,
  },
  messageImage: {
    width: 250,
    height: 180,
    borderRadius: 6,
  },
});

export default GroupDetailsScreen;
