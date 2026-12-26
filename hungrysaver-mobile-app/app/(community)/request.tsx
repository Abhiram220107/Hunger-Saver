import { SafeAreaView } from 'react-native-safe-area-context';
import React, { useState } from 'react';
import { View, StyleSheet, } from 'react-native';
import { useRouter } from 'expo-router';
import { COLORS } from '../../src/constants/theme';
import { HeaderBar } from '../../src/components/ui/HeaderBar';
import { CommunityRequestForm } from '../../src/components/forms/CommunityRequestForm';
import { ChatbotModal } from '../../src/components/modals/ChatbotModal';

export default function CommunityRequestScreen() {
  const router = useRouter();
  const [showChatbot, setShowChatbot] = useState(false);

  return (
    <SafeAreaView style={styles.safeArea}>
      <HeaderBar
        title="Request Help"
        subtitle="Submit a community support call"
        onOpenChatbot={() => setShowChatbot(true)}
      />
      <View style={styles.container}>
        <CommunityRequestForm
          onSuccess={() => router.push('/(community)/my-requests')}
        />
      </View>
      <ChatbotModal visible={showChatbot} onClose={() => setShowChatbot(false)} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.bgDarkest,
  },
  container: {
    flex: 1,
    backgroundColor: COLORS.bgDark,
  },
});
