import { registerRootComponent } from 'expo';
import {configureStore, combineReducers} from '@reduxjs/toolkit';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { persistStore,persistReducer, PURGE, REGISTER, FLUSH, PERSIST, REHYDRATE } from 'redux-persist';
import AsyncStorage from '@react-native-async-storage/async-storage';
import authSliceReducer  from "@slices/authSlice"
import uiSliceReducer from   "@slices/uiSlice"
import { happyExamApi } from '@slices/happyExamApi';
import App from './App';


const authReducerConfig  = {
    key:"auth",
    storage:AsyncStorage

}
const authPersistReducer  = persistReducer(authReducerConfig, authSliceReducer);

const rootReducer = combineReducers({
   ui:uiSliceReducer,
   auth:authPersistReducer,
[happyExamApi.reducerPath] : happyExamApi.reducer
})




export const store  = configureStore({
    reducer:rootReducer,
    middleware:(getDefaultMiddleware)=>(
        getDefaultMiddleware({
            serializableCheck:{
                ignoreActions:[FLUSH,REHYDRATE, REGISTER, PURGE]
            }
        }).concat(happyExamApi.middleware)
    
    )
    
})

const persistor = persistStore(store);

function Root(){
    return(
       <Provider store={store}>
        <PersistGate loading={null} persistor={persistor}>
            <App/>
        </PersistGate>
       </Provider>
    )
}

registerRootComponent(Root);
