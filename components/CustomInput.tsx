import {Text, TextInput, View} from 'react-native'
import React, {useState} from 'react'
import {CustomInputProps} from "@/type";
import cn from "clsx";


const CustomInput = ({
                         placeholder = 'Enter Text',
                         value,
                         onChangeText,
                         label,
                         secureTextEntry = false,
                         keyboardType = 'default',

                     }: CustomInputProps) => {

    const [isFocused, setIsFocused] = useState(false);

    return (
        <View className='w-full mx-4'>
            <Text className='label'>{label}</Text>

            <TextInput
                autoCapitalize='none'
                placeholder={placeholder}
                autoCorrect={false}
                value={value}
                onChangeText={onChangeText}
                secureTextEntry={secureTextEntry}
                keyboardType={keyboardType}
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
                placeholderTextColor='#888'
                className={cn('input', isFocused ? 'border-primary' : 'border-b-gray-300')}

            />
        </View>
    )
}
export default CustomInput
