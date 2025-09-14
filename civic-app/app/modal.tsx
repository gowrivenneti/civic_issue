import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Link, useLocalSearchParams } from 'expo-router';

export default function ModalScreen() {
  const params = useLocalSearchParams();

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

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Issue Details</Text>
        <Link href="/" dismissTo>
          <TouchableOpacity style={styles.closeButton}>
            <Ionicons name="close" size={24} color="#374151" />
          </TouchableOpacity>
        </Link>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {params.issueImageUrl && (
          <Image 
            source={{ uri: params.issueImageUrl as string }} 
            style={styles.issueImage} 
          />
        )}

        <View style={styles.detailsContainer}>
          <View style={styles.badgesContainer}>
            <View style={[styles.categoryBadge, { backgroundColor: getCategoryColor(params.issueCategory as string) }]}>
              <Text style={styles.categoryText}>{params.issueCategory}</Text>
            </View>
            <View style={[styles.statusBadge, { backgroundColor: getStatusColor(params.issueStatus as string) }]}>
              <Text style={styles.statusText}>{params.issueStatus}</Text>
            </View>
          </View>

          <Text style={styles.title}>{params.issueTitle}</Text>
          <Text style={styles.description}>{params.issueDescription}</Text>

          <View style={styles.locationContainer}>
            <Ionicons name="location" size={20} color="#6b7280" />
            <Text style={styles.locationText}>{params.issueLocation}</Text>
          </View>

          <View style={styles.statsContainer}>
            <View style={styles.statItem}>
              <Ionicons name="thumbs-up-outline" size={20} color="#6b7280" />
              <Text style={styles.statText}>{params.issueUpvotes} Upvotes</Text>
            </View>
            <View style={styles.statItem}>
              <Ionicons name="chatbubble-outline" size={20} color="#6b7280" />
              <Text style={styles.statText}>{params.issueComments} Comments</Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1e293b',
  },
  closeButton: {
    padding: 8,
  },
  content: {
    flex: 1,
  },
  issueImage: {
    width: '100%',
    height: 250,
    resizeMode: 'cover',
  },
  detailsContainer: {
    padding: 20,
  },
  badgesContainer: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 16,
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
  statsContainer: {
    flexDirection: 'row',
    gap: 24,
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  statText: {
    fontSize: 14,
    color: '#6b7280',
    fontWeight: '500',
  },
});
