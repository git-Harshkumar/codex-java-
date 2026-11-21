import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import { Colors, Shadows } from '../../theme';

interface NeoCardProps {
  children: React.ReactNode;
  bg?: string;
  style?: ViewStyle | ViewStyle[];
}

export const NeoCard: React.FC<NeoCardProps> = ({
  children,
  bg = Colors.lavender,
  style,
}) => {
  return (
    <View style={[styles.card, { backgroundColor: bg }, style]}>
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: 20,
    padding: 18,
    backgroundColor: Colors.lavender,
    ...Shadows.neo,
  },
});

