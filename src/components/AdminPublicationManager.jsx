import React, { useState, useEffect } from 'react';
import { Plus, Trash2, Edit2, Loader2, Save, FileText, BookOpen, Book, ExternalLink, Calendar, Users, X } from 'lucide-react';
import { toast } from '@/components/ui/use-toast';
import { getPublications, addPublication, updatePublication, deletePublication } from '@/lib/supabaseClient';

const AdminPublicationManager = () => {
  const [pubs, setPubs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [editId, setEditId] = useState(null);
  
  const initialFormState = {
    title: '',
    type: 'Publication',
    authors: '',
    publicationDate: '',
    journalConferencePublisher: '',
    abstract: '',
    doi: '',
    publicationLink: '',
    keywords: '',
    citationCount: 0,
    coverImageUrl: ''
  };
  
  const [formData, setFormData] = useState(initialFormState);

  useEffect(() => {
    fetchPubs();
  }, []);

  const fetchPubs = async () => {
    try {
      setLoading(true);
      const data = await getPublications();
      setPubs(data);
    } catch (error) {
      toast({ title: "Error", description: "Failed to load publications", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      
      // Process arrays
      const payload = {
        ...formData,
        authors: typeof formData.authors === 'string' 
          ? formData.authors.split(',').map(s => s.trim()).filter(Boolean) 
          : formData.authors,
        keywords: typeof formData.keywords === 'string'
          ? formData.keywords.split(',').map(s => s.trim()).filter(Boolean)
          : formData.keywords,
        citationCount: parseInt(formData.citationCount) || 0
      };

      if (isEditing) {
        await updatePublication(editId, payload);
        toast({ title: "Updated", description: "Publication updated successfully" });
      } else {
        await addPublication(payload);
        toast({ title: "Added", description: "Publication added successfully" });
      }
      
      resetForm();
      fetchPubs();
    } catch (error) {
      console.error(error);
      toast({ title: "Error", description: "Operation failed", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (pub) => {
    setIsEditing(true);
    setEditId(pub.id);
    setFormData({
      title: pub.title,
      type: pub.type,
      authors: Array.isArray(pub.authors) ? pub.authors.join(', ') : pub.authors,
      publicationDate: pub.publicationDate,
      journalConferencePublisher: pub.journalConferencePublisher,
      abstract: pub.abstract || '',
      doi: pub.doi || '',
      publicationLink: pub.publicationLink || '',
      keywords: Array.isArray(pub.keywords) ? pub.keywords.join(', ') : pub.keywords,
      citationCount: pub.citationCount || 0,
      coverImageUrl: pub.coverImageUrl || ''
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this publication?")) return;
    try {
      await deletePublication(id);
      toast({ title: "Deleted", description: "Publication removed" });
      fetchPubs();
    } catch (error) {
      toast({ title: "Error", description: "Failed to delete", variant: "destructive" });
    }
  };

  const resetForm = () => {
    setIsEditing(false);
    setEditId(null);
    setFormData(initialFormState);
  };

  return (
    <div className="grid lg:grid-cols-12 gap-8 p-6">
      {/* Form Section */}
      <div className="lg:col-span-4">
        <div className="bg-white rounded-xl shadow-lg p-6 border border-neutral-200 sticky top-6">
          <h2 className="text-xl font-bold mb-6 text-neutral-800 flex items-center gap-2">
            {isEditing ? <Edit2 size={20} /> : <Plus size={20} />}
            {isEditing ? 'Edit Publication' : 'Add New Publication'}
          </h2>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-neutral-500 uppercase mb-1">Title</label>
              <input
                type="text"
                name="title"
                required
                value={formData.title}
                onChange={handleChange}
                className="w-full bg-neutral-50 border border-neutral-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-accent focus:border-transparent outline-none"
                placeholder="Publication title..."
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-neutral-500 uppercase mb-1">Type</label>
                <select
                  name="type"
                  value={formData.type}
                  onChange={handleChange}
                  className="w-full bg-neutral-50 border border-neutral-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-accent focus:border-transparent outline-none"
                >
                  <option value="Publication">Publication</option>
                  <option value="PhD Thesis">PhD Thesis</option>
                  <option value="Book">Book</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-neutral-500 uppercase mb-1">Date</label>
                <input
                  type="date"
                  name="publicationDate"
                  required
                  value={formData.publicationDate}
                  onChange={handleChange}
                  className="w-full bg-neutral-50 border border-neutral-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-accent focus:border-transparent outline-none"
                />
              </div>
            </div>
            
            <div>
              <label className="block text-xs font-bold text-neutral-500 uppercase mb-1">Authors (comma separated)</label>
              <input
                type="text"
                name="authors"
                required
                value={formData.authors}
                onChange={handleChange}
                className="w-full bg-neutral-50 border border-neutral-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-accent focus:border-transparent outline-none"
                placeholder="Dr. N. Sodavaram, Author 2..."
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-neutral-500 uppercase mb-1">Journal/Publisher</label>
              <input
                type="text"
                name="journalConferencePublisher"
                required
                value={formData.journalConferencePublisher}
                onChange={handleChange}
                className="w-full bg-neutral-50 border border-neutral-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-accent focus:border-transparent outline-none"
                placeholder="IEEE Transactions on..."
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-neutral-500 uppercase mb-1">Abstract</label>
              <textarea
                name="abstract"
                rows="4"
                value={formData.abstract}
                onChange={handleChange}
                className="w-full bg-neutral-50 border border-neutral-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-accent focus:border-transparent outline-none resize-none"
                placeholder="Short summary..."
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-neutral-500 uppercase mb-1">DOI (Optional)</label>
                <input
                  type="text"
                  name="doi"
                  value={formData.doi}
                  onChange={handleChange}
                  className="w-full bg-neutral-50 border border-neutral-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-accent focus:border-transparent outline-none"
                  placeholder="10.1109/..."
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-neutral-500 uppercase mb-1">Citations</label>
                <input
                  type="number"
                  name="citationCount"
                  min="0"
                  value={formData.citationCount}
                  onChange={handleChange}
                  className="w-full bg-neutral-50 border border-neutral-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-accent focus:border-transparent outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-neutral-500 uppercase mb-1">Link URL</label>
              <input
                type="url"
                name="publicationLink"
                value={formData.publicationLink}
                onChange={handleChange}
                className="w-full bg-neutral-50 border border-neutral-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-accent focus:border-transparent outline-none"
                placeholder="https://..."
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-neutral-500 uppercase mb-1">Keywords (comma separated)</label>
              <input
                type="text"
                name="keywords"
                value={formData.keywords}
                onChange={handleChange}
                className="w-full bg-neutral-50 border border-neutral-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-accent focus:border-transparent outline-none"
                placeholder="Cloud, Security, AI..."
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
           <div className="p-6 border-b border-neutral-100 flex justify-between items-center bg-neutral-50">
              <h2 className="text-xl font-bold text-neutral-800">Existing Publications ({pubs.length})</h2>
           </div>
           
           {loading && pubs.length === 0 ? (
             <div className="p-8 text-center"><Loader2 className="animate-spin mx-auto text-accent" /></div>
           ) : pubs.length === 0 ? (
             <div className="p-12 text-center text-neutral-500 flex flex-col items-center">
               <BookOpen className="w-12 h-12 mb-2 text-neutral-300" />
               <p>No publications found.</p>
             </div>
           ) : (
             <div className="divide-y divide-neutral-100">
               {pubs.map(pub => (
                 <div key={pub.id} className="p-5 hover:bg-neutral-50 transition-colors group">
                   <div className="flex justify-between items-start gap-4">
                     <div className="flex-grow">
                       <div className="flex items-center gap-2 mb-1">
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded border uppercase ${
                            pub.type === 'PhD Thesis' ? 'bg-purple-50 text-purple-600 border-purple-100' : 
                            pub.type === 'Book' ? 'bg-amber-50 text-amber-600 border-amber-100' : 
                            'bg-blue-50 text-blue-600 border-blue-100'
                          }`}>
                            {pub.type}
                          </span>
                          <span className="text-xs text-neutral-400 flex items-center gap-1">
                            <Calendar size={12} /> {new Date(pub.publicationDate).getFullYear()}
                          </span>
                       </div>
                       <h3 className="font-bold text-neutral-900 text-lg leading-tight mb-1">{pub.title}</h3>
                       <p className="text-sm text-neutral-500 mb-2 italic">{pub.journalConferencePublisher}</p>
                       <div className="flex flex-wrap gap-1">
                         {(Array.isArray(pub.authors) ? pub.authors : []).slice(0, 3).map((author, i) => (
                           <span key={i} className="text-xs bg-white border border-neutral-200 px-1.5 py-0.5 rounded text-neutral-600">
                             {author}
                           </span>
                         ))}
                         {(Array.isArray(pub.authors) ? pub.authors.length : 0) > 3 && (
                           <span className="text-xs text-neutral-400 self-center">+{pub.authors.length - 3} more</span>
                         )}
                       </div>
                     </div>
                     
                     <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                       <button onClick={() => handleEdit(pub)} className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors border border-transparent hover:border-blue-100" title="Edit">
                         <Edit2 size={18} />
                       </button>
                       <button onClick={() => handleDelete(pub.id)} className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors border border-transparent hover:border-red-100" title="Delete">
                         <Trash2 size={18} />
                       </button>
                     </div>
                   </div>
                 </div>
               ))}
             </div>
           )}
         </div>
      </div>
    </div>
  );
};

export default AdminPublicationManager;