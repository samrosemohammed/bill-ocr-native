import { Text, TouchableOpacity, View } from "react-native";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "expo-router";
import { Controller, useForm } from "react-hook-form";

import { AuthButton } from "../components/auth-button";
import { AuthHeader } from "../components/auth-header";
import { AuthInput } from "../components/auth-input";

import { AuthCTA } from "../components/auth-cta";
import { AuthWrapper } from "../components/auth-wrapper";
import { LoginInput, loginSchema } from "../schemas/auth.schema";
import { authService } from "../services/auth.service";

export default function LoginScreen() {
  const router = useRouter();

  const {
    control,
    handleSubmit,
    setError,
    clearErrors,
    formState: { errors, isSubmitting },
  } = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = async ({ email, password }: LoginInput) => {
    clearErrors("root.server");

    try {
      const { error } = await authService.loginWithEmail(email, password);

      if (error) {
        setError("root.server", {
          message: error.message || "Invalid email or password.",
        });
        return;
      }

      // Session updates and protected layout handles navigation.
    } catch {
      setError("root.server", {
        message: "Could not reach the server. Check your connection.",
      });
    }
  };

  const submitForm = () => {
    handleSubmit(onSubmit)();
  };

  return (
    <AuthWrapper>
      <AuthHeader
        title="Welcome Back!"
        description="Sign in to continue to your Bill OCR account."
      />

      {/* Email */}
      <Controller
        control={control}
        name="email"
        render={({ field: { onChange, onBlur, value } }) => (
          <AuthInput
            label="Email Address"
            placeholder="me@gmail.com"
            value={value}
            onChangeText={onChange}
            onBlur={onBlur}
            error={errors.email?.message}
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
            autoComplete="email"
          />
        )}
      />

      {/* Password */}
      <Controller
        control={control}
        name="password"
        render={({ field: { onChange, onBlur, value } }) => (
          <AuthInput
            label="Password"
            placeholder="Enter your password"
            value={value}
            onChangeText={onChange}
            onBlur={onBlur}
            error={errors.password?.message}
            isPassword
            autoComplete="current-password"
            onSubmitEditing={submitForm}
            returnKeyType="go"
          />
        )}
      />

      {/* Forgot Password */}
      <View className="items-end mb-6">
        <TouchableOpacity onPress={() => router.push("/forgot-password")}>
          <Text className="text-primary font-semibold">Forgot Password?</Text>
        </TouchableOpacity>
      </View>

      {/* Server Error */}
      {errors.root?.server ? (
        <Text className="text-destructive text-sm mb-4">
          {errors.root.server.message}
        </Text>
      ) : null}

      {/* Login Button */}
      <AuthButton title="Sign In" loading={isSubmitting} onPress={submitForm} />

      {/* Sign Up */}
      <AuthCTA
        message="Don't have an account?"
        actionText="Sign Up"
        onPress={() => router.push("/(auth)/sign-up")}
      />
    </AuthWrapper>
  );
}
