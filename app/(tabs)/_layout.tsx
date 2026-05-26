import { Tabs } from 'expo-router';

import { HapticTab } from '@/components/haptic-tab';
import { images } from '@/constants/images';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Image } from 'expo-image';
import { ImageBackground, Text } from 'react-native';
import { icons } from '@/constants/icons';

function TabIcon({ focused, icon, title }: { focused: boolean; icon: any; title: string }) {
  const colorScheme = useColorScheme();
  const color = focused
    ? Colors[colorScheme ?? 'light'].tabIconSelected
    : Colors[colorScheme ?? 'light'].tabIconDefault;

  return (
    <ImageBackground
      source={images.highlight}
      imageStyle={{
        opacity: focused ? 1 : 0.35,
      }}
      style={{
        width: 72,
        height: 48,
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        borderRadius: 8,
      }}>
      <Image
        source={icon}
        contentFit="contain"
        style={{
          width: 22,
          height: 22,
          tintColor: color,
        }}
      />
      <Text
        style={{
          color,
          fontSize: 11,
          fontWeight: '600',
          marginTop: 2,
        }}>
        {title}
      </Text>
    </ImageBackground>
  );
}

export default function TabLayout() {
  const colorScheme = useColorScheme();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors[colorScheme ?? 'light'].tint,
        headerShown: false,
        tabBarButton: HapticTab,
        tabBarShowLabel: false,
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          headerShown: false,
          tabBarIcon: ({ focused }) => <TabIcon focused={focused} icon={icons.home} title="Home" />,
        }}
      />
      <Tabs.Screen
        name="explore"
        options={{
          title: 'Explore',
          headerShown: false,
          tabBarIcon: ({ focused }) => <TabIcon focused={focused} icon={icons.search} title="Search" />,
        }}
      />
      <Tabs.Screen
        name="onboarding"
        options={{
          title: 'Onboarding',
          headerShown: false,
          tabBarIcon: ({ focused }) => <TabIcon focused={focused} icon={icons.save} title="Saved" />,
        }}
      />
      <Tabs.Screen
        name="movie/[id]"
        options={{
          title: 'Movies',
          headerShown: false,
          tabBarIcon: ({ focused }) => <TabIcon focused={focused} icon={icons.person} title="Movies" />,
        }}
      />
    </Tabs>
  );
}
