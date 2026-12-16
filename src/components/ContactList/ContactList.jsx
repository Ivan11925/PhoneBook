import { useDispatch, useSelector } from "react-redux";
import { Contact, Text } from "./ContactList.styled";
import { getContacts } from "../../redux/contactsSlice";
import { getFilter } from "../../redux/filterSlice";
import { deleteContact } from "../../redux/operations";

function ContactList() {
  const contacts = useSelector(getContacts);
  const filter = useSelector(getFilter);
  const dispatch = useDispatch();

  return (
    <ul>
      {contacts
        .filter(({ name }) => name.toLowerCase().includes(filter.toLowerCase()))
        .map(({ id, name, number }) => (
          <Contact key={id}>
            <Text>
              {name}: {number}
            </Text>
            <button type="button" onClick={() => dispatch(deleteContact(id))}>
              Delete
            </button>
          </Contact>
        ))}
    </ul>
  );
}

export default ContactList;
