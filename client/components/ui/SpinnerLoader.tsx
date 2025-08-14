// src/components/SpinnerLoader.tsx
import React from "react";
import { ActivityIndicator, View, Text } from "react-native";

interface SpinnerLoaderProps {
  text?: string;
  size?: "small" | "large";
  color?: string;
}

export default function SpinnerLoader({
  text = "Loading...",
  size = "small",
  color = "#222222", // Tailwind's blue-500
}: SpinnerLoaderProps) {
  return (
    <View className="flex-1 flex-row items-center justify-center ">
      {text ? <Text className=" text-gray-600 mr-3">{text}</Text> : null}
      <ActivityIndicator size={size} color={color} />
    </View>
  );
}
