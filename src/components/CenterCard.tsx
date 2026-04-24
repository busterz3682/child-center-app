import React from 'react';
import { Image, Text, View, TouchableOpacity } from 'react-native';
import { Star, MapPin } from 'lucide-react-native';
import { TagPill } from './TagPill';

interface CenterCardProps {
  name: string;
  location: string;
  rating: number;
  reviews: number;
  tags: string[];
  imageUrl?: string;
  onPress?: () => void;
}

export const CenterCard: React.FC<CenterCardProps> = ({ 
  name, 
  location, 
  rating, 
  reviews, 
  tags, 
  imageUrl,
  onPress 
}) => {
  return (
    <TouchableOpacity 
      onPress={onPress}
      activeOpacity={0.9}
      className="bg-white rounded-3xl overflow-hidden mb-4 shadow-sm border border-slate-100"
      style={{ elevation: 3 }}
    >
      <View className="flex-row p-4">
        {/* Center Image Placeholder */}
        <View className="w-24 h-24 bg-slate-100 rounded-2xl items-center justify-center mr-4">
          <Image 
            source={{ uri: imageUrl || 'https://images.unsplash.com/photo-1502086223501-7ea24e3354c9?w=400&auto=format&fit=crop&q=60' }} 
            className="w-full h-full rounded-2xl"
          />
        </View>

        <View className="flex-1">
          <View className="flex-row justify-between items-start mb-1">
            <Text className="text-lg font-bold text-slate-800 flex-1 mr-2" numberOfLines={1}>
              {name}
            </Text>
            <View className="flex-row items-center bg-amber-50 px-2 py-0.5 rounded-lg">
              <Star size={12} color="#F59E0B" fill="#F59E0B" />
              <Text className="text-amber-700 text-xs font-bold ml-1">{rating}</Text>
            </View>
          </View>

          <View className="flex-row items-center mb-3">
            <MapPin size={14} color="#64748B" />
            <Text className="text-slate-500 text-xs ml-1" numberOfLines={1}>{location}</Text>
            <Text className="text-slate-300 mx-1">|</Text>
            <Text className="text-slate-500 text-xs">후기 {reviews}</Text>
          </View>

          <View className="flex-row flex-wrap">
            {tags.slice(0, 2).map((tag, index) => (
              <TagPill key={index} label={tag} type={index === 0 ? 'primary' : 'outline'} />
            ))}
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};
