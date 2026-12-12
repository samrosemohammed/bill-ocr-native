import { zodResolver } from "@hookform/resolvers/zod";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Controller, useForm } from "react-hook-form";

import { Text } from "react-native";

import { AuthButton } from "../components/auth-button";
import { AuthCTA } from "../components/auth-cta";
import { AuthHeader } from "../components/auth-header";
import { AuthInput } from "../components/auth-input";
import { AuthWrapper } from "../components/auth-wrapper";
import {
  ResetPasswordInput,
  resetPasswordSchema,
} from "../schemas/auth.schema";
import { authService } from "../services/auth.service";

export default function ResetPasswordScreen() {
  const router = useRouter();

  const params = useLocalSearchParams<{ email: string }>();

  const email = Array.isArray(params.email) ? params.email[0] : params.email;

  const {
    control,
    handleSubmit,
    setError,
    clearErrors,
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
    clearErrors("root.server");

    try {
      const { error } = await authService.resetPassword(email, otp, password);

      if (error) {
        setError("root.server", {
          message: error.message || "Invalid or expired verification code.",
        });
        return;
      }

      router.replace("/(auth)/login");
    } catch (error) {
      console.error("Reset password error:", error);

      setError("root.server", {
        message: "Could not reach the server. Check your connection.",
      });
    }
  };

  const handleSendCode = () => {
    router.replace({
      pathname: "/(auth)/forgot-password",
      params: { email },
    });
  };

  const submitForm = () => {
    handleSubmit(onSubmit)();
  };

  return (
    <AuthWrapper>
      {/* Header */}
      <AuthHeader
        title="Reset your password"
        description="Enter the verification code we sent to your email."
      />

      {/* Email */}
      <Controller
        control={control}
        name="email"
        render={({ field: { value } }) => (
          <AuthInput
            label="Email Address"
            value={value}
            editable={false}
            keyboardType="email-address"
            autoCapitalize="none"
          />
        )}
      />

      {/* Verification Code */}
      <Controller
        control={control}
        name="otp"
        render={({ field: { onChange, onBlur, value } }) => (
          <AuthInput
            label="Verification Code"
            value={value}
            onChangeText={(text) =>
              onChange(text.replace(/[^0-9]/g, "").slice(0, 6))
            }
            onBlur={onBlur}
            placeholder="1 2 3 4 5 6"
            keyboardType="number-pad"
            maxLength={6}
            textAlign="center"
            error={errors.otp?.message}
            className="text-xl tracking-widest"
          />
        )}
      />

      {/* New Password */}
      <Controller
        control={control}
        name="password"
        render={({ field: { onChange, onBlur, value } }) => (
          <AuthInput
            label="New Password"
            value={value}
            onChangeText={onChange}
            onBlur={onBlur}
            placeholder="Enter your new password"
            isPassword
            autoCapitalize="none"
            autoComplete="new-password"
            error={errors.password?.message}
          />
        )}
      />

      {!errors.password && (
        <Text className="text-sm text-muted-foreground -mt-3 mb-5">
          At least 8 characters, one uppercase letter and one number.
        </Text>
      )}

      {/* Confirm Password */}
      <Controller
        control={control}
        name="confirmPassword"
        render={({ field: { onChange, onBlur, value } }) => (
          <AuthInput
            label="Confirm New Password"
            value={value}
            onChangeText={onChange}
            onBlur={onBlur}
            placeholder="Confirm your new password"
            isPassword
            autoCapitalize="none"
            autoComplete="new-password"
            error={errors.confirmPassword?.message}
          />
        )}
      />

      {/* Server Error */}
      {errors.root?.server && (
        <Text className="text-destructive text-sm mb-4">
          {errors.root.server.message}
        </Text>
      )}

      {/* Submit */}
      <AuthButton
        title="Reset Password"
        loading={isSubmitting}
        onPress={submitForm}
      />

      {/* Resend Code */}
      <AuthCTA
        message="No code?"
        actionText="Send a new one"
        onPress={handleSendCode}
      />
    </AuthWrapper>
  );
}
