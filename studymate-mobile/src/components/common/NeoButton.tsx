import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ViewStyle,
  TextStyle,
  ActivityIndicator,
} from 'react-native';
import { Colors, Shadows, Borders } from '../../theme';

interface NeoButtonProps {
  children: React.ReactNode;
  onPress: () => void;
  action?: boolean;
  color?: string;
  disabled?: boolean;
  loading?: boolean;
  style?: ViewStyle | ViewStyle[];
  textStyle?: TextStyle | TextStyle[];
}

export const NeoButton: React.FC<NeoButtonProps> = ({
  children,
  onPress,
  action = false,
  color,
  disabled = false,
  loading = false,
  style,
  textStyle,
}) => {
  const getBackgroundColor = () => {
    if (disabled) return Colors.grayLight;
    if (color) return color;
    return action ? Colors.orange : Colors.text;
  };

  const getTextColor = () => {
    if (disabled) return Colors.grayMedium;
    if (action) return Colors.text;
    if (color) return Colors.text;
    return Colors.white;
  };

  return (
    <TouchableOpacity
      activeOpacity={0.7}
      disabled={disabled || loading}
      onPress={onPress}
      style={[
        styles.button,
        { backgroundColor: getBackgroundColor() },
        disabled && styles.disabled,
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={getTextColor()} size="small" />
      ) : (
        <Text style={[styles.text, { color: getTextColor() }, textStyle]}>
          {children}
        </Text>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: Borders.radiusPill,
    alignItems: 'center',
    justifyContent: 'center',
    ...Shadows.neoSm,
  },
  disabled: {
    shadowOpacity: 0,
    elevation: 0,
    borderColor: Colors.grayMedium,
  },
  text: {
    fontWeight: '900',
    fontSize: 14,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
});

