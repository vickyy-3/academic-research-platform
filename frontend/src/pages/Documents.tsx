import { useState, useEffect, useRef } from 'react';
import api from '../api';
import { Upload, File, Download, Trash2, Search, X } from 'lucide-react';
import { toast } from 'react-toastify';

export default function Documents() {
  const [documents, setDocuments] = useState<any[]>([]);
  const [projects, setProjects] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [selectedProjectId, setSelectedProjectId] = useState<string>('');
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    fetchDocuments();
    fetchProjects();
  }, []);

  const fetchDocuments = async () => {
    try {
      const res = await api.get('/documents');
      setDocuments(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const fetchProjects = async () => {
    try {
      const res = await api.get('/projects');
      setProjects(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fileInputRef.current?.files?.[0] || !selectedProjectId) return;

    const file = fileInputRef.current.files[0];
    const formData = new FormData();
    formData.append('file', file);
    formData.append('projectId', selectedProjectId);

    setUploading(true);
    try {
      await api.post('/documents/upload', formData, {
        headers: {
            'Content-Type': 'multipart/form-data'
        }
      });
      setIsModalOpen(false);
      toast.success("Document uploaded successfully");
      fetchDocuments();
    } catch (err) {
      console.error('Failed to upload', err);
      toast.error("Failed to upload document");
    } finally {
      setUploading(false);
    }
  };

  const handleDownload = async (doc: any) => {
    try {
        const res = await api.get(`/documents/download/${doc.id}`, { responseType: 'blob' });
        const url = window.URL.createObjectURL(new Blob([res.data]));
        const link = document.createElement('a');
        link.href = url;
        link.setAttribute('download', doc.fileName);
        document.body.appendChild(link);
        link.click();
        link.remove();
        toast.info("Download started");
    } catch(err) {
        console.error('Download failed', err);
        toast.error("Failed to download document");
    }
  };

  const handleDelete = async (id: number) => {
      if(!window.confirm('Are you sure you want to delete this document?')) return;
      try {
          await api.delete(`/documents/${id}`);
          toast.info("Document deleted");
          fetchDocuments();
      } catch (err) {
          console.error(err);
          toast.error("Failed to delete document");
      }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Documents</h1>
          <p className="text-slate-500 mt-1">Manage all research papers and datasets securely.</p>
        </div>
        <button onClick={() => setIsModalOpen(true)} className="flex items-center gap-2 bg-primary-600 hover:bg-primary-700 text-white px-5 py-2.5 rounded-xl text-sm font-semibold transition-all shadow-md active:scale-[0.98] cursor-pointer">
          <Upload size={18} /> Upload Document
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 bg-slate-50 flex items-center justify-between">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input type="text" placeholder="Search documents..." className="pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-lg text-sm w-64 focus:outline-none focus:ring-2 focus:ring-primary-500" />
          </div>
        </div>
        
        {loading ? (
            <div className="p-8 text-center text-slate-500 font-medium animate-pulse">Loading documents...</div>
        ) : (
            <table className="w-full text-left border-collapse">
            <thead>
                <tr className="border-b border-slate-200 text-sm font-semibold text-slate-600 uppercase tracking-wider bg-white">
                <th className="px-6 py-4">Name</th>
                <th className="px-6 py-4">Size</th>
                <th className="px-6 py-4">Uploaded</th>
                <th className="px-6 py-4">Author</th>
                <th className="px-6 py-4 text-right">Actions</th>
                </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
                {documents.map((doc) => (
                <tr key={doc.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4 flex items-center gap-3">
                    <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg"><File size={20} /></div>
                    <span className="font-semibold text-slate-900">{doc.fileName}</span>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-500 font-medium">{(doc.fileSize / 1024 / 1024).toFixed(2)} MB</td>
                    <td className="px-6 py-4 text-sm text-slate-500 font-medium">{new Date(doc.uploadedAt).toLocaleDateString()}</td>
                    <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded-full bg-slate-200 flex items-center justify-center text-xs font-bold text-slate-600">{doc.uploadedBy?.name?.charAt(0) || 'U'}</div>
                        <span className="text-sm font-medium text-slate-700">{doc.uploadedBy?.name || 'User'}</span>
                        </div>
                    </td>
                    <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-3">
                        <button onClick={() => handleDownload(doc)} className="text-slate-400 hover:text-primary-600 transition-colors cursor-pointer"><Download size={18} /></button>
                        <button onClick={() => handleDelete(doc.id)} className="text-slate-400 hover:text-red-500 transition-colors cursor-pointer"><Trash2 size={18} /></button>
                    </div>
                    </td>
                </tr>
                ))}
                {documents.length === 0 && (
                    <tr>
                        <td colSpan={5} className="px-6 py-12 text-center text-slate-500">No documents found. Start by uploading one!</td>
                    </tr>
                )}
            </tbody>
            </table>
        )}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
           <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg overflow-hidden animate-in fade-in zoom-in-95 duration-200">
             <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-slate-50">
                <h2 className="text-lg font-bold text-slate-800">Upload Document</h2>
                <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-600 cursor-pointer"><X size={20}/></button>
             </div>
             <form onSubmit={handleUpload} className="p-6 space-y-5">
               <div>
                 <label className="block text-sm font-semibold text-slate-700 mb-1">Select Project Link</label>
                 <select required value={selectedProjectId} onChange={e => setSelectedProjectId(e.target.value)} className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary-500 bg-white">
                     <option value="" disabled>Select a project...</option>
                     {projects.map(p => (
                         <option key={p.id} value={p.id}>{p.title}</option>
                     ))}
                 </select>
               </div>
               <div>
                 <label className="block text-sm font-semibold text-slate-700 mb-1">Select File</label>
                 <input type="file" required ref={fileInputRef} className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary-500 bg-white cursor-pointer"/>
               </div>
               
               <div className="pt-4 flex justify-end gap-3">
                 <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 rounded-lg font-semibold text-slate-600 bg-slate-100 hover:bg-slate-200 transition-colors cursor-pointer">Cancel</button>
                 <button type="submit" disabled={uploading} className="px-4 py-2 rounded-lg font-semibold text-white bg-primary-600 hover:bg-primary-700 transition-colors cursor-pointer shadow-sm disabled:opacity-75">
                    {uploading ? 'Uploading...' : 'Upload'}
                 </button>
               </div>
             </form>
           </div>
        </div>
      )}

    </div>
  );
}
