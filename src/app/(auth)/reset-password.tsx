import { authClient } from "@/lib/auth-client";
import { ResetPasswordInput, resetPasswordSchema } from "@/schemas/auth";
import { zodResolver } from "@hookform/resolvers/zod";
import { useLocalSearchParams, useRouter } from "expo-router";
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

export default function ResetPasswordScreen() {
  const router = useRouter();

  const params = useLocalSearchParams<{ email: string }>();

  const email = Array.isArray(params.email) ? params.email[0] : params.email;

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const {
    control,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<ResetPasswordInput>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: {
      email: email || "",
      otp: "",
      password: "",
      confirmPassword: "",
    },
    mode: "onSubmit",
    reValidateMode: "onChange",
  });

  const onSubmit = async ({ email, otp, password }: ResetPasswordInput) => {
    try {
      const { error } = await authClient.emailOtp.resetPassword({
        email,
        otp,
        password,
      });

      if (error) {
        setError("root.server", {
          message: error.message || "Invalid or expired verification code.",
        });
        return;
      }

      // Password reset successful.
      router.replace("/login");
    } catch (error) {
      console.error("Reset password error:", error);

      setError("root.server", {
        message: "Could not reach the server. Check your connection.",
      });
    }
  };

  // React Native compatible submit handler
  const submitForm = () => {
    handleSubmit(onSubmit)();
  };

  const handleSendCode = () => {
    router.replace("/forgot-password");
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
          padding: 24,
        }}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View className="w-full max-w-sm self-center">
          <AuthShell
            title="Reset your password"
            description="Enter the verification code we sent to your email."
          />

          {/* Email */}
          <View className="mb-5">
            <Text className="text-sm font-medium text-foreground mb-3">
              Email
            </Text>

            <Controller
              control={control}
              name="email"
              render={({ field: { value } }) => (
                <TextInput
                  value={value}
                  editable={false}
                  autoCapitalize="none"
                  keyboardType="email-address"
                  className="bg-card border border-input rounded-xl px-4 py-4 text-card-foreground opacity-70"
                />
              )}
            />
          </View>

          {/* OTP */}
          <View className="mb-5">
            <Text className="text-sm font-medium text-foreground mb-3">
              Verification Code
            </Text>

            <Controller
              control={control}
              name="otp"
              render={({ field: { onChange, onBlur, value } }) => (
                <TextInput
                  value={value}
                  onChangeText={(text) =>
                    onChange(text.replace(/[^0-9]/g, "").slice(0, 6))
                  }
                  onBlur={onBlur}
                  placeholder="1 2 3 4 5 6"
                  placeholderTextColor="#67787C"
                  keyboardType="number-pad"
                  maxLength={6}
                  textAlign="center"
                  className={`bg-card border rounded-xl px-4 py-4 text-card-foreground text-xl tracking-widest ${
                    errors.otp ? "border-destructive" : "border-input"
                  }`}
                />
              )}
            />

            {errors.otp && (
              <Text className="text-destructive text-sm mt-1">
                {errors.otp.message}
              </Text>
            )}
          </View>

          {/* New Password */}
          <View className="mb-5">
            <Text className="text-sm font-medium text-foreground mb-3">
              New Password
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
                    placeholder="Enter your new password"
                    placeholderTextColor="#67787C"
                    secureTextEntry={!showPassword}
                    autoCapitalize="none"
                    autoComplete="new-password"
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
              Confirm New Password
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
                    placeholder="Confirm your new password"
                    placeholderTextColor="#67787C"
                    secureTextEntry={!showConfirmPassword}
                    autoCapitalize="none"
                    autoComplete="new-password"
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

          {/* Reset Password */}
          <TouchableOpacity
            onPress={submitForm}
            disabled={isSubmitting}
            className={`bg-primary rounded-xl py-4 items-center ${
              isSubmitting ? "opacity-60" : ""
            }`}
          >
            <Text className="text-primary-foreground font-bold text-base">
              {isSubmitting ? "Resetting password..." : "Reset Password"}
            </Text>
          </TouchableOpacity>

          {/* Resend Code */}
          <View className="flex-row justify-center mt-8">
            <Text className="text-muted-foreground">No code? </Text>

            <TouchableOpacity onPress={handleSendCode}>
              <Text className="text-primary font-bold">Send a new one</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
