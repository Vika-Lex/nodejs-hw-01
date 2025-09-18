import { createFakeContact } from '../utils/createFakeContact.js';
import { readContacts } from '../utils/readContacts.js';
import { writeContacts } from '../utils/writeContacts.js';

const generateContacts = async (number) => {
  const createdContacts = [];
  for (let i = 0; i < number; i++) {
    createdContacts.push(createFakeContact());
  }
  const readedContacts = await readContacts();
  writeContacts([...readedContacts, ...createdContacts]);
};

generateContacts(5);
