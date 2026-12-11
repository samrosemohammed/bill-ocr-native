import { Text } from "react-native";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "expo-router";
import { Controller, useForm } from "react-hook-form";

import { AuthButton } from "../components/auth-button";
import { AuthHeader } from "../components/auth-header";
import { AuthInput } from "../components/auth-input";

import {
  forgotPasswordSchema,
  type ForgotPasswordInput,
} from "../schemas/auth.schema";

import { AuthCTA } from "../components/auth-cta";
import { AuthWrapper } from "../components/auth-wrapper";
import { authService } from "../services/auth.service";

export default function ForgotPasswordScreen() {
  const router = useRouter();

  const {
    control,
    handleSubmit,
    setError,
    clearErrors,
    formState: { errors, isSubmitting },
  } = useForm<ForgotPasswordInput>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: { email: "" },
  });

  const onSubmit = async ({ email }: ForgotPasswordInput) => {
    clearErrors("root.server");

    try {
      const { error } = await authService.requestPasswordReset(email);

      if (error) {
        setError("root.server", {
          message: error.message || "Could not send reset code.",
        });
        return;
      }

      router.push({
        pathname: "/(auth)/reset-password",
        params: { email },
      });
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
        title="Forgot your password?"
        description="Enter your email and we'll send you a reset code."
      />

      <Controller
        control={control}
        name="email"
        render={({ field: { onChange, onBlur, value } }) => (
          <AuthInput
            label="Email Address"
            placeholder="Enter your email"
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

      {errors.root?.server ? (
        <Text className="text-destructive text-sm mb-4">
          {errors.root.server.message}
        </Text>
      ) : null}

      <AuthButton
        title="Send Reset Code"
        loading={isSubmitting}
        onPress={submitForm}
      />

      <AuthCTA
        message="Remember your password?"
        actionText="Log in"
        onPress={() => router.replace("/(auth)/login")}
      />
    </AuthWrapper>
  );
}
