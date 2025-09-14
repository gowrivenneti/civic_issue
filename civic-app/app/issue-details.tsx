import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Image,
  TextInput,
  Alert,
  Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, router } from 'expo-router';
import { doc, getDoc, collection, query, where, orderBy, onSnapshot, addDoc, updateDoc, increment } from 'firebase/firestore';
import { db } from '../config/firebase';
import { useAuth } from '../contexts/AuthContext';

interface Issue {
  id: string;
  title: string;
  description: string;
  category: 'Urgent' | 'Less Urgent';
  status: 'Pending' | 'In Progress' | 'Resolved';
  imageUrl?: string;
  location: {
    latitude: number;
    longitude: number;
    address: string;
  };
  createdAt: any;
  userId: string;
  userEmail: string;
  upvotes: number;
  comments: number;
}

interface Comment {
  id: string;
  text: string;
  userId: string;
  userEmail: string;
  createdAt: any;
}

const { width } = Dimensions.get('window');

export default function IssueDetailsScreen() {
  const { id } = useLocalSearchParams();
  const { user } = useAuth();
  const [issue, setIssue] = useState<Issue | null>(null);
  const [comments, setComments] = useState<Comment[]>([]);
  const [newComment, setNewComment] = useState('');
  const [loading, setLoading] = useState(true);
  const [commentLoading, setCommentLoading] = useState(false);
  const [hasUpvoted, setHasUpvoted] = useState(false);

  useEffect(() => {
    if (!id) return;

    const fetchIssue = async () => {
      try {
        const issueDoc = await getDoc(doc(db, 'issues', id as string));
        if (issueDoc.exists()) {
          setIssue({ id: issueDoc.id, ...issueDoc.data() } as Issue);
        }
      } catch (error) {
        console.error('Error fetching issue:', error);
        Alert.alert('Error', 'Failed to load issue details');
      } finally {
        setLoading(false);
      }
    };

    fetchIssue();
  }, [id]);

  useEffect(() => {
    if (!id) return;

    const q = query(
      collection(db, 'comments'),
      where('issueId', '==', id),
      orderBy('createdAt', 'asc')
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const commentsData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
      })) as Comment[];
      setComments(commentsData);
    });

    return unsubscribe;
  }, [id]);

  const handleUpvote = async () => {
    if (!issue || !user) return;

    try {
      const issueRef = doc(db, 'issues', issue.id);
      await updateDoc(issueRef, {
        upvotes: hasUpvoted ? increment(-1) : increment(1)
      });
      setHasUpvoted(!hasUpvoted);
    } catch (error) {
      console.error('Error upvoting:', error);
      Alert.alert('Error', 'Failed to upvote issue');
    }
  };

  const handleAddComment = async () => {
    if (!newComment.trim() || !user || !issue) return;

    setCommentLoading(true);
    try {
      await addDoc(collection(db, 'comments'), {
        text: newComment.trim(),
        issueId: issue.id,
        userId: user.uid,
        userEmail: user.email,
        createdAt: new Date(),
      });

      // Update comment count
      await updateDoc(doc(db, 'issues', issue.id), {
        comments: increment(1)
      });

      setNewComment('');
    } catch (error) {
      console.error('Error adding comment:', error);
      Alert.alert('Error', 'Failed to add comment');
    } finally {
      setCommentLoading(false);
    }
  };

  const handleShare = () => {
    // You can implement sharing functionality here
    Alert.alert('Share', 'Share functionality would be implemented here');
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Resolved': return '#10b981';
      case 'In Progress': return '#f59e0b';
      default: return '#6b7280';
    }
  };

  const getCategoryColor = (category: string) => {
    return category === 'Urgent' ? '#ef4444' : '#3b82f6';
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <Text>Loading issue details...</Text>
      </View>
    );
  }

  if (!issue) {
    return (
      <View style={styles.errorContainer}>
        <Ionicons name="alert-circle-outline" size={64} color="#ef4444" />
        <Text style={styles.errorTitle}>Issue Not Found</Text>
        <Text style={styles.errorSubtitle}>
          The issue you're looking for doesn't exist or has been removed.
        </Text>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <Text style={styles.backButtonText}>Go Back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {issue.imageUrl && (
          <Image source={{ uri: issue.imageUrl }} style={styles.issueImage} />
        )}

        <View style={styles.content}>
          <View style={styles.header}>
            <View style={styles.badgesContainer}>
              <View style={[styles.categoryBadge, { backgroundColor: getCategoryColor(issue.category) }]}>
                <Text style={styles.categoryText}>{issue.category}</Text>
              </View>
              <View style={[styles.statusBadge, { backgroundColor: getStatusColor(issue.status) }]}>
                <Text style={styles.statusText}>{issue.status}</Text>
              </View>
            </View>
          </View>

          <Text style={styles.title}>{issue.title}</Text>
          <Text style={styles.description}>{issue.description}</Text>

          <View style={styles.locationContainer}>
            <Ionicons name="location" size={20} color="#6b7280" />
            <Text style={styles.locationText}>{issue.location.address}</Text>
          </View>

          <View style={styles.actionsContainer}>
            <TouchableOpacity
              style={[styles.actionButton, hasUpvoted && styles.actionButtonActive]}
              onPress={handleUpvote}
            >
              <Ionicons 
                name={hasUpvoted ? "thumbs-up" : "thumbs-up-outline"} 
                size={20} 
                color={hasUpvoted ? "#1e40af" : "#6b7280"} 
              />
              <Text style={[styles.actionButtonText, hasUpvoted && styles.actionButtonTextActive]}>
                {issue.upvotes} Upvotes
              </Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.actionButton} onPress={handleShare}>
              <Ionicons name="share-outline" size={20} color="#6b7280" />
              <Text style={styles.actionButtonText}>Share</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.commentsSection}>
            <Text style={styles.commentsTitle}>
              Comments ({comments.length})
            </Text>

            {comments.map((comment) => (
              <View key={comment.id} style={styles.commentCard}>
                <View style={styles.commentHeader}>
                  <Text style={styles.commentAuthor}>{comment.userEmail}</Text>
                  <Text style={styles.commentDate}>
                    {comment.createdAt?.toDate?.()?.toLocaleDateString() || 'Recently'}
                  </Text>
                </View>
                <Text style={styles.commentText}>{comment.text}</Text>
              </View>
            ))}

            {user && (
              <View style={styles.addCommentContainer}>
                <TextInput
                  style={styles.commentInput}
                  value={newComment}
                  onChangeText={setNewComment}
                  placeholder="Add a comment..."
                  multiline
                  textAlignVertical="top"
                />
                <TouchableOpacity
                  style={[styles.addCommentButton, commentLoading && styles.addCommentButtonDisabled]}
                  onPress={handleAddComment}
                  disabled={commentLoading || !newComment.trim()}
                >
                  <Text style={styles.addCommentButtonText}>
                    {commentLoading ? 'Adding...' : 'Add Comment'}
                  </Text>
                </TouchableOpacity>
              </View>
            )}
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  errorTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#374151',
    marginTop: 16,
    marginBottom: 8,
  },
  errorSubtitle: {
    fontSize: 14,
    color: '#6b7280',
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 24,
  },
  backButton: {
    backgroundColor: '#1e40af',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  backButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  issueImage: {
    width: width,
    height: 250,
    resizeMode: 'cover',
  },
  content: {
    padding: 20,
  },
  header: {
    marginBottom: 16,
  },
  badgesContainer: {
    flexDirection: 'row',
    gap: 12,
  },
  categoryBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  categoryText: {
    color: 'white',
    fontSize: 12,
    fontWeight: '600',
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  statusText: {
    color: 'white',
    fontSize: 12,
    fontWeight: '600',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 12,
    lineHeight: 32,
  },
  description: {
    fontSize: 16,
    color: '#374151',
    lineHeight: 24,
    marginBottom: 20,
  },
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
    padding: 12,
    backgroundColor: 'white',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  locationText: {
    fontSize: 14,
    color: '#6b7280',
    marginLeft: 8,
    flex: 1,
  },
  actionsContainer: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 32,
  },
  actionButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#d1d5db',
    backgroundColor: 'white',
    gap: 8,
  },
  actionButtonActive: {
    borderColor: '#1e40af',
    backgroundColor: '#eff6ff',
  },
  actionButtonText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#6b7280',
  },
  actionButtonTextActive: {
    color: '#1e40af',
  },
  commentsSection: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  commentsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 16,
  },
  commentCard: {
    marginBottom: 16,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f3f4f6',
  },
  commentHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  commentAuthor: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
  },
  commentDate: {
    fontSize: 12,
    color: '#9ca3af',
  },
  commentText: {
    fontSize: 14,
    color: '#4b5563',
    lineHeight: 20,
  },
  addCommentContainer: {
    marginTop: 16,
  },
  commentInput: {
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 8,
    padding: 12,
    fontSize: 14,
    backgroundColor: '#f9fafb',
    minHeight: 80,
    marginBottom: 12,
  },
  addCommentButton: {
    backgroundColor: '#1e40af',
    borderRadius: 8,
    padding: 12,
    alignItems: 'center',
  },
  addCommentButtonDisabled: {
    backgroundColor: '#9ca3af',
  },
  addCommentButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
  },
});
