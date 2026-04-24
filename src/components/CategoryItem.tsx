import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import * as LucideIcons from 'lucide-react-native';

interface CategoryItemProps {
  label: string;
  iconName: keyof typeof LucideIcons;
  color?: string;
  onPress?: () => void;
}

export const CategoryItem: React.FC<CategoryItemProps> = ({ label, iconName, color = "#4A90E2", onPress }) => {
  const Icon = LucideIcons[iconName] as React.ElementType;

  return (
    <TouchableOpacity 
      onPress={onPress}
      className="items-center justify-center m-2"
      activeOpacity={0.7}
    >
      <View 
        className="w-16 h-16 rounded-2xl bg-white items-center justify-center shadow-sm border border-slate-100 mb-2"
        style={{ elevation: 2 }}
      >
        <Icon size={28} color={color} strokeWidth={2.5} />
      </View>
      <Text className="text-xs font-bold text-slate-700">{label}</Text>
    </TouchableOpacity>
  );
};
