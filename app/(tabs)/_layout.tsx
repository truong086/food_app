import { images } from '@/constants'
import useAuthBear from '@/store/auth.store'
import { TabBarIconProps } from '@/type'
import cn from 'clsx'
import { Redirect, Tabs } from 'expo-router'
import { Image, Text, View } from 'react-native'
// Cách viết 1
// const TabBarIcon = ({focused, icon, title} : TabBarIconProps) => {
//   return (

//   )
// }

// Cách viết 2
const TabBarIcon = ({focused, icon, title} : TabBarIconProps) => (
  <View className='tab-icon'>
    <Image source={icon} className='size-7' resizeMode='contain' tintColor={focused ? '#FE8C00' : '#5D5F6D'} />
    <Text className={cn('text-sm font-bold', focused ? 'text-primary' : 'text-gray-200')}>{title}</Text>
  </View>
)
const TabLayout = () => {
    // const isAuthenticated = false

    const {isAuthenticated} = useAuthBear()
    if(!isAuthenticated) return <Redirect href="/sign-in" /> // Kiểm tra nếu chưa đăng nhập thì chuyển sang trang đăng nhập
  // return <Slot />
  return (
    <Tabs
      screenOptions={{ // Cấu hình thanh tabBar
        headerShown: false,
        tabBarShowLabel: false,
        tabBarStyle: {
          borderTopLeftRadius: 50,
          borderTopRightRadius: 50,
          borderBottomLeftRadius: 50,
          borderBottomRightRadius: 50,
          marginHorizontal: 20,
          height: 80,
          position: 'absolute',
          bottom: 40,
          backgroundColor: 'white',
          shadowColor: '#1a1a1a',
          shadowOffset: {width: 0, height: 2},
          shadowOpacity: 0.1,
          shadowRadius: 4,
          elevation: 5
        }
      }}
    >
      <Tabs.Screen name='index' options={{
        title: 'Home',
        tabBarIcon: ({focused}) => <TabBarIcon focused={focused} title='Home' icon={images.home} />
      }} />

      <Tabs.Screen name='search' options={{
        title: 'search',
        tabBarIcon: ({focused}) => <TabBarIcon focused={focused} title='Search' icon={images.search} />
      }} />

      <Tabs.Screen name='cart' options={{
        title: 'Cart',
        tabBarIcon: ({focused}) => <TabBarIcon focused={focused} title='Cart' icon={images.bag} />
      }} />

      <Tabs.Screen name='profile' options={{
        title: 'Profile',
        tabBarIcon: ({focused}) => <TabBarIcon focused={focused} title='Profile' icon={images.person} />
      }} />
    </Tabs>
  )
}

export default TabLayout