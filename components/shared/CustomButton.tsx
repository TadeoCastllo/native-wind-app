
import { View, Text } from 'react-native'
import { Pressable, PressableProps } from 'react-native'
import React from 'react'


interface Props extends PressableProps {
    children: string;
    color?: 'primary' | 'secondary' | 'tertiary';
    className?: string;
    onPress?: () => void;
    onLongPress?: () => void;
}

const CustomButton = ({ children, color, className, onPress, onLongPress, ...props }: Props) => {
    const colorClass = {
        primary: 'bg-slate-800',
        secondary: 'bg-slate-700',
        tertiary: 'bg-slate-600',
    }[color || 'primary'];

    const textColor = {
        primary: 'text-white text-4xl',
        secondary: 'text-yellow-700 text-4xl',
        tertiary: 'text-orange-700 text-4xl',
    }[color || 'primary'];

    const activeColor = {
        primary: 'active:bg-slate-700  active:border-2 active:border-blue-700/50 active:bg-slate-900',
        secondary: 'active:bg-slate-600  active:border-2 active:border-blue-700/50 active:bg-slate-900',
        tertiary: 'active:bg-slate-500  active:border-2 active:border-blue-700/50 active:bg-slate-900',
    }[color || 'primary'];


    return (
        <Pressable
            onPress={onPress}
            onLongPress={onLongPress}
            className={`${colorClass} ${className} ${activeColor} w-16  h-16 rounded-3xl flex-1 items-center justify-center hover:border-2 hover:border-white`} {...props}>
            <Text className={`${textColor} font-work-medium  `}>{children}</Text>
        </Pressable>
    )
}

export default CustomButton