import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, View, ViewStyle } from 'react-native';

type TabBarIconProps = {
  name: React.ComponentProps<typeof Ionicons>['name'];
  color: string;
  focused: boolean;
  size?: number;
};

export function TabBarIcon({ name, color, focused, size = 24 }: TabBarIconProps) {
  return (
    <View style={focused ? styles.activeIconContainer : styles.inactiveIconContainer}>
      <Ionicons 
        name={name} 
        size={size} 
        color={color} 
        style={styles.icon} 
      />
      {focused && <View style={[styles.activeIndicator, { backgroundColor: color }]} />}
    </View>
  );
}

const styles = StyleSheet.create({
  activeIconContainer: {
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    marginTop: 4,
  },
  inactiveIconContainer: {
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    marginTop: 4,
  },
  icon: {
    marginBottom: 4,
  },
  activeIndicator: {
    width: 4,
    height: 4,
    borderRadius: 2,
    marginTop: 2,
  },
});
