import { legacy_createStore as createStore, combineReducers } from "redux";
import { devToolsEnhancer } from "@redux-devtools/extension";
import { contactReducer } from "./contactsSlice";
import { filterReducer } from "./filterSlice";

const rootReducer = combineReducers({
  contacts: contactReducer,
  filter: filterReducer,
});

const enhancer = devToolsEnhancer();

export const store = createStore(rootReducer, enhancer);
