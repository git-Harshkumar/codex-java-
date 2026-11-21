import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Modal,
  Alert,
  RefreshControl,
} from 'react-native';
import { NeoCard } from '../../components/common/NeoCard';
import { NeoButton } from '../../components/common/NeoButton';
import { NeoInput } from '../../components/common/NeoInput';
import { NeoBadge } from '../../components/common/NeoBadge';
import { Colors } from '../../theme';
import { noteService } from '../../services/api';
import { Note } from '../../types/models';
import { useAuth } from '../../context/AuthContext';

const CARD_COLORS = [Colors.lavender, Colors.butter, Colors.orange, Colors.mint, Colors.white];

export const NotesScreen: React.FC = () => {
  const { user } = useAuth();
  const [notes, setNotes] = useState<Note[]>([]);
  const [search, setSearch] = useState('');
  const [refreshing, setRefreshing] = useState(false);

  // Editor Modal State
  const [modalVisible, setModalVisible] = useState(false);
  const [activeNote, setActiveNote] = useState<Partial<Note>>({
    title: '',
    content: '',
    topic: '',
    tags: '',
  });

  const loadNotes = async () => {
    try {
      const data = search.trim()
        ? await noteService.searchNotes(search.trim(), user?.id || 1)
        : await noteService.getNotes(user?.id || 1);
      setNotes(data);
    } catch {
      setNotes([]);
    }
  };

  useEffect(() => {
    loadNotes();
  }, [search, user]);

  const onRefresh = async () => {
    setRefreshing(true);
    await loadNotes();
    setRefreshing(false);
  };

  const handleSaveNote = async () => {
    if (!activeNote.title?.trim() || !activeNote.content?.trim()) {
      Alert.alert('Required', 'Please enter a title and note content.');
      return;
    }

    try {
      if (activeNote.id) {
        await noteService.updateNote(activeNote.id, activeNote);
      } else {
        await noteService.createNote({
          ...activeNote,
          userId: user?.id || 1,
        });
      }
      setModalVisible(false);
      setActiveNote({ title: '', content: '', topic: '', tags: '' });
      loadNotes();
    } catch {
      Alert.alert('Error', 'Failed to save note to backend.');
    }
  };

  const handleDelete = (id?: number) => {
    if (!id) return;
    Alert.alert('Delete Note', 'Are you sure you want to delete this study note?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          try {
            await noteService.deleteNote(id);
            loadNotes();
          } catch {
            Alert.alert('Error', 'Could not delete note.');
          }
        },
      },
    ]);
  };

  return (
    <View style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scroll}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
      >
        <View style={styles.headerRow}>
          <Text style={styles.title}>SAVED NOTES 📝</Text>
          <NeoButton
            action
            onPress={() => {
              setActiveNote({ title: '', content: '', topic: '', tags: '' });
              setModalVisible(true);
            }}
            style={styles.newBtn}
          >
            + NEW NOTE
          </NeoButton>
        </View>

        {/* Search */}
        <NeoInput
          placeholder="Search your notes by keyword..."
          value={search}
          onChangeText={setSearch}
        />

        {/* Notes Grid */}
        <View style={styles.grid}>
          {notes.length === 0 ? (
            <NeoCard bg={Colors.white} style={styles.emptyCard}>
              <Text style={styles.emptyEmoji}>📓</Text>
              <Text style={styles.emptyTitle}>No notes captured yet</Text>
              <Text style={styles.emptySub}>
                Capture key takeaways or save interactive diagrams here!
              </Text>
            </NeoCard>
          ) : (
            notes.map((n, idx) => {
              const bg = CARD_COLORS[idx % CARD_COLORS.length];
              const isDiagram = n.content.includes('"visualizer_diagram"');

              return (
                <NeoCard key={n.id || idx} bg={bg} style={styles.noteCard}>
                  <View style={styles.noteHeader}>
                    <Text style={styles.noteTitle} numberOfLines={1}>
                      {n.title}
                    </Text>
                    <TouchableOpacity onPress={() => handleDelete(n.id)}>
                      <Text style={styles.deleteIcon}>✕</Text>
                    </TouchableOpacity>
                  </View>

                  {n.topic ? (
                    <NeoBadge label={n.topic} bg={Colors.white} style={styles.topicBadge} />
                  ) : null}

                  <Text style={styles.noteContent} numberOfLines={4}>
                    {isDiagram ? '📊 [Interactive Visualizer Diagram Payload]' : n.content}
                  </Text>

                  <TouchableOpacity
                    onPress={() => {
                      setActiveNote(n);
                      setModalVisible(true);
                    }}
                    style={styles.editRow}
                  >
                    <Text style={styles.editText}>EDIT NOTE ✎</Text>
                  </TouchableOpacity>
                </NeoCard>
              );
            })
          )}
        </View>
      </ScrollView>

      {/* Editor Modal */}
      <Modal visible={modalVisible} animationType="slide" transparent>
        <View style={styles.modalBackdrop}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>
              {activeNote.id ? 'EDIT STUDY NOTE' : 'NEW STUDY NOTE'}
            </Text>

            <NeoInput
              label="Title"
              placeholder="e.g. Dynamic Programming Memoization"
              value={activeNote.title || ''}
              onChangeText={t => setActiveNote(prev => ({ ...prev, title: t }))}
            />

            <NeoInput
              label="Topic / Subject"
              placeholder="e.g. Algorithms"
              value={activeNote.topic || ''}
              onChangeText={t => setActiveNote(prev => ({ ...prev, topic: t }))}
            />

            <NeoInput
              label="Content"
              multiline
              numberOfLines={6}
              placeholder="Write your study notes here..."
              value={activeNote.content || ''}
              onChangeText={t => setActiveNote(prev => ({ ...prev, content: t }))}
            />

            <View style={styles.modalActions}>
              <NeoButton
                color={Colors.grayLight}
                onPress={() => setModalVisible(false)}
                style={styles.modalBtn}
              >
                CANCEL
              </NeoButton>
              <NeoButton
                action
                onPress={handleSaveNote}
                style={styles.modalBtn}
              >
                SAVE NOTE
              </NeoButton>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.bg,
  },
  scroll: {
    padding: 16,
    paddingBottom: 40,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  title: {
    fontSize: 22,
    fontWeight: '900',
    color: Colors.text,
  },
  newBtn: {
    paddingVertical: 8,
    paddingHorizontal: 14,
  },
  grid: {
    gap: 12,
    marginTop: 10,
  },
  noteCard: {
    padding: 16,
  },
  noteHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  noteTitle: {
    flex: 1,
    fontWeight: '900',
    fontSize: 16,
    color: Colors.text,
    marginRight: 8,
  },
  deleteIcon: {
    fontSize: 16,
    fontWeight: '900',
    color: Colors.text,
    padding: 4,
  },
  topicBadge: {
    marginVertical: 4,
  },
  noteContent: {
    fontSize: 13,
    color: Colors.text,
    lineHeight: 18,
    fontWeight: '600',
    marginVertical: 6,
  },
  editRow: {
    alignSelf: 'flex-end',
    marginTop: 6,
  },
  editText: {
    fontWeight: '900',
    fontSize: 11,
    color: Colors.text,
  },
  emptyCard: {
    alignItems: 'center',
    padding: 32,
    marginTop: 20,
  },
  emptyEmoji: {
    fontSize: 40,
    marginBottom: 8,
  },
  emptyTitle: {
    fontWeight: '900',
    fontSize: 16,
    color: Colors.text,
  },
  emptySub: {
    fontSize: 12,
    color: Colors.grayDark,
    textAlign: 'center',
    marginTop: 4,
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'center',
    padding: 20,
  },
  modalCard: {
    backgroundColor: Colors.bg,
    borderRadius: 20,
    borderWidth: 3,
    borderColor: Colors.text,
    padding: 20,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '900',
    color: Colors.text,
    marginBottom: 12,
  },
  modalActions: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 16,
  },
  modalBtn: {
    flex: 1,
  },
});

