import { getCategory } from "@/constants/categories";
import Ionicons from "@expo/vector-icons/Ionicons";
import { View } from "react-native";

export function CategoryIcon({ id, size = 36 }: { id: string; size?: number }) {
  const cat = getCategory(id);
  return (
    <View
      style={{
        width: size,
        height: size,
        borderRadius: size * 0.32,
        backgroundColor: cat.color + "29",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Ionicons name={cat.icon} size={size * 0.55} color={cat.color} />
    </View>
  );
}
