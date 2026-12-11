import {
  ActivityIndicator,
  Text,
  TouchableOpacity,
  TouchableOpacityProps,
} from "react-native";

interface AuthButtonProps extends TouchableOpacityProps {
  title: string;
  loading?: boolean;
}

export function AuthButton({
  title,
  loading = false,
  disabled,
  ...props
}: AuthButtonProps) {
  const isDisabled = disabled || loading;

  return (
    <TouchableOpacity
      {...props}
      disabled={isDisabled}
      activeOpacity={0.8}
      className={`bg-primary rounded-xl py-4 items-center justify-center ${
        isDisabled ? "opacity-60" : ""
      } ${props.className ?? ""}`}
    >
      {loading ? (
        <ActivityIndicator color="#FFFFFF" />
      ) : (
        <Text className="text-primary-foreground font-bold text-base">
          {title}
        </Text>
      )}
    </TouchableOpacity>
  );
}
