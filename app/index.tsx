import { Text, View } from "react-native";

export default function Index() {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        margin: "auto",
      }}
    >
      <Text className="text-2xl max-w-xl w-full margin-auto font-semibold font-quicksand-bold text-wrap leading-normal text-primary">Food Delivery</Text>
      <Text className="text-xl max-w-xl w-full margin-auto font-semibold text-wrap leading-normal text-green-500">Mobile</Text>
      <Text className="text-2xl max-w-xl w-full margin-auto font-semibold text-wrap leading-normal text-green-500">Application</Text>
    </View>
  );
}
