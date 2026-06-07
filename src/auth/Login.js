import { SafeAreaProvider,SafeAreaView } from "react-native-safe-area-context";
import { View, Text, TextInput, Pressable, Keyboard, ActivityIndicator} from "react-native";
import { useEffect, useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { loginInfo } from "@constant/appData";
import ShadowButton from "@components/button/ShadowButton";
import { useGetUserMutation } from "@slices/happyExamApi";
import { toastNetworkError } from "@utils/toast";
import Animated,{ useAnimatedStyle, useSharedValue , withSpring} from "react-native-reanimated";
import { HideIcon, ShowIcon } from "@svgicon/icons";
import { useNavigation } from "@react-navigation/native";


function Login(){

  const navigation = useNavigation();
  const [isFocused, setIsFocused]= useState();
  const [show,setShow] = useState(true);
  const [getUser, {isLoading, error:loginError}] = useGetUserMutation()
  const keyboardHeight = useSharedValue(0)
  
  const translateYStyle = useAnimatedStyle(()=>({
     transform:[{translateY: keyboardHeight.value}]
    }))

  const {
         handleSubmit,
         control,
         formState:{
            errors:formError
         }
    } = useForm()


    async function handleSubmitAndLogin(data){
      Keyboard.dismiss();

      try{
        const userData = await getUser(data).unwrap();
           userData.success  && navigation.replace("Dashboard")
      }
      catch(err){
        if(err.status === 0) return toastNetworkError(err.data.message);

      }
    }



     useEffect(()=>{
      const show =  Keyboard.addListener("keyboardDidShow", (e)=>{
           keyboardHeight.value = withSpring(-80, {duration:300});
       })

       const hide = Keyboard.addListener("keyboardDidHide", (e)=>{
           keyboardHeight.value = withSpring(0, {duration:300});
       })

       return ()=>{
        show.remove();
        hide.remove();
       }
     },[])

    return(
      <SafeAreaProvider>
        <SafeAreaView className="flex-1 bg-white">

          <View className ="flex-1 justify-center items-center">

            <Animated.View className = 'w-full relative gap-8 px-5' style={translateYStyle}>

            <View className ="gap-5">
             {
                loginInfo.map((item)=>{
                    return(
                        <View key={item.id} className ="w-full gap-2">
                        <Controller 
                        name={item.label}
                        control={control}
                        render={({field:{onChange, value}})=>(

                            <TextInput
                            placeholder={item.placeHolder}
                            inputMode={item.inputMode}
                            onFocus={()=>setIsFocused(item.id)}
                            secureTextEntry ={item.label === "password" && show}
                           placeholderTextColor="#ABA1A1"
                          className ={`w-full h-13 border border-solid ${isFocused === item.id ? " border-1.5 border-black-A950" :" border-gray-200"} px-4 rounded-xl font-cofosansMedium text-lg`}  value={value} onChangeText={onChange} 
                          
                          />
                        )}
                        rules={item.rules}
                        />
 
                       <Pressable className ="absolute top-5 right-5" onPress={()=> setShow((prev)=>!prev)}>
                        {
                        item.label === "password" &&  (show ? <HideIcon size={22} /> : <ShowIcon size={22} />) 
                        }
                        </Pressable>

          
                       {formError[item.label] && <Text className ="font-cofosansRegular text-red-500 px-1">{formError[item.label].message}</Text>}

                    </View>
                    )
                })
             }

             {/* APi Error */}
             { loginError?.status >= 400 && <Text className ="font-cofosansRegular text-red-500 px-1">{loginError.data.message}</Text> }

            </View>

              <View className ="items-center">
              <ShadowButton shadowView={"w-full bg-black-950"} pressableColor={" bg-black-800"} text={"text-white font-cofosansMedium text-lg"}  onClick={handleSubmit(handleSubmitAndLogin)}>
              {isLoading ? <ActivityIndicator color="#fff" /> : "Login"}
             </ShadowButton>

              </View>
          
            </Animated.View>



             </View>

        </SafeAreaView>
      </SafeAreaProvider>
    )
}

export default Login;
