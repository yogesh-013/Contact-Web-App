
import React, { useState, useEffect } from 'react';
import { Contact } from '../../types';

interface ContactFormProps {
  onSubmit: (data: Omit<Contact, 'id' | 'createdAt'>) => Promise<void>;
}

const ContactForm: React.FC<ContactFormProps> = ({ onSubmit }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isValid, setIsValid] = useState(false);

  const validate = () => {
    const newErrors: { [key: string]: string } = {};
    
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    
    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Invalid email format';
    }

    const phone = formData.phone.replace(/\s+/g, '');

if (!phone) {
  newErrors.phone = 'Phone is required';
} else if (!/^[0-9]{10}$/.test(phone)) {
  newErrors.phone = 'Phone number must be exactly 10 digits';
}

    setErrors(newErrors);
    setIsValid(Object.keys(newErrors).length === 0);
  };

  useEffect(() => {
    validate();
  }, [formData]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValid) return;

    setIsSubmitting(true);
    try {
      await onSubmit(formData);
      setFormData({ name: '', email: '', phone: '', message: '' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 h-full">
      <h2 className="text-2xl font-bold text-slate-800 mb-6 flex items-center">
        <span className="w-8 h-8 bg-indigo-100 text-indigo-600 rounded-lg flex items-center justify-center mr-3">
          <i className="fas fa-user-plus text-sm"></i>
        </span>
        Add New Contact
      </h2>
      
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="block text-sm font-semibold text-slate-600 mb-1">Full Name *</label>
          <input
            type="text"
            className={`w-full px-4 py-3 rounded-xl border transition-all duration-200 outline-none focus:ring-2 ${
              errors.name ? 'border-red-300 bg-red-50 focus:ring-red-100' : 'border-slate-200 focus:border-indigo-400 focus:ring-indigo-50'
            }`}
            placeholder="John Doe"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          />
          {errors.name && <p className="text-red-500 text-xs mt-1 font-medium">{errors.name}</p>}
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-600 mb-1">Email Address *</label>
          <input
            type="email"
            className={`w-full px-4 py-3 rounded-xl border transition-all duration-200 outline-none focus:ring-2 ${
              errors.email ? 'border-red-300 bg-red-50 focus:ring-red-100' : 'border-slate-200 focus:border-indigo-400 focus:ring-indigo-50'
            }`}
            placeholder="john@example.com"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          />
          {errors.email && <p className="text-red-500 text-xs mt-1 font-medium">{errors.email}</p>}
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-600 mb-1">Phone Number *</label>
          <input
            type="tel"
            className={`w-full px-4 py-3 rounded-xl border transition-all duration-200 outline-none focus:ring-2 ${
              errors.phone ? 'border-red-300 bg-red-50 focus:ring-red-100' : 'border-slate-200 focus:border-indigo-400 focus:ring-indigo-50'
            }`}
            placeholder="+1 234 567 8900"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
          />
          {errors.phone && <p className="text-red-500 text-xs mt-1 font-medium">{errors.phone}</p>}
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-600 mb-1">Message (Optional)</label>
          <textarea
            className="w-full px-4 py-3 rounded-xl border border-slate-200 outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-50 transition-all duration-200 h-24 resize-none"
            placeholder="How can we help?"
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          ></textarea>
        </div>

        <button
          type="submit"
          disabled={!isValid || isSubmitting}
          className={`w-full py-4 rounded-xl font-bold text-white shadow-lg transition-all transform active:scale-[0.98] ${
            !isValid || isSubmitting 
              ? 'bg-slate-300 cursor-not-allowed' 
              : 'bg-indigo-600 hover:bg-indigo-700 hover:shadow-indigo-200'
          }`}
        >
          {isSubmitting ? (
            <span className="flex items-center justify-center">
              <i className="fas fa-circle-notch fa-spin mr-2"></i> Saving...
            </span>
          ) : 'Create Contact'}
        </button>
      </form>
    </div>
  );
};

export default ContactForm;
