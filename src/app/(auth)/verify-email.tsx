import { authClient } from "@/lib/auth-client";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function VerifyEmailScreen() {
  const router = useRouter();
  const { email } = useLocalSearchParams<{ email: string }>();

  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleVerify = async () => {
    if (otp.length !== 6) {
      setErrorMessage("Please enter the 6-digit verification code.");
      return;
    }

    setLoading(true);
    setErrorMessage("");

    try {
      const { error } = await authClient.emailOtp.verifyEmail({
        email,
        otp,
      });

      if (error) {
        setErrorMessage(
          error.message || "Invalid or expired verification code.",
        );
        return;
      }

      // autoSignInAfterVerification is enabled.
      router.replace("/");
    } catch {
      setErrorMessage("Could not reach the server. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    setResending(true);
    setErrorMessage("");

    try {
      const { error } = await authClient.emailOtp.sendVerificationOtp({
        email,
        type: "sign-in",
      });

      if (error) {
        setErrorMessage(error.message || "Could not resend verification code.");
      }
    } catch {
      setErrorMessage("Could not reach the server.");
    } finally {
      setResending(false);
    }
  };

  return (
    <KeyboardAvoidingView
      className="flex-1 bg-background"
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <View className="flex-1 justify-center px-6">
        <Text className="text-2xl font-bold text-foreground text-center">
          Verify your email
        </Text>

        <Text className="text-muted-foreground text-center mt-3 mb-8">
          We sent a 6-digit verification code to{"\n"}
          <Text className="font-semibold text-foreground">{email}</Text>
        </Text>

        <TextInput
          value={otp}
          onChangeText={(value) => {
            setOtp(value.replace(/[^0-9]/g, "").slice(0, 6));
            setErrorMessage("");
          }}
          keyboardType="number-pad"
          maxLength={6}
          placeholder="000000"
          placeholderTextColor="#9CA3AF"
          textAlign="center"
          className="bg-card border border-input rounded-xl px-4 py-5 text-2xl tracking-[8px] text-card-foreground"
        />

        {errorMessage ? (
          <Text className="text-destructive text-sm mt-3 text-center">
            {errorMessage}
          </Text>
        ) : null}

        <TouchableOpacity
          onPress={handleVerify}
          disabled={loading || otp.length !== 6}
          className="bg-primary rounded-xl py-4 items-center mt-6"
        >
          <Text className="text-primary-foreground font-bold">
            {loading ? "Verifying..." : "Verify Email"}
          </Text>
        </TouchableOpacity>

        <View className="flex-row justify-center mt-7">
          <Text className="text-muted-foreground">
            Didn't receive the code?{" "}
          </Text>

          <TouchableOpacity onPress={handleResend} disabled={resending}>
            <Text className="text-primary font-bold">
              {resending ? "Sending..." : "Resend Code"}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}
