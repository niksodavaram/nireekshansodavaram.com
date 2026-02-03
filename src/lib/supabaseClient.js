import { createClient } from '@supabase/supabase-js';

// ==========================================
// SUPABASE CONFIGURATION GUIDE
// ==========================================
// 1. Go to https://supabase.com and create a new project
// 2. Go to Storage > New Bucket
// 3. Name the bucket "cv-files" and ensure "Public" bucket is CHECKED
// 4. Go to Project Settings > API
// 5. Copy "Project URL" and "anon" public key
// 6. Create a .env.local file in your project root with:
//    VITE_SUPABASE_URL=your_project_url
//    VITE_SUPABASE_KEY=your_anon_key
// ==========================================

// NOTE: Since the current environment is not authenticated with Supabase,
// this file implements a MOCK version using localStorage for demonstration.
// Uncomment the REAL implementation below when you have configured your environment.

/* 
// --- REAL SUPABASE IMPLEMENTATION ---
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey = import.meta.env.VITE_SUPABASE_KEY;

export const supabase = createClient(supabaseUrl, supabaseKey);

// CV FUNCTIONS
export const uploadCV = async (file) => {
  const { data: list } = await supabase.storage.from('cv-files').list();
  if (list && list.length > 0) {
    await supabase.storage.from('cv-files').remove(list.map(f => f.name));
  }

  const { data, error } = await supabase.storage
    .from('cv-files')
    .upload(`${Date.now()}_${file.name}`, file);
    
  if (error) throw error;
  return data;
};

export const getCV = async () => {
  const { data, error } = await supabase.storage.from('cv-files').list();
  if (error) throw error;
  if (!data || data.length === 0) return null;
  data.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
  return data[0]; 
};

export const getCVUrl = (fileName) => {
  const { data } = supabase.storage.from('cv-files').getPublicUrl(fileName);
  return data.publicUrl;
};

export const deleteCV = async (fileName) => {
  const { error } = await supabase.storage.from('cv-files').remove([fileName]);
  if (error) throw error;
};

// CERTIFICATE FUNCTIONS (Database Table 'certificates')
export const getCertificates = async () => {
  const { data, error } = await supabase.from('certificates').select('*').order('issue_date', { ascending: false });
  if (error) throw error;
  return data;
};

export const addCertificate = async (certData) => {
  const { data, error } = await supabase.from('certificates').insert([certData]).select();
  if (error) throw error;
  return data;
};

export const updateCertificate = async (id, certData) => {
  const { data, error } = await supabase.from('certificates').update(certData).eq('id', id).select();
  if (error) throw error;
  return data;
};

export const deleteCertificate = async (id) => {
  const { error } = await supabase.from('certificates').delete().eq('id', id);
  if (error) throw error;
};

// PUBLICATION FUNCTIONS (Database Table 'publications')
export const getPublications = async () => {
  const { data, error } = await supabase.from('publications').select('*').order('publicationDate', { ascending: false });
  if (error) throw error;
  return data;
};

export const addPublication = async (pubData) => {
  const { data, error } = await supabase.from('publications').insert([pubData]).select();
  if (error) throw error;
  return data;
};

export const updatePublication = async (id, pubData) => {
  const { data, error } = await supabase.from('publications').update(pubData).eq('id', id).select();
  if (error) throw error;
  return data;
};

export const deletePublication = async (id) => {
  const { error } = await supabase.from('publications').delete().eq('id', id);
  if (error) throw error;
};
*/

// --- MOCK LOCALSTORAGE IMPLEMENTATION ---

const MOCK_DELAY = 600;
const CV_STORAGE_KEY = 'mock_cv_files';
const CERT_STORAGE_KEY = 'mock_certificates';
const PUB_STORAGE_KEY = 'mock_publications';

// CV Mocks
export const uploadCV = async (file) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      try {
        const mockFile = {
          name: `${Date.now()}_${file.name}`,
          created_at: new Date().toISOString(),
          size: file.size,
          type: file.type,
          mockUrl: URL.createObjectURL(file) 
        };
        localStorage.setItem(CV_STORAGE_KEY, JSON.stringify([mockFile]));
        resolve(mockFile);
      } catch (err) {
        reject(new Error("Mock upload failed"));
      }
    }, MOCK_DELAY);
  });
};

export const getCV = async () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const stored = localStorage.getItem(CV_STORAGE_KEY);
      const files = stored ? JSON.parse(stored) : [];
      resolve(files.length > 0 ? files[0] : null);
    }, 500);
  });
};

export const getCVUrl = (fileName) => {
  const stored = localStorage.getItem(CV_STORAGE_KEY);
  const files = stored ? JSON.parse(stored) : [];
  const file = files.find(f => f.name === fileName);
  return file ? file.mockUrl : '#';
};

export const deleteCV = async (fileName) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      localStorage.removeItem(CV_STORAGE_KEY);
      resolve();
    }, 500);
  });
};

// Certificate Mocks
const getLocalCerts = () => {
  const stored = localStorage.getItem(CERT_STORAGE_KEY);
  return stored ? JSON.parse(stored) : [];
};

const saveLocalCerts = (certs) => {
  localStorage.setItem(CERT_STORAGE_KEY, JSON.stringify(certs));
};

export const getCertificates = async () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const certs = getLocalCerts();
      // Sort by issue date descending
      certs.sort((a, b) => new Date(b.issueDate) - new Date(a.issueDate));
      resolve(certs);
    }, MOCK_DELAY);
  });
};

export const addCertificate = async (certData) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const certs = getLocalCerts();
      const newCert = { ...certData, id: crypto.randomUUID(), createdAt: new Date().toISOString() };
      certs.push(newCert);
      saveLocalCerts(certs);
      resolve(newCert);
    }, MOCK_DELAY);
  });
};

export const updateCertificate = async (id, certData) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const certs = getLocalCerts();
      const index = certs.findIndex(c => c.id === id);
      if (index === -1) {
        reject(new Error("Certificate not found"));
        return;
      }
      const updatedCert = { ...certs[index], ...certData };
      certs[index] = updatedCert;
      saveLocalCerts(certs);
      resolve(updatedCert);
    }, MOCK_DELAY);
  });
};

export const deleteCertificate = async (id) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const certs = getLocalCerts();
      const filtered = certs.filter(c => c.id !== id);
      saveLocalCerts(filtered);
      resolve();
    }, MOCK_DELAY);
  });
};

// Publication Mocks
const getLocalPubs = () => {
  const stored = localStorage.getItem(PUB_STORAGE_KEY);
  return stored ? JSON.parse(stored) : [];
};

const saveLocalPubs = (pubs) => {
  localStorage.setItem(PUB_STORAGE_KEY, JSON.stringify(pubs));
};

export const getPublications = async () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const pubs = getLocalPubs();
      pubs.sort((a, b) => new Date(b.publicationDate) - new Date(a.publicationDate));
      resolve(pubs);
    }, MOCK_DELAY);
  });
};

export const addPublication = async (pubData) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const pubs = getLocalPubs();
      const newPub = { 
        ...pubData, 
        id: crypto.randomUUID(), 
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      pubs.push(newPub);
      saveLocalPubs(pubs);
      resolve(newPub);
    }, MOCK_DELAY);
  });
};

export const updatePublication = async (id, pubData) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const pubs = getLocalPubs();
      const index = pubs.findIndex(p => p.id === id);
      if (index === -1) {
        reject(new Error("Publication not found"));
        return;
      }
      const updatedPub = { 
        ...pubs[index], 
        ...pubData, 
        updatedAt: new Date().toISOString() 
      };
      pubs[index] = updatedPub;
      saveLocalPubs(pubs);
      resolve(updatedPub);
    }, MOCK_DELAY);
  });
};

export const deletePublication = async (id) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const pubs = getLocalPubs();
      const filtered = pubs.filter(p => p.id !== id);
      saveLocalPubs(filtered);
      resolve();
    }, MOCK_DELAY);
  });
};