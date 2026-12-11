import { authClient } from "@/lib/auth-client";
import { SignUpInput, signUpSchema } from "@/schemas/auth";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "expo-router";
import { Eye, EyeOff } from "lucide-react-native";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import AuthShell from "../components/auth-shell";

export default function RegisterScreen() {
  const router = useRouter();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const {
    control,
    handleSubmit,
    setError,
    clearErrors,
    formState: { errors, isSubmitting },
  } = useForm<SignUpInput>({
    resolver: zodResolver(signUpSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
    mode: "onSubmit",
    reValidateMode: "onChange",
  });

  const onSubmit = async ({ name, email, password }: SignUpInput) => {
    clearErrors("root.server");

    try {
      const { data, error } = await authClient.signUp.email({
        name,
        email,
        password,
      });

      if (error) {
        setError("root.server", {
          message: error.message || "Could not create your account.",
        });
        return;
      }

      console.log("Registration successful:", data);

      // Navigate to email verification if enabled.
      router.replace({
        pathname: "/verify-email",
        params: { email },
      });
    } catch (error) {
      console.error("Registration error:", error);

      setError("root.server", {
        message: "Could not reach the server. Check your connection.",
      });
    }
  };

  // React Native compatible submit handler
  const submitForm = () => {
    handleSubmit(onSubmit)();
  };

  const handleLogin = () => {
    router.push("/login");
  };

  return (
    <KeyboardAvoidingView
      className="flex-1 bg-background"
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView
        contentContainerStyle={{
          flexGrow: 1,
          justifyContent: "center",
          paddingHorizontal: 14,
          paddingVertical: 28,
        }}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View className="w-full max-w-sm self-center">
          <AuthShell
            title="Create your account"
            description="Start reading bills in minutes."
          />

          {/* Full Name */}
          <View className="mb-5">
            <Text className="text-sm font-medium text-foreground mb-3">
              Full name
            </Text>

            <Controller
              control={control}
              name="name"
              render={({ field: { onChange, onBlur, value } }) => (
                <TextInput
                  value={value}
                  onChangeText={onChange}
                  onBlur={onBlur}
                  placeholder="Enter your full name"
                  placeholderTextColor="#9CA3AF"
                  autoCapitalize="words"
                  autoComplete="name"
                  className={`bg-card border rounded-xl px-4 py-4 text-card-foreground ${
                    errors.name ? "border-destructive" : "border-input"
                  }`}
                />
              )}
            />

            {errors.name && (
              <Text className="text-destructive text-sm mt-1">
                {errors.name.message}
              </Text>
            )}
          </View>

          {/* Email */}
          <View className="mb-5">
            <Text className="text-sm font-medium text-foreground mb-3">
              Email
            </Text>

            <Controller
              control={control}
              name="email"
              render={({ field: { onChange, onBlur, value } }) => (
                <TextInput
                  value={value}
                  onChangeText={onChange}
                  onBlur={onBlur}
                  placeholder="me@gmail.com"
                  placeholderTextColor="#9CA3AF"
                  keyboardType="email-address"
                  autoCapitalize="none"
                  autoCorrect={false}
                  autoComplete="email"
                  className={`bg-card border rounded-xl px-4 py-4 text-card-foreground ${
                    errors.email ? "border-destructive" : "border-input"
                  }`}
                />
              )}
            />

            {errors.email && (
              <Text className="text-destructive text-sm mt-1">
                {errors.email.message}
              </Text>
            )}
          </View>

          {/* Password */}
          <View className="mb-5">
            <Text className="text-sm font-medium text-foreground mb-3">
              New password
            </Text>

            <View
              className={`bg-card border rounded-xl px-4 flex-row items-center ${
                errors.password ? "border-destructive" : "border-input"
              }`}
            >
              <Controller
                control={control}
                name="password"
                render={({ field: { onChange, onBlur, value } }) => (
                  <TextInput
                    value={value}
                    onChangeText={onChange}
                    onBlur={onBlur}
                    placeholder="Enter your password"
                    placeholderTextColor="#9CA3AF"
                    secureTextEntry={!showPassword}
                    autoComplete="new-password"
                    autoCapitalize="none"
                    className="flex-1 py-4 text-card-foreground"
                  />
                )}
              />

              <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                {showPassword ? (
                  <EyeOff size={20} color="rgb(20, 71, 230)" />
                ) : (
                  <Eye size={20} color="rgb(20, 71, 230)" />
                )}
              </TouchableOpacity>
            </View>

            {errors.password ? (
              <Text className="text-destructive text-sm mt-1">
                {errors.password.message}
              </Text>
            ) : (
              <Text className="text-sm text-muted-foreground mt-2">
                At least 8 characters, one uppercase letter and one number.
              </Text>
            )}
          </View>

          {/* Confirm Password */}
          <View className="mb-5">
            <Text className="text-sm font-medium text-foreground mb-3">
              Confirm password
            </Text>

            <View
              className={`bg-card border rounded-xl px-4 flex-row items-center ${
                errors.confirmPassword ? "border-destructive" : "border-input"
              }`}
            >
              <Controller
                control={control}
                name="confirmPassword"
                render={({ field: { onChange, onBlur, value } }) => (
                  <TextInput
                    value={value}
                    onChangeText={onChange}
                    onBlur={onBlur}
                    placeholder="Confirm your password"
                    placeholderTextColor="#9CA3AF"
                    secureTextEntry={!showConfirmPassword}
                    autoComplete="new-password"
                    autoCapitalize="none"
                    className="flex-1 py-4 text-card-foreground"
                  />
                )}
              />

              <TouchableOpacity
                onPress={() => setShowConfirmPassword(!showConfirmPassword)}
              >
                {showConfirmPassword ? (
                  <EyeOff size={20} color="rgb(20, 71, 230)" />
                ) : (
                  <Eye size={20} color="rgb(20, 71, 230)" />
                )}
              </TouchableOpacity>
            </View>

            {errors.confirmPassword && (
              <Text className="text-destructive text-sm mt-1">
                {errors.confirmPassword.message}
              </Text>
            )}
          </View>

          {/* Server Error */}
          {errors.root?.server && (
            <Text className="text-destructive text-sm mb-4">
              {errors.root.server.message}
            </Text>
          )}

          {/* Sign Up */}
          <TouchableOpacity
            onPress={submitForm}
            disabled={isSubmitting}
            className={`bg-primary rounded-xl py-4 items-center ${
              isSubmitting ? "opacity-60" : ""
            }`}
          >
            <Text className="text-primary-foreground font-bold text-base">
              {isSubmitting ? "Creating account..." : "Sign Up"}
            </Text>
          </TouchableOpacity>

          {/* Login */}
          <View className="flex-row justify-center items-center mt-8">
            <Text className="text-sm text-muted-foreground">
              Already have an account?{" "}
            </Text>

            <TouchableOpacity onPress={handleLogin}>
              <Text className="text-primary font-bold">Log in</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
