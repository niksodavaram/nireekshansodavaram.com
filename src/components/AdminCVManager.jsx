import React, { useState, useEffect } from 'react';
import { Upload, Trash2, FileText, Loader2 } from 'lucide-react';
import { toast } from '@/components/ui/use-toast';
import { uploadCV, getCV, deleteCV } from '@/lib/supabaseClient';

const AdminCVManager = () => {
  const [file, setFile] = useState(null);
  const [currentCv, setCurrentCv] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [loading, setLoading] = useState(true);
  
  // Note: Navigation and Logout are now handled by the parent AdminDashboard

  useEffect(() => {
    fetchCurrentCV();
  }, []);

  const fetchCurrentCV = async () => {
    try {
      setLoading(true);
      const cv = await getCV();
      setCurrentCv(cv);
    } catch (error) {
      console.error("Failed to fetch CV", error);
    } finally {
      setLoading(false);
    }
  };

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile && selectedFile.type !== 'application/pdf') {
      toast({
        title: "Invalid file type",
        description: "Please upload a PDF file.",
        variant: "destructive"
      });
      return;
    }
    setFile(selectedFile);
  };

  const handleUpload = async () => {
    if (!file) return;

    try {
      setUploading(true);
      await uploadCV(file);
      
      toast({
        title: "Upload Successful",
        description: "Your CV has been securely uploaded.",
      });
      
      setFile(null);
      fetchCurrentCV();
    } catch (error) {
      toast({
        title: "Upload Failed",
        description: error.message || "There was a problem uploading your file.",
        variant: "destructive"
      });
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async () => {
    if (!currentCv) return;
    
    try {
      setUploading(true);
      await deleteCV(currentCv.name);
      
      toast({
        title: "CV Deleted",
        description: "File removed from storage.",
      });
      
      fetchCurrentCV();
    } catch (error) {
      toast({
        title: "Delete Failed",
        description: "Could not delete the file.",
        variant: "destructive"
      });
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="p-6 md:p-10 max-w-4xl mx-auto">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-neutral-900">CV Management</h2>
        <p className="text-neutral-500 mt-1">Upload and manage your curriculum vitae PDF.</p>
      </div>

      <div className="space-y-8">
        {loading ? (
          <div className="flex justify-center py-12">
            <Loader2 className="animate-spin text-accent w-8 h-8" />
          </div>
        ) : (
          <>
            {/* Current CV Display */}
            {currentCv ? (
              <div className="flex items-center justify-between bg-neutral-50 p-6 rounded-xl border border-neutral-200">
                <div className="flex items-center gap-4 overflow-hidden">
                  <div className="bg-red-100 p-4 rounded-xl text-red-600 flex-shrink-0">
                    <FileText size={32} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-lg font-bold text-neutral-900 truncate">{currentCv.name}</p>
                    <p className="text-sm text-neutral-500">
                      Uploaded: {new Date(currentCv.created_at).toLocaleDateString()} at {new Date(currentCv.created_at).toLocaleTimeString()}
                    </p>
                  </div>
                </div>
                <button 
                  onClick={handleDelete}
                  disabled={uploading}
                  className="p-3 bg-white border border-neutral-200 rounded-lg text-neutral-500 hover:text-red-600 hover:border-red-200 transition-all shadow-sm"
                  title="Delete CV"
                >
                  {uploading ? <Loader2 size={24} className="animate-spin" /> : <Trash2 size={24} />}
                </button>
              </div>
            ) : (
              <div className="text-center py-12 border-2 border-dashed border-neutral-200 rounded-xl bg-neutral-50/50">
                <FileText className="w-12 h-12 text-neutral-300 mx-auto mb-3" />
                <p className="text-neutral-500 font-medium">No CV currently uploaded</p>
                <p className="text-sm text-neutral-400">Upload a PDF file to get started</p>
              </div>
            )}

            <div className="border-t border-neutral-100 pt-8">
              <h2 className="text-xl font-bold mb-4 text-neutral-800">Upload New Version</h2>
              <div className="space-y-4">
                <label className="block w-full cursor-pointer group">
                  <input
                    type="file"
                    accept=".pdf"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                  <div className="w-full border-2 border-dashed border-neutral-300 rounded-xl p-8 text-center hover:border-accent hover:bg-accent/5 transition-all">
                    {file ? (
                      <div className="text-accent font-medium flex items-center justify-center gap-2">
                        <FileText size={20} />
                        {file.name}
                      </div>
                    ) : (
                      <div className="space-y-2">
                          <Upload className="w-8 h-8 text-neutral-400 mx-auto group-hover:text-accent transition-colors" />
                          <p className="text-neutral-600 font-medium">Click to select PDF</p>
                          <p className="text-xs text-neutral-400">Max size 5MB</p>
                      </div>
                    )}
                  </div>
                </label>
                
                {file && (
                  <button
                    onClick={handleUpload}
                    disabled={uploading}
                    className="w-full flex items-center justify-center gap-2 bg-neutral-900 text-white py-4 px-6 rounded-xl font-bold text-lg hover:bg-neutral-800 transition-colors disabled:opacity-50 shadow-xl"
                  >
                    {uploading ? (
                      <>
                        <Loader2 size={20} className="animate-spin" /> Uploading...
                      </>
                    ) : (
                      <>
                        <Upload size={20} /> Confirm Upload
                      </>
                    )}
                  </button>
                )}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default AdminCVManager;