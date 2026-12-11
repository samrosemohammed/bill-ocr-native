import { authClient } from "@/lib/auth-client";
import { ForgotPasswordInput, forgotPasswordSchema } from "@/schemas/auth";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "expo-router";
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

export default function ForgotPasswordScreen() {
  const router = useRouter();
  const [successMessage, setSuccessMessage] = useState("");

  const {
    control,
    handleSubmit,
    setError,
    clearErrors,
    formState: { errors, isSubmitting },
  } = useForm<ForgotPasswordInput>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: {
      email: "",
    },
    mode: "onSubmit",
    reValidateMode: "onChange",
  });

  const onSubmit = async ({ email }: ForgotPasswordInput) => {
    clearErrors("root.server");
    setSuccessMessage("");

    try {
      const { error } = await authClient.emailOtp.requestPasswordReset({
        email,
      });

      if (error) {
        setError("root.server", {
          message: error.message || "Could not send the verification code.",
        });
        return;
      }

      setSuccessMessage(
        "If an account exists for this email, a verification code will be sent.",
      );

      router.push({
        pathname: "/reset-password",
        params: { email },
      });
    } catch (error) {
      console.error("Forgot password error:", error);

      setError("root.server", {
        message: "Could not reach the server. Check your connection.",
      });
    }
  };

  // React Native compatible submit handler
  const submitForm = () => {
    handleSubmit(onSubmit)();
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
            title="Forgot your password?"
            description="Enter your email and we'll send you a reset code."
          />

          {/* Email */}
          <View className="mb-5">
            <Text className="mb-2 text-sm font-medium text-foreground">
              Email Address
            </Text>

            <Controller
              control={control}
              name="email"
              render={({ field: { onChange, onBlur, value } }) => (
                <TextInput
                  value={value}
                  onChangeText={onChange}
                  onBlur={onBlur}
                  placeholder="Enter your email"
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

          {/* Server Error */}
          {errors.root?.server && (
            <Text className="text-destructive text-sm mb-4">
              {errors.root.server.message}
            </Text>
          )}

          {/* Success */}
          {successMessage ? (
            <Text className="text-sm text-green-600 mb-4">
              {successMessage}
            </Text>
          ) : null}

          {/* Send Code */}
          <TouchableOpacity
            onPress={submitForm}
            disabled={isSubmitting}
            className={`bg-primary rounded-xl py-4 items-center ${
              isSubmitting ? "opacity-60" : ""
            }`}
          >
            <Text className="text-primary-foreground font-bold text-base">
              {isSubmitting ? "Sending code..." : "Send Reset Code"}
            </Text>
          </TouchableOpacity>

          {/* Back to Login */}
          <View className="flex-row justify-center mt-7">
            <Text className="text-muted-foreground">
              Remember your password?{" "}
            </Text>

            <TouchableOpacity onPress={() => router.replace("/login")}>
              <Text className="text-primary font-bold">Log in</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
