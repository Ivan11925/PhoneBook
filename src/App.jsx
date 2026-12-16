import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { GlobalStyle } from "./components/GlobalStyle";
import ContactForm from "./components/ContactForm/ContactForm";
import ContactList from "./components/ContactList/ContactList";
import Filter from "./components/Filter/Filter";
import { fetchContacts } from "./redux/operations";
import { getError, getIsLoading } from "./redux/contactsSlice";

function App() {
  const dispatch = useDispatch();
  const isLoading = useSelector(getIsLoading);
  const error = useSelector(getError);

  useEffect(() => {
    dispatch(fetchContacts());
  }, [dispatch]);

  return (
    <>
      <h1>Phonebook</h1>
      <ContactForm />
      <h2>Contacts</h2>
      <Filter />
      {isLoading && !error && <b>Request in progress...</b>}
      {error && <p>Error: {error}</p>}
      <ContactList />
      <GlobalStyle />
    </>
  );
}

export default App;
