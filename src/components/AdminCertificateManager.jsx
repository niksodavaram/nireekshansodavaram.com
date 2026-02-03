import React, { useState, useEffect } from 'react';
import { useAdmin } from '@/context/AdminContext';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Plus, Trash2, Edit2, Check, X, Loader2, Save, LogOut, Award } from 'lucide-react';
import { toast } from '@/components/ui/use-toast';
import { getCertificates, addCertificate, updateCertificate, deleteCertificate } from '@/lib/supabaseClient';
import SEO from './SEO';

const AdminCertificateManager = () => {
  const { logout } = useAdmin();
  const navigate = useNavigate();
  
  const [certs, setCerts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [editId, setEditId] = useState(null);
  
  const initialFormState = {
    name: '',
    organization: '',
    issueDate: '',
    expiryDate: '',
    credentialUrl: '',
    badgeUrl: '',
    isLifetime: false
  };
  
  const [formData, setFormData] = useState(initialFormState);

  useEffect(() => {
    fetchCerts();
  }, []);

  const fetchCerts = async () => {
    try {
      setLoading(true);
      const data = await getCertificates();
      setCerts(data);
    } catch (error) {
      toast({ title: "Error", description: "Failed to load certificates", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const payload = {
        ...formData,
        expiryDate: formData.isLifetime ? null : formData.expiryDate
      };
      // Clean up temp field
      delete payload.isLifetime;

      if (isEditing) {
        await updateCertificate(editId, payload);
        toast({ title: "Updated", description: "Certificate updated successfully" });
      } else {
        await addCertificate(payload);
        toast({ title: "Added", description: "Certificate added successfully" });
      }
      
      resetForm();
      fetchCerts();
    } catch (error) {
      toast({ title: "Error", description: "Operation failed", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (cert) => {
    setIsEditing(true);
    setEditId(cert.id);
    setFormData({
      name: cert.name,
      organization: cert.organization,
      issueDate: cert.issueDate,
      expiryDate: cert.expiryDate || '',
      credentialUrl: cert.credentialUrl || '',
      badgeUrl: cert.badgeUrl || '',
      isLifetime: !cert.expiryDate
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this certificate?")) return;
    try {
      await deleteCertificate(id);
      toast({ title: "Deleted", description: "Certificate removed" });
      fetchCerts();
    } catch (error) {
      toast({ title: "Error", description: "Failed to delete", variant: "destructive" });
    }
  };

  const resetForm = () => {
    setIsEditing(false);
    setEditId(null);
    setFormData(initialFormState);
  };

  const handleLogout = () => {
    logout();
    navigate('/admin-login');
  };

  return (
    <>
      <SEO title="Manage Certificates | Admin" noIndex={true} />
      <div className="min-h-screen bg-neutral-100 p-6 md:p-12">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="flex justify-between items-center mb-8">
            <div className="flex items-center gap-4">
              <button onClick={() => navigate('/')} className="p-2 hover:bg-white rounded-full transition-colors shadow-sm">
                <ArrowLeft size={24} />
              </button>
              <h1 className="text-3xl font-bold text-neutral-900">Certificate Manager</h1>
            </div>
            <button 
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 bg-white text-red-600 rounded-lg hover:bg-red-50 border border-neutral-200 transition-colors font-medium shadow-sm"
            >
              <LogOut size={18} />
              Logout
            </button>
          </div>

          <div className="grid lg:grid-cols-12 gap-8">
            {/* Form Section */}
            <div className="lg:col-span-4">
              <div className="bg-white rounded-xl shadow-lg p-6 border border-neutral-200 sticky top-6">
                <h2 className="text-xl font-bold mb-6 text-neutral-800 flex items-center gap-2">
                  {isEditing ? <Edit2 size={20} /> : <Plus size={20} />}
                  {isEditing ? 'Edit Certificate' : 'Add New Certificate'}
                </h2>
                
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-neutral-500 uppercase mb-1">Certificate Name</label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full bg-neutral-50 border border-neutral-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-accent focus:border-transparent outline-none"
                      placeholder="e.g. AWS Certified Architect"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-xs font-bold text-neutral-500 uppercase mb-1">Organization</label>
                    <input
                      type="text"
                      name="organization"
                      required
                      value={formData.organization}
                      onChange={handleChange}
                      className="w-full bg-neutral-50 border border-neutral-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-accent focus:border-transparent outline-none"
                      placeholder="e.g. Amazon Web Services"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-neutral-500 uppercase mb-1">Issue Date</label>
                      <input
                        type="date"
                        name="issueDate"
                        required
                        value={formData.issueDate}
                        onChange={handleChange}
                        className="w-full bg-neutral-50 border border-neutral-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-accent focus:border-transparent outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-neutral-500 uppercase mb-1">Expiry Date</label>
                      <input
                        type="date"
                        name="expiryDate"
                        disabled={formData.isLifetime}
                        value={formData.expiryDate}
                        onChange={handleChange}
                        className="w-full bg-neutral-50 border border-neutral-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-accent focus:border-transparent outline-none disabled:opacity-50"
                      />
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      id="isLifetime"
                      name="isLifetime"
                      checked={formData.isLifetime}
                      onChange={handleChange}
                      className="rounded border-neutral-300 text-accent focus:ring-accent"
                    />
                    <label htmlFor="isLifetime" className="text-sm text-neutral-600">No Expiry (Lifetime)</label>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-neutral-500 uppercase mb-1">Credential URL</label>
                    <input
                      type="url"
                      name="credentialUrl"
                      value={formData.credentialUrl}
                      onChange={handleChange}
                      className="w-full bg-neutral-50 border border-neutral-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-accent focus:border-transparent outline-none"
                      placeholder="https://..."
                    />
                  </div>
                  
                  <div>
                    <label className="block text-xs font-bold text-neutral-500 uppercase mb-1">Badge Image URL</label>
                    <input
                      type="url"
                      name="badgeUrl"
                      value={formData.badgeUrl}
                      onChange={handleChange}
                      className="w-full bg-neutral-50 border border-neutral-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-accent focus:border-transparent outline-none"
                      placeholder="https://..."
                    />
                  </div>

                  <div className="pt-4 flex gap-3">
                     <button
                      type="submit"
                      disabled={loading}
                      className="flex-1 bg-neutral-900 text-white py-2.5 rounded-lg font-bold text-sm hover:bg-neutral-800 transition-colors flex items-center justify-center gap-2"
                    >
                      {loading ? <Loader2 className="animate-spin w-4 h-4" /> : <Save size={16} />}
                      {isEditing ? 'Update' : 'Save'}
                    </button>
                    {isEditing && (
                      <button
                        type="button"
                        onClick={resetForm}
                        className="px-4 py-2.5 bg-neutral-100 text-neutral-600 rounded-lg font-bold text-sm hover:bg-neutral-200 transition-colors"
                      >
                        Cancel
                      </button>
                    )}
                  </div>
                </form>
              </div>
            </div>

            {/* List Section */}
            <div className="lg:col-span-8">
               <div className="bg-white rounded-xl shadow-lg border border-neutral-200 overflow-hidden">
                 <div className="p-6 border-b border-neutral-100 flex justify-between items-center">
                    <h2 className="text-xl font-bold text-neutral-800">Existing Certificates ({certs.length})</h2>
                 </div>
                 
                 {loading && certs.length === 0 ? (
                   <div className="p-8 text-center"><Loader2 className="animate-spin mx-auto text-accent" /></div>
                 ) : certs.length === 0 ? (
                   <div className="p-8 text-center text-neutral-500">No certificates found. Add one to get started.</div>
                 ) : (
                   <div className="divide-y divide-neutral-100">
                     {certs.map(cert => (
                       <div key={cert.id} className="p-4 flex items-center justify-between hover:bg-neutral-50 transition-colors group">
                         <div className="flex items-center gap-4">
                           <div className="w-10 h-10 rounded bg-neutral-100 flex items-center justify-center text-neutral-400">
                             {cert.badgeUrl ? <img src={cert.badgeUrl} className="w-full h-full object-contain p-1" /> : <Award size={20} />}
                           </div>
                           <div>
                             <h3 className="font-bold text-neutral-900">{cert.name}</h3>
                             <p className="text-sm text-neutral-500">{cert.organization} • Issued {new Date(cert.issueDate).toLocaleDateString()}</p>
                           </div>
                         </div>
                         
                         <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                           <button onClick={() => handleEdit(cert)} className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors" title="Edit">
                             <Edit2 size={18} />
                           </button>
                           <button onClick={() => handleDelete(cert.id)} className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors" title="Delete">
                             <Trash2 size={18} />
                           </button>
                         </div>
                       </div>
                     ))}
                   </div>
                 )}
               </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default AdminCertificateManager;