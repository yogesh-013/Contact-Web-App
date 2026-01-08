import { Contact } from '../models/Contact.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { APIResponse } from '../utils/ApiResponse.js';
import { APIError } from '../utils/ApiError.js';

const getContacts = asyncHandler(async (req, res) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 });
    res.json(new APIResponse(200, contacts) );
  } catch (err) {
    res.status(500).json(new APIError(500 , 'Failed to fetch contacts'));
  }
});

const createContact = asyncHandler(async (req, res) => {
  const { name, email, phone, message } = req.body;

  // Check if required fields are missing
  if (!name || !email || !phone) {
    return res.status(400).json(new APIError(400, 'Missing required fields: name, email, and phone are required'));
  }
 
  const contact = new Contact({
    name,
    email,
    phone,
    message
  });
     console.log('Created contact instance:', contact);
  try {
    const newContact = await contact.save();
    res.status(201).json(new APIResponse(201, newContact));
  } catch (err) {
    res.status(500).json(new APIError(500, 'Failed to save contact due to backend issue'));
  }
})


const deleteContact = asyncHandler(async (req, res) => {
  try {
    await Contact.findByIdAndDelete(req.params.id);
    res.json(new APIResponse(200, { message: 'Contact deleted successfully' }) );
  } catch (err) {
    res.status(500).json(new APIError(500, err.message));
  }
} 
)

  export  { getContacts, createContact, deleteContact };


