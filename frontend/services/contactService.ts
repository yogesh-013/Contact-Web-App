
import { Contact } from '../../types';

const API_BASE_URL = '/api/contacts';

export const contactService = {
  async getContacts(): Promise<Contact[]> {
    const response = await fetch(API_BASE_URL);
    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || 'Failed to fetch contacts');
    }
    const result = await response.json();
    // APIResponse structure: { statusCode, data, message, success }
    const data = result.data;
    // MongoDB uses _id, we map it to id for our frontend types
    return data.map((item: any) => ({
      ...item,
      id: item._id,
    }));
  },

  async saveContact(contact: Omit<Contact, 'id' | 'createdAt'>): Promise<Contact> {
    const response = await fetch(API_BASE_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(contact),
    });
    console.log('Save contact response status:', response.status); // Debugging line
    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || 'Failed to save contact');
    }
    const result = await response.json();
    const item = result.data;
    return {
      ...item,
      id: item._id,
    };
  },

  async deleteContact(id: string): Promise<void> {
    const response = await fetch(`${API_BASE_URL}/${id}`, {
      method: 'DELETE',
    });
    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || 'Failed to delete contact');
    }
  },

  
};
