import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ViewStyle } from 'react-native';
import { Colors, Shadows, Borders } from '../../theme';

interface NeoBadgeProps {
  label: string;
  bg?: string;
  selected?: boolean;
  onPress?: () => void;
  style?: ViewStyle;
}

export const NeoBadge: React.FC<NeoBadgeProps> = ({
  label,
  bg = Colors.butter,
  selected = false,
  onPress,
  style,
}) => {
  const content = (
    <View
      style={[
        styles.badge,
        { backgroundColor: selected ? Colors.mint : bg },
        selected && styles.selected,
        style,
      ]}
    >
      <Text style={styles.text}>{label}</Text>
    </View>
  );

  if (onPress) {
    return (
      <TouchableOpacity activeOpacity={0.8} onPress={onPress}>
        {content}
      </TouchableOpacity>
    );
  }

  return content;
};

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: Borders.radiusPill,
    borderWidth: 2,
    borderColor: Colors.text,
    alignSelf: 'flex-start',
    marginRight: 6,
    marginBottom: 6,
  },
  selected: {
    ...Shadows.neoSm,
  },
  text: {
    fontWeight: '900',
    fontSize: 11,
    color: Colors.text,
    textTransform: 'uppercase',
  },
});

