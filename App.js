
import "./global.css"
import  {SafeAreaProvider,SafeAreaView} from  "react-native-safe-area-context"
import { GestureHandlerRootView, } from "react-native-gesture-handler";
 import {BottomSheetModalProvider} from "@gorhom/bottom-sheet"
 import {Toaster} from  "sonner-native"
 import RootNavigation from "@navigation/RootNavigation";
 import { KeyboardProvider } from "react-native-keyboard-controller";
 


export default function App() {
  return (
    <SafeAreaProvider>
   <GestureHandlerRootView style={{flex:1}}>
    <BottomSheetModalProvider>
      <KeyboardProvider>
  <RootNavigation></RootNavigation>
</KeyboardProvider>
  </BottomSheetModalProvider>
  
  <Toaster toastOptions={{titleStyle:{ fontFamily:"cofosans-medium", fontSize:14}}} />
   </GestureHandlerRootView>
   </SafeAreaProvider>
   
  );
}

