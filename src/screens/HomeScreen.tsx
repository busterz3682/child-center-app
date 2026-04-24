import React, { useEffect, useState } from 'react';
import { ScrollView, Text, View, TextInput, SafeAreaView, ActivityIndicator } from 'react-native';
import { Search, Bell, MapPin } from 'lucide-react-native';
import { CATEGORIES } from '../constants/mockData';
import { CategoryItem } from '../components/CategoryItem';
import { CenterCard } from '../components/CenterCard';
import * as LucideIcons from 'lucide-react-native';
import { supabase } from '../lib/supabase';

export const HomeScreen = ({ navigation }: any) => {
  const [centers, setCenters] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCenters();
  }, []);

  const fetchCenters = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('center_mst')
        .select('*')
        .order('reg_dt', { ascending: false });

      if (error) throw error;
      if (data) setCenters(data);
    } catch (error) {
      console.error('Error fetching centers:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCategoryPress = (label: string) => {
    navigation.navigate('CenterList', { categoryLabel: label });
  };

  return (
    <SafeAreaView className="flex-1 bg-background">
      <ScrollView showsVerticalScrollIndicator={false} className="px-6">
        {/* Header */}
        <View className="flex-row justify-between items-center mt-6 mb-8">
          <View>
            <View className="flex-row items-center">
              <MapPin size={14} color="#4A90E2" />
              <Text className="text-slate-500 text-xs ml-1 font-medium">서울시 강남구</Text>
            </View>
            <Text className="text-2xl font-bold text-slate-800 mt-1">
              반가워요, <Text className="text-primary">도은 맘</Text>님!
            </Text>
          </View>
          <View className="w-10 h-10 rounded-full bg-white items-center justify-center border border-slate-100">
            <Bell size={20} color="#64748B" />
          </View>
        </View>

        {/* Search Bar */}
        <View className="flex-row items-center bg-white px-4 py-3 rounded-2xl border border-slate-100 shadow-sm mb-8">
          <Search size={20} color="#94A3B8" />
          <TextInput 
            placeholder="센터명이나 치료 유형을 검색하세요" 
            className="flex-1 ml-3 text-slate-700 font-medium"
            placeholderTextColor="#94A3B8"
          />
        </View>

        {/* Categories Section */}
        <View className="mb-8">
          <View className="flex-row justify-between items-center mb-4">
            <Text className="text-lg font-bold text-slate-800">치료 유형별 탐색</Text>
          </View>
          <View className="flex-row flex-wrap justify-between">
            {CATEGORIES.map((cat) => (
              <CategoryItem 
                key={cat.id} 
                label={cat.label} 
                iconName={cat.icon as keyof typeof LucideIcons}
                color={cat.color}
                onPress={() => handleCategoryPress(cat.label)}
              />
            ))}
          </View>
        </View>

        {/* Featured Centers Section */}
        <View className="mb-8">
          <View className="flex-row justify-between items-center mb-4">
            <Text className="text-lg font-bold text-slate-800">우리 동네 인기 센터</Text>
            <Text className="text-primary text-sm font-bold">전체보기</Text>
          </View>
          
          {loading ? (
            <View className="py-10 items-center">
              <ActivityIndicator color="#4A90E2" />
            </View>
          ) : centers.length > 0 ? (
            centers.map((center) => (
              <CenterCard 
                key={center.center_id}
                name={center.center_name}
                location={center.address_base}
                rating={Number(center.rating)}
                reviews={center.review_cnt}
                tags={['#DB연동완료', '#실시간데이터']}
                imageUrl={center.upfile_path}
                onPress={() => navigation.navigate('CenterDetail', { centerId: center.center_id })}
              />
            ))
          ) : (
            <View className="py-10 items-center">
              <Text className="text-slate-400">등록된 센터가 없습니다.</Text>
            </View>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};
