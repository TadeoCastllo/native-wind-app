import CustomButton from "@/components/shared/CustomButton";
import CustomText from "@/components/shared/CustomText";
import { useCalculator } from "@/hooks/useCalculator";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { View } from "react-native";

const App = () => {
  const {
    formula,
    number,
    prevNumber,
    buildNumber,
    clean,
    toggleNegative,
    deleteLast,
    divideOperation,
    multiplyOperation,
    subtractOperation,
    addOperation,
    calculateResult,
  } = useCalculator();

  return (
    <SafeAreaProvider>
      <View className="bg-slate-900 h-full w-full flex flex-col gap-4 justify-around pt-10 pb-5 px-5">
        <View className="flex py-5 px-5 bg-blue-500/10">
          <CustomText option="secondary" textAlign="right">
            {formula}
          </CustomText>
        </View>

        {formula === number ? (
          <View className="flex py-5 px-5 bg-blue-500/10 h-20" />
        ) : (
          <View className="flex py-5 px-5 bg-blue-500/10">
            <CustomText
              option="secondary"
              textAlign="right"
              adjustsFontSizeToFit
              numberOfLines={1}
            >
              {prevNumber}
            </CustomText>
          </View>
        )}

        <View className="flex py-5 px-5 bg-blue-500/10">
          <CustomText
            option="primary"
            textAlign="right"
            adjustsFontSizeToFit
            numberOfLines={1}
          >
            {number}
          </CustomText>
        </View>

        {/* Fila 1 */}
        <View className="flex px-5 py-3 bg-blue-500/10 flex-row gap-4 justify-between">
          <CustomButton color="secondary" onPress={clean}>
            AC
          </CustomButton>
          <CustomButton color="secondary" onPress={toggleNegative}>
            +/-
          </CustomButton>
          <CustomButton color="secondary" onPress={deleteLast}>
            del
          </CustomButton>
          <CustomButton color="secondary" onPress={divideOperation}>
            ÷
          </CustomButton>
        </View>

        {/* Fila 2 */}
        <View className="flex px-5 py-3 bg-blue-500/10 flex-row gap-4 justify-between">
          <CustomButton color="primary" onPress={() => buildNumber("7")}>
            7
          </CustomButton>
          <CustomButton color="primary" onPress={() => buildNumber("8")}>
            8
          </CustomButton>
          <CustomButton color="primary" onPress={() => buildNumber("9")}>
            9
          </CustomButton>
          <CustomButton color="secondary" onPress={multiplyOperation}>
            *
          </CustomButton>
        </View>

        {/* Fila 3 */}
        <View className="flex px-5 py-3 bg-blue-500/10 flex-row gap-4 justify-between">
          <CustomButton color="primary" onPress={() => buildNumber("4")}>
            4
          </CustomButton>
          <CustomButton color="primary" onPress={() => buildNumber("5")}>
            5
          </CustomButton>
          <CustomButton color="primary" onPress={() => buildNumber("6")}>
            6
          </CustomButton>
          <CustomButton color="secondary" onPress={subtractOperation}>
            -
          </CustomButton>
        </View>

        {/* Fila 4 */}
        <View className="flex px-5 py-3 bg-blue-500/10 flex-row gap-4 justify-between">
          <CustomButton color="primary" onPress={() => buildNumber("1")}>
            1
          </CustomButton>
          <CustomButton color="primary" onPress={() => buildNumber("2")}>
            2
          </CustomButton>
          <CustomButton color="primary" onPress={() => buildNumber("3")}>
            3
          </CustomButton>
          <CustomButton color="secondary" onPress={addOperation}>
            +
          </CustomButton>
        </View>

        {/* Fila 5 */}
        <View className="flex px-5 py-3 bg-blue-500/10 flex-row gap-4 justify-between">
          <CustomButton color="primary" onPress={() => buildNumber("0")}>
            0
          </CustomButton>
          <CustomButton color="primary" onPress={() => buildNumber(".")}>
            .
          </CustomButton>
          <CustomButton color="primary" onPress={calculateResult}>
            =
          </CustomButton>
        </View>
      </View>
    </SafeAreaProvider>
  );
};

export default App;
