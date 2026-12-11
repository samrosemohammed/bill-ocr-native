import { authClient } from "@/lib/auth-client";
import { LoginInput, loginSchema } from "@/schemas/auth";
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

export default function LoginScreen() {
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter();

  const {
    control,
    handleSubmit,
    setError,
    clearErrors,
    formState: { errors, isSubmitting },
  } = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
    mode: "onSubmit",
    reValidateMode: "onChange",
  });

  const onSubmit = async ({ email, password }: LoginInput) => {
    clearErrors("root.server");

    try {
      // email is already trimmed by the schema
      const { data, error } = await authClient.signIn.email({
        email,
        password,
      });

      if (error) {
        if (error.status === 403) {
          // Email not verified. The server just sent a new code.
          // router.push({ pathname: "/verify-email", params: { email } });
          setError("root.server", {
            message: "Please verify your email first. We sent you a new code.",
          });
        } else {
          setError("root.server", {
            message: error.message || "Invalid email or password.",
          });
        }
        return;
      }

      console.log("Login successful:", data);
      // On success the session updates and the protected layout opens the app.
    } catch {
      setError("root.server", {
        message: "Could not reach the server. Check your connection.",
      });
    }
  };

  const handleGoogleLogin = () => {
    // TODO: Implement Google authentication.
  };

  const handleForgotPassword = () => {
    router.push("/forgot-password");
  };

  const handleSignUp = () => {
    router.push("/sign-up");
  };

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
      >
        <View className="w-full max-w-sm self-center">
          {/* Brand */}
          <AuthShell
            title="Welcome Back!"
            description="Sign in to continue to your bill ocr account"
          />

          {/* Email */}
          <View className="mb-5">
            <Text className="text-foreground font-semibold mb-2">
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
                  placeholder="me@gmail.com"
                  placeholderTextColor="#9CA3AF"
                  keyboardType="email-address"
                  autoCapitalize="none"
                  autoCorrect={false}
                  autoComplete="email"
                  textContentType="emailAddress"
                  returnKeyType="next"
                  className={`bg-card border rounded-xl px-4 py-4 text-card-foreground ${
                    errors.email ? "border-destructive" : "border-input"
                  }`}
                />
              )}
            />
            {errors.email ? (
              <Text className="text-destructive text-sm mt-1">
                {errors.email.message}
              </Text>
            ) : null}
          </View>

          {/* Password */}
          <View className="mb-4">
            <Text className="text-foreground font-semibold mb-2">Password</Text>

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
                    autoComplete="current-password"
                    returnKeyType="go"
                    onSubmitEditing={submitForm}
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
            ) : null}
          </View>

          {/* Remember / Forgot */}
          <View className="flex-row justify-end items-center mb-7">
            <TouchableOpacity onPress={handleForgotPassword}>
              <Text className="text-primary font-semibold">
                Forgot Password?
              </Text>
            </TouchableOpacity>
          </View>

          {/* Server error */}
          {errors.root?.server ? (
            <Text className="text-destructive mb-4">
              {errors.root.server.message}
            </Text>
          ) : null}

          {/* Sign In */}
          <TouchableOpacity
            onPress={submitForm}
            disabled={isSubmitting}
            className="bg-primary rounded-xl py-4 items-center"
          >
            <Text className="text-primary-foreground font-bold text-base">
              {isSubmitting ? "Signing in..." : "Sign In"}
            </Text>
          </TouchableOpacity>

          {/* Sign Up */}
          <View className="flex-row justify-center mt-8">
            <Text className="text-muted-foreground">
              Don't have an account?{" "}
            </Text>

            <TouchableOpacity onPress={handleSignUp}>
              <Text className="text-primary font-bold">Sign Up</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
