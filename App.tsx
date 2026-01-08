
import React, { useState, useEffect, useCallback } from 'react';
import ContactForm from './frontend/components/ContactForm';
import ContactList from './frontend/components/ContactList';
import Toast from './frontend/components/Toast';
import { contactService } from './frontend/services/contactService';
import { Contact, ToastState, SortField, SortOrder } from './types';

const App: React.FC = () => {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [sortField, setSortField] = useState<SortField>('createdAt');
  const [sortOrder, setSortOrder] = useState<SortOrder>('desc');
  const [toast, setToast] = useState<ToastState>({
    message: '',
    type: 'success',
    visible: false,
  });

  const showToast = (message: string, type: ToastState['type'] = 'success') => {
    setToast({ message, type, visible: true });
  };

  const loadContacts = useCallback(async () => {
    setIsLoading(true);
    try {
      const data = await contactService.getContacts();
      setContacts(data);
    } catch (error) {
      showToast('Failed to load contacts', 'error');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadContacts();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleAddContact = async (data: Omit<Contact, 'id' | 'createdAt'>) => {
    try {
      const newContact = await contactService.saveContact(data);
      setContacts(prev => [newContact, ...prev]);
      showToast('Contact saved successfully!');
    } catch (error) {
      showToast('Failed to save contact', 'error');
    }
  };

  const handleDeleteContact = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this contact?')) return;
    try {
      await contactService.deleteContact(id);
      setContacts(prev => prev.filter(c => c.id !== id));
      showToast('Contact deleted', 'info');
    } catch (error) {
      showToast('Failed to delete contact', 'error');
    }
  };

  

  const handleSort = (field: SortField) => {
    if (field === sortField) {
      setSortOrder(prev => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortField(field);
      setSortOrder('asc');
    }
  };

  const sortedContacts = [...contacts].sort((a, b) => {
    const factor = sortOrder === 'asc' ? 1 : -1;
    if (sortField === 'name') {
      return factor * a.name.localeCompare(b.name);
    }
    // createdAt is a string, convert to Date for proper comparison
    const dateA = new Date(a.createdAt).getTime();
    const dateB = new Date(b.createdAt).getTime();
    return factor * (dateA - dateB);
  });

  return (
    <div className="min-h-screen pb-20">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-40 backdrop-blur-md bg-white/90">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="bg-indigo-600 p-2 rounded-xl text-white">
              <i className="fas fa-id-card-alt text-xl"></i>
            </div>
            <h1 className="text-xl font-bold text-slate-800 tracking-tight">IntelliContact</h1>
          </div>
          <div className="hidden sm:flex items-center space-x-4">
            <div className="text-right">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Status</p>
              <p className="text-sm font-semibold text-green-500 flex items-center">
                <span className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></span>
                Connected
              </p>
            </div>
            <div className="h-8 w-px bg-slate-200"></div>
            <img src="https://picsum.photos/40/40" alt="Avatar" className="w-10 h-10 rounded-full border-2 border-slate-100" />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-6 pt-10">
        <div className="flex flex-col lg:flex-row gap-10">
          {/* Left Column - Form */}
          <div className="w-full lg:w-[400px] shrink-0">
            <div className="sticky top-24">
              <ContactForm onSubmit={handleAddContact} />
            </div>
          </div>

          {/* Right Column - List */}
          <div className="flex-1">
            <ContactList 
              contacts={sortedContacts}
              isLoading={isLoading}
              onDelete={handleDeleteContact}
              onSort={handleSort}
              sortField={sortField}
              sortOrder={sortOrder}
            />
          </div>
        </div>
      </main>

      {/* Toast Notification */}
      <Toast toast={toast} onClose={() => setToast(prev => ({ ...prev, visible: false }))} />

      {/* Footer Info */}
      <footer className="mt-20 border-t border-slate-100 pt-10 text-center">
        <p className="text-slate-400 text-sm">
          &copy; 2024 IntelliContact • Powered by Google Gemini
        </p>
      </footer>
    </div>
  );
};

export default App;
