import { View, Text, TouchableOpacity } from 'react-native';

export default function TestComponent() {
  return (
    <View className="flex-1 items-center justify-center bg-gray-100 p-4">
      <Text className="text-3xl font-bold text-blue-600 mb-4">Welcome to NativeWind!</Text>
      <Text className="text-lg text-gray-700 mb-6">This is a test component to verify that Tailwind CSS is working correctly.</Text>
      
      <View className="flex-row space-x-4">
        <TouchableOpacity 
          className="bg-blue-500 px-6 py-3 rounded-lg"
          onPress={() => console.log('Primary button pressed')}
        >
          <Text className="text-white font-semibold">Primary Button</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          className="bg-white border border-gray-300 px-6 py-3 rounded-lg"
          onPress={() => console.log('Secondary button pressed')}
        >
          <Text className="text-gray-700 font-semibold">Secondary</Text>
        </TouchableOpacity>
      </View>
      
      <View className="mt-8 p-4 bg-white rounded-lg shadow-md w-full max-w-xs">
        <Text className="text-lg font-semibold text-gray-800 mb-2">Card Title</Text>
        <Text className="text-gray-600">This is a card component styled with Tailwind classes.</Text>
      </View>
    </View>
  );
}
