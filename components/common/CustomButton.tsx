import React from 'react';
import { Text, TouchableOpacity } from 'react-native';

interface CustomButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'outline';
  disabled?: boolean;
  className?: string;
}

export const CustomButton: React.FC<CustomButtonProps> = ({
  title,
  onPress,
  variant = 'primary',
  disabled = false,
  className = '',
}) => {
  const getButtonStyle = () => {
    const baseStyle = 'py-3 px-6 rounded-lg items-center';
    
    switch (variant) {
      case 'secondary':
        return `${baseStyle} bg-gray-200 ${className}`;
      case 'outline':
        return `${baseStyle} border-2 border-primary ${className}`;
      default:
        return `${baseStyle} bg-primary ${className}`;
    }
  };

  const getTextStyle = () => {
    switch (variant) {
      case 'secondary':
        return 'text-gray-800 font-semibold';
      case 'outline':
        return 'text-primary font-semibold';
      default:
        return 'text-white font-semibold';
    }
  };

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled}
      className={`${getButtonStyle()} ${disabled ? 'opacity-50' : ''}`}
    >
      <Text className={getTextStyle()}>{title}</Text>
    </TouchableOpacity>
  );
};
