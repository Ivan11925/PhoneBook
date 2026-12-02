import { createSlice } from "@reduxjs/toolkit";
import { nanoid } from "nanoid";
import { persistReducer } from "redux-persist";
import storage from "redux-persist/es/storage";

 const contactsSlice = createSlice({
  name: "contacts",
  initialState: { items: [] },

  reducers: {
    addContact: {
      prepare(name, number) {
        return {
          payload: {
            id: nanoid(),
            name,
            number,
          },
        };
      },
      reducer(state, action) {
        state.items.push(action.payload);
      },
    },
    removeContact(state, action) {
      state.items = state.items.filter(
        (contact) => contact.id !== action.payload,
      );
    },
  },
});

const persistConfig = {
  key: "contacts",
  storage,
  whitelist: ["items"],
};

export const { addContact, removeContact } = contactsSlice.actions;

export const contactReducer = persistReducer(
  persistConfig,
  contactsSlice.reducer,
);

export const getContacts = (state) => state.contacts.items;
