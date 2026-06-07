import { BottomSheetBackdrop, BottomSheetModal, BottomSheetView } from "@gorhom/bottom-sheet";
import { useCallback,  useEffect,  useState } from "react";
import { Pressable, Text, TextInput, View, ActivityIndicator, Keyboard } from "react-native";
import Checekbox from "@components/checkbox/Checkbox";
import { reportInfo } from "@constant/appData";
import NormalButton from "src/components/button/NormalButton";

function ReportQuestion({user, reportSheet, isReportLoading, handleReportQuestion}){
   
const [checked, setChecked] = useState([])
const [inputValue, setInputValue] = useState();
const  [snapPointValue, setSnapPointValue] = useState("60%")
 
 const reportBackDrop = useCallback((props)=>(
    <BottomSheetBackdrop
    {...props}
    appearsOnIndex={0}
    disappearsOnIndex={-1}
    pressBehavior="close"

    />
 ))

 function handleChecked(id){
  setChecked((prev)=> !prev.includes(id) ? [...prev,id] : prev.filter((item)=> item !==id));
 }

 function onReport(){
if(!checked.length) return null;
const value = reportInfo.filter((item)=> checked.includes(item.id))?.map((item)=> (user?.userPreference?.language === "english" ? item?.value?.english : item?.value?.hindi))
 const  reportData = {value:value, description:(inputValue || null)}
 setChecked([]);
 handleReportQuestion(reportData);

}


useEffect(()=>{
const show =  Keyboard.addListener("keyboardDidShow", (e)=>{
   setSnapPointValue("95%"); 
})

const hide = Keyboard.addListener("keyboardDidHide",()=>{
  setSnapPointValue("60%");
})

return  ()=>{
   show.remove();
   hide.remove();
}
},[])

    return(
       <BottomSheetModal 
       ref={reportSheet}
        snapPoints={[snapPointValue]} 
        backdropComponent={reportBackDrop} 
        enableDynamicSizing={false}
        stackBehavior="push"
        >

        <BottomSheetView>
          <View className =" py-5 gap-8">

            <Text className ="font-cofosansMedium text-xl text-center">New Ticket</Text>
             <View className = " gap-3 px-5">
               {
                  reportInfo.map((item)=>{
                     return (
                        <Pressable key={item.id} onPress={()=>handleChecked(item.id)} >
                           <Checekbox checked ={checked.includes(item.id)} value={user?.userPreference?.language === "english" ? item.value.english : item.value.hindi}  />
                        </Pressable>
                     )
                  })
               }
             </View>
           <TextInput onChangeText={setInputValue} multiline={true}  placeholder="Describe your problem"  className =" w-9/10 h-24 border-solid border-2 border-gray-200 rounded-2xl self-center px-4 font-cofosansMedium focus:border-blue-B500 " style={{textAlignVertical:"top"}} />

           <View className =" items-center ">
            <NormalButton pressableColor={`w-9/10 ${checked.length ? "bg-sky-400" : "bg-gray-100"}`} text={` font-cofosansMedium text-lg ${checked.length ? "text-white":"text-gray-400"}`} onClick={onReport}>{isReportLoading ? <ActivityIndicator size={24} color={"#fff"} /> : "Report"}</NormalButton> 
           </View>

          </View>
        </BottomSheetView>
       </BottomSheetModal>
    )
}


export default ReportQuestion;