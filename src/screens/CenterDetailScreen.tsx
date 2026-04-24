import React, { useEffect, useState } from 'react';
import { ScrollView, Text, View, TouchableOpacity, Image, SafeAreaView, ActivityIndicator, Linking } from 'react-native';
import { ArrowLeft, Star, MapPin, Phone, MessageSquare, Share2 } from 'lucide-react-native';
import { supabase } from '../lib/supabase';
import { TagPill } from '../components/TagPill';

export const CenterDetailScreen = ({ route, navigation }: any) => {
  const { centerId } = route.params;
  const [center, setCenter] = useState<any>(null);
  const [reviews, setReviews] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCenterDetail();
  }, [centerId]);

  const fetchCenterDetail = async () => {
    try {
      setLoading(true);
      // 1. 센터 상세 정보 가져오기
      const { data: centerData, error: centerError } = await supabase
        .from('center_mst')
        .select('*')
        .eq('center_id', centerId)
        .single();

      if (centerError) throw centerError;
      setCenter(centerData);

      // 2. 해당 센터의 후기 가져오기
      const { data: reviewData, error: reviewError } = await supabase
        .from('review_mst')
        .select('*')
        .eq('center_id', centerId)
        .order('reg_dt', { ascending: false });

      if (reviewError) throw reviewError;
      setReviews(reviewData || []);
    } catch (error) {
      console.error('Error fetching center detail:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCall = () => {
    if (center?.tel_no) {
      Linking.openURL(`tel:${center.tel_no}`);
    }
  };

  if (loading) {
    return (
      <View className="flex-1 bg-white items-center justify-center">
        <ActivityIndicator color="#4A90E2" />
      </View>
    );
  }

  return (
    <View className="flex-1 bg-white">
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Banner Image */}
        <View className="relative h-72 w-full">
          <Image 
            source={{ uri: center?.upfile_path || 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800&auto=format&fit=crop&q=60' }} 
            className="w-full h-full"
          />
          <SafeAreaView className="absolute top-0 left-0 right-0">
            <View className="flex-row justify-between px-6 py-4">
              <TouchableOpacity 
                onPress={() => navigation.goBack()}
                className="w-10 h-10 rounded-full bg-black/30 items-center justify-center"
              >
                <ArrowLeft size={24} color="white" />
              </TouchableOpacity>
              <TouchableOpacity className="w-10 h-10 rounded-full bg-black/30 items-center justify-center">
                <Share2 size={20} color="white" />
              </TouchableOpacity>
            </View>
          </SafeAreaView>
        </View>

        {/* Content Section */}
        <View className="px-6 -mt-8 bg-white rounded-t-[40px] pt-8 pb-10">
          <View className="flex-row justify-between items-start mb-4">
            <View className="flex-1">
              <Text className="text-2xl font-bold text-slate-800 mb-2">{center?.center_name}</Text>
              <View className="flex-row items-center">
                <View className="flex-row items-center bg-amber-50 px-2 py-1 rounded-lg mr-3">
                  <Star size={14} color="#F59E0B" fill="#F59E0B" />
                  <Text className="text-amber-700 text-sm font-bold ml-1">{center?.rating}</Text>
                </View>
                <Text className="text-slate-400 text-sm">후기 {center?.review_cnt}개</Text>
              </View>
            </View>
          </View>

          {/* Action Buttons */}
          <View className="flex-row justify-between mb-8">
            <TouchableOpacity 
              onPress={handleCall}
              className="flex-1 bg-primary py-4 rounded-2xl flex-row items-center justify-center mr-3 shadow-sm shadow-primary/30"
            >
              <Phone size={20} color="white" />
              <Text className="text-white font-bold ml-2">전화 상담</Text>
            </TouchableOpacity>
            <TouchableOpacity className="w-14 h-14 bg-slate-50 border border-slate-100 items-center justify-center rounded-2xl">
              <MapPin size={24} color="#64748B" />
            </TouchableOpacity>
          </View>

          {/* Details */}
          <View className="mb-8">
            <Text className="text-lg font-bold text-slate-800 mb-3">상세 정보</Text>
            <View className="flex-row items-center mb-3">
              <MapPin size={18} color="#94A3B8" />
              <Text className="text-slate-600 ml-2">{center?.address_base} {center?.address_detail}</Text>
            </View>
            <View className="flex-row flex-wrap mt-2">
              <TagPill label="#언어치료" type="primary" />
              <TagPill label="#감각통합" type="primary" />
              <TagPill label="#발달검사" type="outline" />
            </View>
          </View>

          {/* Reviews Section */}
          <View>
            <View className="flex-row justify-between items-center mb-4">
              <Text className="text-lg font-bold text-slate-800">이용자 후기</Text>
              <TouchableOpacity>
                <Text className="text-primary font-bold text-sm">후기 작성</Text>
              </TouchableOpacity>
            </View>

            {reviews.length > 0 ? (
              reviews.map((review) => (
                <View key={review.review_id} className="bg-slate-50 p-4 rounded-2xl mb-4 border border-slate-100">
                  <View className="flex-row justify-between mb-2">
                    <View className="flex-row items-center">
                      <Star size={12} color="#F59E0B" fill="#F59E0B" />
                      <Text className="text-slate-800 font-bold ml-1 text-xs">{review.rating}.0</Text>
                    </View>
                    <Text className="text-slate-400 text-[10px]">
                      {new Date(review.reg_dt).toLocaleDateString()}
                    </Text>
                  </View>
                  <Text className="text-slate-600 text-sm leading-5">
                    {review.content}
                  </Text>
                </View>
              ))
            ) : (
              <View className="py-10 items-center bg-slate-50 rounded-2xl border border-dashed border-slate-200">
                <MessageSquare size={24} color="#CBD5E1" />
                <Text className="text-slate-400 mt-2 text-sm">아직 등록된 후기가 없습니다.</Text>
              </View>
            )}
          </View>
        </View>
      </ScrollView>
    </View>
  );
};
