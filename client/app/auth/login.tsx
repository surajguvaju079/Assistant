import { View, Text, TouchableOpacity, TextInput } from "react-native";
import React, { useEffect } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import SpinnerLoader from "@/components/ui/SpinnerLoader";

import { useRouter } from "expo-router";
import { loginSchema, loginSchemaType } from "@/schemas/loginSchema";
import auth from "@/api/auth";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { ResponseLoginType } from "@/types/auth";

const Login = () => {
  const router = useRouter();
  const [loading, setLoading] = React.useState(false);
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<loginSchemaType>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      username: "",
      password: "",
    },
  });
  useEffect(() => {
    async function checkToken() {
      const token = await AsyncStorage.getItem("token");
      if (!token) {
        return null;
      } else {
        router.replace("/(tabs)");
      }
    }
    checkToken();
  }, []);

  const onSubmit = async (data: loginSchemaType) => {
    console.log("Form Data:", data);
    setLoading(true);
    try {
      const response = (await auth.login(data)) as any;
      if (response?.success) {
        await AsyncStorage.setItem("token", response.token);
        router.replace("/");
      }
      console.log("Login successful", response);
    } catch (error) {
      console.error("Login error:", error);
    } finally {
      setLoading(false);
    }
  };
  return (
    <SafeAreaView className="flex-1 ">
      <View className="flex-1 bg-white px-6  py-10">
        <Text className="text-2xl font-bold mb-6 text-center">Login</Text>

        {/* Username */}
        <Text className="text-base font-medium mb-1">Username</Text>
        <Controller
          control={control}
          name="username"
          render={({ field: { onChange, value } }) => (
            <TextInput
              className="border border-gray-300 rounded-lg px-4 py-2 mb-1"
              value={value}
              onChangeText={onChange}
              placeholder="Enter username"
            />
          )}
        />
        {errors.username && (
          <Text className="text-red-500 mb-3">{errors.username.message}</Text>
        )}

        {/* Password */}
        <Text className="text-base font-medium mb-1">Password</Text>
        <Controller
          control={control}
          name="password"
          render={({ field: { onChange, value } }) => (
            <TextInput
              className="border border-gray-300 rounded-lg px-4 py-2 mb-1"
              secureTextEntry
              value={value}
              onChangeText={onChange}
              placeholder="Enter password"
            />
          )}
        />
        {errors.password && (
          <Text className="text-red-500 mb-3">{errors.password.message}</Text>
        )}

        {/* Submit Button */}
        <TouchableOpacity
          onPress={handleSubmit(onSubmit)}
          className="bg-blue-500 py-3 rounded-lg mt-4"
          disabled={loading}
        >
          <Text className="text-white text-center font-semibold">
            {loading ? <SpinnerLoader /> : "Login"}
          </Text>
        </TouchableOpacity>
        {/* Separator */}
        <View className="flex-row items-center my-6">
          <View className="flex-1 h-[1px] bg-gray-300" />
          <Text className="mx-2 text-gray-500">Have an account?</Text>
          <TouchableOpacity
            className="cursor-pointer"
            onPress={() => router.navigate("/auth/register")}
          >
            <Text className="text-blue-500 font-medium mr-2">Sign Up</Text>
          </TouchableOpacity>
          <View className="flex-1 h-[1px] bg-gray-300" />
        </View>

        {/* OR text */}
        <View className="flex-row items-center my-4">
          <View className="flex-1 h-[1px] bg-gray-300" />
          <Text className="mx-2 text-gray-500">OR</Text>
          <View className="flex-1 h-[1px] bg-gray-300" />
        </View>

        {/* Google Sign In Button */}
        <TouchableOpacity
          className="flex-row items-center justify-center bg-red-600 border border-gray-300 py-3 rounded-lg"
          onPress={() => console.log("Google Sign In")}
        >
          <Text className="text-white font-medium ">Sign in with Google</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default Login;
