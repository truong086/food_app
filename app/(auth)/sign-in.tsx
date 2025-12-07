import CustomButton from '@/components/CustomButton'
import CustomInput from '@/components/CustomInput'
import { SignIn } from '@/lib/appwrite'
import * as Sentry from "@sentry/react-native"
import { Link, router } from 'expo-router'
import React, { useState } from 'react'
import { Alert, Text, View } from 'react-native'
const signIn = () => {
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [form, setForm] = useState({
        email: '',
        password: ''
    })

    const submit = async () => {
        const {email, password} = form
        if(!email || !password) return Alert.alert("Error", "please enter vaid email address & password")
        
        setIsSubmitting(true)
        try{
            await SignIn({email, password})
            // Alert.alert("Success", "User signed in successfully")
            router.replace('/')
        }catch(error: any){
            Alert.alert("Error", error.message)
            Sentry.captureEvent(error) // Gửi lỗi lên trang Sentry để xem chi tiết lỗi
        }finally{
            setIsSubmitting(false)
        }
    }

  return (
    <View className='gap-10 bg-white rounded-lg p-5 mt-5'>
    <CustomInput placeholder='Enter your Email' 
                value = {form.email} 
                onChangeText={(text) => setForm((prev) => ({...prev, email: text}))} // Set dữ liệu cho email
                label='Email'
                keyboardType='email-address'
            />

    <CustomInput placeholder='Enter your Password' 
                value = {form.password} 
                onChangeText={(text) => setForm((prev) => ({...prev, password: text}))}
                label='Password'
                secureTextEntry={true}
            />
            <CustomButton title='Sign In' 
            isLoading={isSubmitting}
            onPress={submit} />

            <View className='flex justify-center mt-5 flex-row gap-2'>
                <Text className='base-regular text-gray-100'>
                    Don't have an account?
                </Text>
                <Link href="/sign-up" className='base-bold text-primary'>
                    Sign Up
                </Link>
            </View>
    </View>
  )
}

export default signIn