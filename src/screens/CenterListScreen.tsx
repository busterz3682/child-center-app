import React, { useEffect, useState } from 'react';
import { ScrollView, Text, View, TouchableOpacity, SafeAreaView, TextInput, ActivityIndicator } from 'react-native';
import { ArrowLeft, SlidersHorizontal, Search } from 'lucide-react-native';
import { CenterCard } from '../components/CenterCard';
import { TagPill } from '../components/TagPill';
import { supabase } from '../lib/supabase';

export const CenterListScreen = ({ route, navigation }: any) => {
  const { categoryLabel } = route.params || { categoryLabel: '전체 센터' };
  const [centers, setCenters] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    fetchCenters();
  }, [categoryLabel]);

  const fetchCenters = async () => {
    try {
      setLoading(true);
      let query = supabase.from('center_mst').select('*');
      
      // 실제 구현 시에는 join을 통해 카테고리 필터링을 수행합니다.
      // 현재는 MVP 테스트를 위해 모든 데이터를 가져옵니다.
      const { data, error } = await query.order('rating', { ascending: false });

      if (error) throw error;
      if (data) setCenters(data);
    } catch (error) {
      console.error('Error fetching filtered centers:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-background">
      {/* Header */}
      <View className="px-6 py-4 bg-white flex-row items-center justify-between border-b border-slate-100">
        <TouchableOpacity onPress={() => navigation.goBack()} className="p-2 -ml-2">
          <ArrowLeft size={24} color="#1E293B" />
        </TouchableOpacity>
        <Text className="text-lg font-bold text-slate-800">{categoryLabel}</Text>
        <TouchableOpacity className="p-2 -mr-2">
          <SlidersHorizontal size={22} color="#64748B" />
        </TouchableOpacity>
      </View>

      {/* Sub-search & Filter Tags */}
      <View className="bg-white px-6 pb-4 pt-2">
        <View className="flex-row items-center bg-slate-50 px-4 py-2 rounded-xl mb-4 border border-slate-100">
          <Search size={18} color="#94A3B8" />
          <TextInput 
            placeholder="동네 이름으로 검색" 
            className="flex-1 ml-2 text-sm text-slate-700"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
        
        <ScrollView horizontal showsHorizontalScrollIndicator={false} className="flex-row">
          <TagPill label="거리순" type="primary" />
          <TagPill label="별점높은순" type="outline" />
          <TagPill label="후기많은순" type="outline" />
          <TagPill label="주차가능" type="outline" />
          <TagPill label="바우처가능" type="outline" />
        </ScrollView>
      </View>

      {/* Results List */}
      <ScrollView className="flex-1 px-6 pt-4">
        {loading ? (
          <View className="py-20 items-center">
            <ActivityIndicator color="#4A90E2" />
          </View>
        ) : (
          <>
            <Text className="text-sm text-slate-500 mb-4">총 {centers.length}개의 센터가 검색되었습니다.</Text>
            
            {centers.map((center) => (
              <CenterCard 
                key={center.center_id}
                name={center.center_name}
                location={center.address_base}
                rating={Number(center.rating)}
                reviews={center.review_cnt}
                tags={['#전문성', '#친절함']}
                imageUrl={center.upfile_path}
                onPress={() => navigation.navigate('CenterDetail', { centerId: center.center_id })}
              />
            ))}
          </>
        )}
        <View className="h-10" />
      </ScrollView>
    </SafeAreaView>
  );
};
