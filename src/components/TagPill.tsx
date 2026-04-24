import React from 'react';
import { Text, View } from 'react-native';

interface TagPillProps {
  label: string;
  type?: 'primary' | 'secondary' | 'outline';
}

export const TagPill: React.FC<TagPillProps> = ({ label, type = 'primary' }) => {
  const containerStyles = {
    primary: 'bg-primary-light border-primary/20',
    secondary: 'bg-secondary-light border-secondary/20',
    outline: 'bg-white border-slate-200',
  }[type];

  const textStyles = {
    primary: 'text-primary-dark',
    secondary: 'text-amber-700',
    outline: 'text-slate-600',
  }[type];

  return (
    <View className={`px-3 py-1 rounded-full border ${containerStyles} mr-2 mb-2`}>
      <Text className={`text-xs font-medium ${textStyles}`}>{label}</Text>
    </View>
  );
};
