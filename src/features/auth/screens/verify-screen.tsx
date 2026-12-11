import { useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import { Text } from "react-native";

import { AuthButton } from "../components/auth-button";
import { AuthCTA } from "../components/auth-cta";
import { AuthHeader } from "../components/auth-header";
import { AuthInput } from "../components/auth-input";
import { AuthWrapper } from "../components/auth-wrapper";
import { authService } from "../services/auth.service";

export default function VerifyEmailScreen() {
  const router = useRouter();
  const { email } = useLocalSearchParams<{ email: string }>();

  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const handleVerify = async () => {
    if (otp.length !== 6) {
      setErrorMessage("Please enter the 6-digit verification code.");
      return;
    }

    setLoading(true);
    setErrorMessage("");
    setSuccessMessage("");

    try {
      const { error } = await authService.verifyEmail(email, otp);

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
    setSuccessMessage("");

    try {
      const { error } = await authService.resendVerificationCode(email);

      if (error) {
        setErrorMessage(error.message || "Could not resend verification code.");
        return;
      }

      setSuccessMessage("A new verification code has been sent.");
      setOtp("");
    } catch {
      setErrorMessage("Could not reach the server. Please try again.");
    } finally {
      setResending(false);
    }
  };

  return (
    <AuthWrapper>
      <AuthHeader
        title="Verify your email"
        description="We sent a 6-digit verification code to your email address."
      />

      <Text className="text-center text-foreground font-semibold mb-6">
        {email}
      </Text>

      <AuthInput
        label="Verification Code"
        value={otp}
        onChangeText={(value) => {
          setOtp(value.replace(/[^0-9]/g, "").slice(0, 6));
          setErrorMessage("");
          setSuccessMessage("");
        }}
        placeholder="000000"
        keyboardType="number-pad"
        maxLength={6}
        textAlign="center"
        className="text-2xl tracking-[8px]"
        returnKeyType="done"
        onSubmitEditing={handleVerify}
      />

      {errorMessage ? (
        <Text className="text-destructive text-sm text-center mb-4">
          {errorMessage}
        </Text>
      ) : null}

      {successMessage ? (
        <Text className="text-green-600 text-sm text-center mb-4">
          {successMessage}
        </Text>
      ) : null}

      <AuthButton
        title="Verify Email"
        loading={loading}
        disabled={otp.length !== 6}
        onPress={handleVerify}
      />

      <AuthCTA
        message="Didn't receive the code?"
        actionText={resending ? "Sending..." : "Resend Code"}
        onPress={handleResend}
      />
    </AuthWrapper>
  );
}
