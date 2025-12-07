import { Redirect, Slot } from 'expo-router'

const _layout = () => {
    const isAuthenticated = true
    
    if(!isAuthenticated) return <Redirect href="/sign-in" /> // Kiểm tra nếu chưa đăng nhập thì chuyển sang trang đăng nhập
  return <Slot />
}

export default _layout