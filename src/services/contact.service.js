import Contact from "../models/contact.model.js";

// ADD Contact
export const addContact = async (contactData) => {
  return await Contact.create(contactData);
};

// GET ALL Contacts
export const getAllContacts = async () => {
  return await Contact.findAll();
};

// GET Contact BY ID
export const getContactById = async (id) => {
  const contact = await Contact.findByPk(id);
  if (!contact) throw new Error("Contact not found");
  return contact;
};

// UPDATE Contact
export const updateContact = async (id, contactData) => {
  const contact = await getContactById(id);

  contact.phoneNumber = contactData.phoneNumber;
  contact.facebookLink = contactData.facebookLink;
  contact.tiktokLink = contactData.tiktokLink;
  contact.instaLink = contactData.instaLink;
  contact.location = contactData.location;
  contact.email = contactData.email;

  await contact.save();
  return contact;
};

// DELETE Contact
export const deleteContact = async (id) => {
  const contact = await getContactById(id);
  await contact.destroy();
};
