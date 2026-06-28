import {Alert, Text, View} from 'react-native'
import React, {useState} from 'react'
import CustomInput from "@/components/CustomInput";
import CustomButton from "@/components/CustomButton";
import {Link, router} from "expo-router";
import {createUser} from "@/lib/appwrite";

const SignUp = () => {

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [form, setForm] = useState({name: '', email: '', password: ''});

    const submit = async () => {
        const {name, email, password} = form;
        if (!name || !email || !password) return Alert.alert('Error', 'Please enter a valid name, email & password');
        setIsSubmitting(true);


        try {
            //Call Appwrite Sign Up Function
            await createUser(
                {
                    email,
                    name,
                    password,
                }
            );
            // Alert.alert('Success', 'User signed up successfully');
            router.replace('/')

        } catch (error: any) {
            Alert.alert('Error', error.message);
        }
        setIsSubmitting(false);
    }

    return (
        <View className='gap-10 bg-white rounded-lg shadow-sm pt-5 mt-4'>
            <CustomInput
                placeholder='Enter your Full name '
                value={form.name}
                onChangeText={(text) => setForm((prev) => ({...prev, name: text}))}
                label='Full Name'
            />
            <CustomInput
                placeholder='Enter your Email '
                value={form.email}
                onChangeText={(text) => setForm((prev) => ({...prev, email: text}))}
                label='Email'
                keyboardType='email-address'
            />
            <CustomInput
                placeholder='Enter your password'
                value={form.password}
                onChangeText={(text) => setForm((prev) => ({...prev, password: text}))}
                label='Password'
                secureTextEntry={true}
            />
            <CustomButton
                title='Sign Up'
                isLoading={isSubmitting}
                onPress={submit}
            />

            <View className='flex justify-center flex-row gap-2 -mt-5'>
                <Text className='base-regular text-gray-100'>
                    Already have an account?
                </Text>
                <Link href='/sign-in' className='base-bold text-primary'>Sign In</Link>
            </View>
        </View>
    )
}
export default SignUp
