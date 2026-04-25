
import { Text, type TextProps } from 'react-native';

interface Props extends TextProps {
    option?: 'primary' | 'secondary' | 'tertiary';
    textAlign?: 'left' | 'center' | 'right';
}

const CustomText = ({ option, textAlign, children, className, ...props }: Props) => {
    const colorClass = {
        primary: 'text-orange-900 text-5xl',
        secondary: 'text-white/80 text-5xl',
        tertiary: 'text-gray-400/80 text-4xl',
    }[option || 'primary'];

    const textAlignClass = {
        left: 'text-left',
        center: 'text-center',
        right: 'text-right',
    }[textAlign || 'right'];

    return (
        <Text className={`${colorClass} ${textAlignClass} ${className} px-5 py-2 rounded-2xl font-work-medium bg-blue-500/10`}
            numberOfLines={1}
            adjustsFontSizeToFit
            {...props}
        >
            {children}
        </Text>
    );
};

export default CustomText;