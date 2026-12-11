import { authClient } from "@/lib/auth-client";

export const authService = {
  async requestPasswordReset(email: string) {
    return authClient.emailOtp.requestPasswordReset({
      email,
    });
  },
  async loginWithEmail(email: string, password: string) {
    return authClient.signIn.email({
      email,
      password,
    });
  },
  async resetPassword(email: string, otp: string, password: string) {
    return authClient.emailOtp.resetPassword({
      email,
      otp,
      password,
    });
  },
  async signUpWithEmail(email: string, password: string, name: string) {
    return await authClient.signUp.email({
      name,
      email,
      password,
    });
  },
  async verifyEmail(email: string, otp: string) {
    return authClient.emailOtp.verifyEmail({
      email,
      otp,
    });
  },
  async resendVerificationCode(email: string) {
    return authClient.emailOtp.sendVerificationOtp({
      email,
      type: "sign-in",
    });
  },
};
