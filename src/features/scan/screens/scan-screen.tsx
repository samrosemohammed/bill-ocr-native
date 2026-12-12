import * as ImagePicker from "expo-image-picker";
import { useRouter } from "expo-router";
import { Camera, Image as ImageIcon } from "lucide-react-native";
import { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Image,
  Linking,
  Pressable,
  ScrollView,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useThemeColors } from "@/lib/theme";

import { useUploadBill } from "../hooks/use-upload-bill";
import { prepareImage, type PreparedImage } from "../lib/prepare-image";

export default function ScanScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const colors = useThemeColors();
  const upload = useUploadBill();

  const [photo, setPhoto] = useState<PreparedImage | null>(null);
  const [preparing, setPreparing] = useState(false);
  const [pickError, setPickError] = useState("");

  const handleAsset = async (asset: ImagePicker.ImagePickerAsset) => {
    setPickError("");
    setPreparing(true);
    try {
      setPhoto(await prepareImage(asset.uri, asset.width, asset.height));
    } catch (e) {
      setPickError(
        e instanceof Error ? e.message : "Could not prepare this photo.",
      );
    } finally {
      setPreparing(false);
    }
  };

  const takePhoto = async () => {
    const permission = await ImagePicker.requestCameraPermissionsAsync();
    if (!permission.granted) {
      Alert.alert(
        "Camera access needed",
        "Allow camera access in Settings to photograph bills.",
        [
          { text: "Cancel", style: "cancel" },
          { text: "Open Settings", onPress: () => Linking.openSettings() },
        ],
      );
      return;
    }
    const result = await ImagePicker.launchCameraAsync({
      mediaTypes: ["images"],
      quality: 1,
    });
    if (!result.canceled) await handleAsset(result.assets[0]);
  };

  const chooseFromGallery = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      quality: 1,
    });
    if (!result.canceled) await handleAsset(result.assets[0]);
  };

  const discard = () => {
    upload.reset();
    setPhoto(null);
    setPickError("");
  };

  const send = () => {
    if (!photo) return;
    upload.mutate(photo.uri, {
      onSuccess: (data) => {
        setPhoto(null);
        router.push({
          pathname: "/bills/[id]",
          params: { id: String(data.id) },
        });
      },
    });
  };

  const error = pickError || (upload.isError ? upload.error.message : "");
  console.log(error);
  return (
    <ScrollView
      className="flex-1 bg-background"
      contentContainerStyle={{
        flexGrow: 1,
        padding: 20,
        paddingTop: insets.top + 16,
      }}
    >
      <Text className="text-2xl font-bold text-foreground">Scan a bill</Text>
      <Text className="mt-1 text-muted-foreground">
        Lay the bill flat in good light and fill the frame.
      </Text>

      {preparing ? (
        <View className="flex-1 items-center justify-center gap-3">
          <ActivityIndicator color={colors.primary} />
          <Text className="text-muted-foreground">Preparing photo...</Text>
        </View>
      ) : photo ? (
        <View className="mt-6 flex-1 gap-4">
          <View className="flex-1 overflow-hidden rounded-2xl border border-border bg-card">
            <Image
              source={{ uri: photo.uri }}
              resizeMode="contain"
              style={{ flex: 1, minHeight: 280 }}
            />
          </View>
          <Text className="text-center text-xs text-muted-foreground">
            {photo.width} × {photo.height} · {Math.round(photo.bytes / 1024)} KB
          </Text>

          {error ? (
            <Text className="text-center text-destructive">{error}</Text>
          ) : null}

          {upload.isPending ? (
            <View className="items-center gap-3">
              <ActivityIndicator color={colors.primary} />
              <Text className="text-center text-muted-foreground">
                Reading your bill. This can take a minute, so keep the app open.
              </Text>
              <Pressable onPress={upload.cancel} className="px-4 py-2">
                <Text className="font-semibold text-primary">Cancel</Text>
              </Pressable>
            </View>
          ) : (
            <View className="gap-3">
              <Pressable
                onPress={send}
                className="items-center rounded-xl bg-primary py-4"
              >
                <Text className="text-base font-bold text-primary-foreground">
                  {upload.isError ? "Try again" : "Use this photo"}
                </Text>
              </Pressable>
              <Pressable
                onPress={discard}
                className="items-center rounded-xl border border-border bg-card py-4"
              >
                <Text className="font-semibold text-card-foreground">
                  Retake
                </Text>
              </Pressable>
            </View>
          )}
        </View>
      ) : (
        <View className="mt-8 gap-4">
          {error ? <Text className="text-destructive">{error}</Text> : null}

          <Pressable
            onPress={takePhoto}
            className="flex-row items-center justify-center gap-3 rounded-2xl bg-primary py-5"
          >
            <Camera color="#FFFFFF" size={22} />
            <Text className="text-base font-bold text-primary-foreground">
              Take a photo
            </Text>
          </Pressable>

          <Pressable
            onPress={chooseFromGallery}
            className="flex-row items-center justify-center gap-3 rounded-2xl border border-border bg-card py-5"
          >
            <ImageIcon color={colors.primary} size={22} />
            <Text className="text-base font-semibold text-card-foreground">
              Choose from gallery
            </Text>
          </Pressable>
        </View>
      )}
    </ScrollView>
  );
}
