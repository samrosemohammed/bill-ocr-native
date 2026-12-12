import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "expo-router";
import { Controller, useForm } from "react-hook-form";

import { Text } from "react-native";

import { AuthButton } from "../components/auth-button";
import { AuthCTA } from "../components/auth-cta";
import { AuthHeader } from "../components/auth-header";
import { AuthInput } from "../components/auth-input";
import { AuthWrapper } from "../components/auth-wrapper";
import { SignUpInput, signUpSchema } from "../schemas/auth.schema";
import { authService } from "../services/auth.service";

export default function RegisterScreen() {
  const router = useRouter();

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
      const { data, error } = await authService.signUpWithEmail(
        email,
        password,
        name,
      );

      if (error) {
        setError("root.server", {
          message: error.message || "Could not create your account.",
        });
        return;
      }

      console.log("Registration successful:", data);

      router.replace({
        pathname: "/(auth)/verify-email",
        params: { email },
      });
    } catch (error) {
      console.error("Registration error:", error);

      setError("root.server", {
        message: "Could not reach the server. Check your connection.",
      });
    }
  };

  const handleLogin = () => {
    router.replace("/(auth)/login");
  };

  const submitForm = () => {
    handleSubmit(onSubmit)();
  };

  return (
    <AuthWrapper>
      {/* Header */}
      <AuthHeader
        title="Create your account"
        description="Start reading bills in minutes."
      />

      {/* Full Name */}
      <Controller
        control={control}
        name="name"
        render={({ field: { onChange, onBlur, value } }) => (
          <AuthInput
            label="Full Name"
            placeholder="Enter your full name"
            value={value}
            onChangeText={onChange}
            onBlur={onBlur}
            error={errors.name?.message}
            autoCapitalize="words"
            autoComplete="name"
            returnKeyType="next"
          />
        )}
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
            returnKeyType="next"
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
            autoComplete="new-password"
            autoCapitalize="none"
            returnKeyType="next"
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
            label="Confirm Password"
            placeholder="Confirm your password"
            value={value}
            onChangeText={onChange}
            onBlur={onBlur}
            error={errors.confirmPassword?.message}
            isPassword
            autoComplete="new-password"
            autoCapitalize="none"
            returnKeyType="done"
            onSubmitEditing={submitForm}
          />
        )}
      />

      {/* Server Error */}
      {errors.root?.server && (
        <Text className="text-destructive text-sm mb-4">
          {errors.root.server.message}
        </Text>
      )}

      {/* Sign Up Button */}
      <AuthButton
        title="Create Account"
        loading={isSubmitting}
        onPress={submitForm}
      />

      {/* Login CTA */}
      <AuthCTA
        message="Already have an account?"
        actionText="Log in"
        onPress={handleLogin}
      />
    </AuthWrapper>
  );
}
