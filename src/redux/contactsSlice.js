import { nanoid } from "nanoid";

const ADD_CONTACT = "contacts/addContact";
const REMOVE_CONTACT = "contacts/removeContact";

export const addContact = (name, number) => ({
  type: ADD_CONTACT,
  payload: {
    id: nanoid(),
    name,
    number,
  },
});

export const removeContact = (contactId) => ({
  type: REMOVE_CONTACT,
  payload: contactId,
});

const initialState = { items: [] };

export const contactReducer = (state = initialState, action) => {
  switch (action.type) {
    case ADD_CONTACT:
      return {
        ...state,
        items: [...state.items, action.payload],
      };
    case REMOVE_CONTACT:
      return {
        ...state,
        items: state.items.filter((contact) => contact.id !== action.payload),
      };
    default:
      return state;
  }
};

export const getContacts = (state) => state.contacts.items;
