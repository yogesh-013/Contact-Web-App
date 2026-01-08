
import React, { useState } from 'react';
import { Contact, SortField, SortOrder } from '../../types';

interface ContactListProps {
  contacts: Contact[];
  isLoading: boolean;
  onDelete: (id: string) => void;
  onSort: (field: SortField) => void;
  sortField: SortField;
  sortOrder: SortOrder;
}

const ContactList: React.FC<ContactListProps> = ({
  contacts,
  isLoading,
  onDelete,
  onSort,
  sortField,
  sortOrder,
}) => {
  if (isLoading && contacts.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-slate-400">
        <i className="fas fa-spinner fa-spin text-3xl mb-4 text-indigo-500"></i>
        <p className="font-medium">Loading contacts...</p>
      </div>
    );
  }

  if (contacts.length === 0) {
    return (
      <div className="bg-slate-50 border-2 border-dashed border-slate-200 rounded-2xl py-20 text-center">
        <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm">
          <i className="fas fa-address-book text-2xl text-slate-300"></i>
        </div>
        <h3 className="text-lg font-semibold text-slate-700">No contacts yet</h3>
        <p className="text-slate-500 max-w-xs mx-auto mt-2">Start by adding your first contact using the form on the left.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between mb-4 px-2">
        <h3 className="text-lg font-bold text-slate-800">
          Contacts ({contacts.length})
        </h3>
        <div className="flex space-x-2">
          <button 
            onClick={() => onSort('name')}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              sortField === 'name' 
                ? 'bg-indigo-600 text-white shadow-md' 
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            Name {sortField === 'name' && (sortOrder === 'asc' ? '↑' : '↓')}
          </button>
          <button 
            onClick={() => onSort('createdAt')}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              sortField === 'createdAt' 
                ? 'bg-indigo-600 text-white shadow-md' 
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            Date {sortField === 'createdAt' && (sortOrder === 'asc' ? '↑' : '↓')}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {contacts.map((contact) => (
          <div 
            key={contact.id} 
            className="group bg-white p-5 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md hover:border-indigo-100 transition-all duration-300"
          >
            <div className="flex justify-between items-start">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-indigo-50 to-blue-50 flex items-center justify-center text-indigo-600 font-bold text-lg border border-indigo-100">
                  {contact.name.charAt(0).toUpperCase()}
                </div>
                <div>
                  <h4 className="font-bold text-slate-800 text-lg leading-tight">{contact.name}</h4>
                  <div className="flex flex-wrap gap-x-4 gap-y-1 mt-1">
                    <span className="flex items-center text-slate-500 text-sm">
                      <i className="far fa-envelope mr-2 text-indigo-400"></i> {contact.email}
                    </span>
                    <span className="flex items-center text-slate-500 text-sm">
                      <i className="fas fa-phone-alt mr-2 text-indigo-400"></i> {contact.phone}
                    </span>
                  </div>
                </div>
              </div>
              <button 
                onClick={() => onDelete(contact.id)}
                className="opacity-0 group-hover:opacity-100 p-2 text-slate-300 hover:text-red-500 transition-all focus:outline-none"
                title="Delete Contact"
              >
                <i className="fas fa-trash-alt"></i>
              </button>
            </div>

            {contact.message && (
              <div className="mt-4 pt-4 border-t border-slate-50">
                <p className="text-slate-600 text-sm italic">"{contact.message}"</p>
              
              </div>
            )}
            
            <div className="mt-3 flex items-center justify-end text-[10px] text-slate-400 font-medium uppercase tracking-widest">
              Added {new Date(contact.createdAt).toLocaleDateString()}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ContactList;
