import { StatusBar } from 'expo-status-bar';
import { Image, ScrollView, Text, TextInput, View } from 'react-native';

import { isAppwriteConfigured } from './src/lib/appwrite';

type MenuItem = {
  id: string;
  name: string;
  description: string;
  price: string;
  imageUrl: string;
};

const menuItems: MenuItem[] = [
  {
    id: '1',
    name: 'Kalua Pork Plate',
    description: 'Slow-roasted pork with steamed rice and mac salad.',
    price: '$14.50',
    imageUrl:
      'https://images.unsplash.com/photo-1559847844-5315695dadae?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: '2',
    name: 'Garlic Shrimp',
    description: 'North Shore style garlic butter shrimp over rice.',
    price: '$16.00',
    imageUrl:
      'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: '3',
    name: 'Ahi Poke Bowl',
    description: 'Fresh ahi poke, seaweed salad, cucumber, and rice.',
    price: '$15.25',
    imageUrl:
      'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=80',
  },
];

export default function App() {
  return (
    <View className="flex-1 bg-slate-100">
      <StatusBar style="dark" />
      <ScrollView contentContainerClassName="px-4 pb-8 pt-16">
        <View className="mb-6">
          <Text className="text-3xl font-bold text-slate-900">Taste of Aloha</Text>
          <Text className="mt-1 text-slate-600">DoorDash-style MVP Home</Text>
          <Text className="mt-2 text-xs text-slate-500">
            Appwrite SDK: {isAppwriteConfigured ? 'Configured' : 'Set EXPO_PUBLIC_APPWRITE_* values'}
          </Text>
        </View>

        <View className="mb-6 gap-3">
          <TextInput
            placeholder="Delivering to..."
            className="rounded-xl bg-white px-4 py-3 text-slate-900"
            placeholderTextColor="#64748b"
          />
          <TextInput
            placeholder="Search menu"
            className="rounded-xl bg-white px-4 py-3 text-slate-900"
            placeholderTextColor="#64748b"
          />
        </View>

        <Text className="mb-3 text-lg font-semibold text-slate-900">Featured Menu</Text>

        <View className="gap-4">
          {menuItems.map((item) => (
            <View key={item.id} className="overflow-hidden rounded-2xl bg-white">
              <Image source={{ uri: item.imageUrl }} className="h-44 w-full" resizeMode="cover" />
              <View className="p-4">
                <View className="mb-2 flex-row items-start justify-between">
                  <Text className="mr-4 flex-1 text-lg font-semibold text-slate-900">{item.name}</Text>
                  <Text className="text-base font-bold text-emerald-700">{item.price}</Text>
                </View>
                <Text className="text-slate-600">{item.description}</Text>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}
