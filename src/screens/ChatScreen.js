import React, { useState } from 'react';
import {
  View,
  FlatList,
  TextInput,
  TouchableOpacity,
  Text,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import LeadCard from '../components/LeadCard';
import { MOCK_LEADS } from '../utils/mockLeads';

export default function ChatScreen() {
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState('');

  function mockApiQuery(q) {
    if (q.toLowerCase().includes('nearby')) return MOCK_LEADS;
    return MOCK_LEADS.filter(l => l.score > 70);
  }

  function onSend() {
    if (!text.trim()) return;
    const userMsg = { id: Date.now().toString(), type: 'user', text };
    setMessages(prev => [...prev, userMsg]);

    const results = mockApiQuery(text);
    const botMsg = {
      id: 'bot-' + Date.now().toString(),
      type: 'bot',
      leads: results,
    };
    setMessages(prev => [...prev, botMsg]);
    setText('');
  }

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        style={styles.list}
        data={messages}
        keyExtractor={item => item.id}
        renderItem={({ item }) =>
          item.type === 'user' ? (
            <View style={styles.userBubble}>
              <Text>{item.text}</Text>
            </View>
          ) : (
            <View style={styles.botBubble}>
              {item.leads.map(lead => (
                <LeadCard
                  key={lead.id}
                  lead={lead}
                  highlight={lead.score > 80}
                  onPress={() => {}}
                />
              ))}
            </View>
          )
        }
      />

      <View style={styles.inputRow}>
        <TextInput
          value={text}
          onChangeText={setText}
          placeholder="Ask something (e.g., Show me nearby leads)"
          style={styles.input}
        />
        <TouchableOpacity onPress={onSend} style={styles.sendButton}>
          <Text style={styles.sendText}>Send</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f9fafb' },
  list: { padding: 12 },
  userBubble: {
    alignSelf: 'flex-end',
    backgroundColor: '#e0f2fe',
    padding: 10,
    borderRadius: 8,
    marginVertical: 6,
    maxWidth: '80%',
  },
  botBubble: {
    marginVertical: 6,
  },
  inputRow: {
    flexDirection: 'row',
    padding: 12,
    borderTopWidth: 1,
    borderColor: '#e5e7eb',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  input: {
    flex: 1,
    backgroundColor: '#f3f4f6',
    padding: 10,
    borderRadius: 8,
  },
  sendButton: {
    marginLeft: 8,
    backgroundColor: '#2563eb',
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 8,
  },
  sendText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});
