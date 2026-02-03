import React, { useState, useEffect } from 'react';
import { Upload, Trash2, FileText, Loader2, CheckCircle } from 'lucide-react';
import { toast } from '@/components/ui/use-toast';
import { uploadCV, getCV, deleteCV } from '@/lib/supabaseClient';

const CVUploadManager = ({ onCvChange }) => {
  const [file, setFile] = useState(null);
  const [currentCv, setCurrentCv] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCurrentCV();
  }, []);

  const fetchCurrentCV = async () => {
    try {
      setLoading(true);
      const cv = await getCV();
      setCurrentCv(cv);
      if (onCvChange) onCvChange(cv);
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
      setUploading(true); // Reuse uploading state for delete loader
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
    <div className="w-full max-w-md mx-auto mb-10 bg-neutral-50 rounded-xl border border-neutral-200 p-6 shadow-sm">
      <h3 className="text-sm font-bold uppercase tracking-wider text-neutral-500 mb-4">CV Management</h3>
      
      {loading ? (
        <div className="flex justify-center py-4">
          <Loader2 className="animate-spin text-accent" />
        </div>
      ) : (
        <div className="space-y-4">
          {/* Current CV Display */}
          {currentCv ? (
            <div className="flex items-center justify-between bg-white p-3 rounded-lg border border-neutral-200">
              <div className="flex items-center gap-3 overflow-hidden">
                <div className="bg-red-50 p-2 rounded text-red-500 flex-shrink-0">
                  <FileText size={20} />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-medium text-neutral-900 truncate">{currentCv.name}</p>
                  <p className="text-xs text-neutral-500">Uploaded {new Date(currentCv.created_at).toLocaleDateString()}</p>
                </div>
              </div>
              <button 
                onClick={handleDelete}
                disabled={uploading}
                className="p-2 text-neutral-400 hover:text-red-500 transition-colors"
                title="Delete CV"
              >
                {uploading ? <Loader2 size={18} className="animate-spin" /> : <Trash2 size={18} />}
              </button>
            </div>
          ) : (
            <div className="text-center py-4 border-2 border-dashed border-neutral-200 rounded-lg text-neutral-400 text-sm">
              No CV currently uploaded
            </div>
          )}

          {/* Upload Section */}
          <div className="space-y-2">
            <input
              type="file"
              accept=".pdf"
              onChange={handleFileChange}
              className="block w-full text-sm text-neutral-500
                file:mr-4 file:py-2 file:px-4
                file:rounded-full file:border-0
                file:text-xs file:font-semibold
                file:bg-accent/10 file:text-accent
                hover:file:bg-accent/20 cursor-pointer"
            />
            
            {file && (
              <button
                onClick={handleUpload}
                disabled={uploading}
                className="w-full flex items-center justify-center gap-2 bg-neutral-900 text-white py-2 px-4 rounded-lg text-sm font-medium hover:bg-neutral-800 transition-colors disabled:opacity-50"
              >
                {uploading ? (
                  <>
                    <Loader2 size={16} className="animate-spin" /> Uploading...
                  </>
                ) : (
                  <>
                    <Upload size={16} /> Upload New CV
                  </>
                )}
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default CVUploadManager;