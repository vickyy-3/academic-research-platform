import { useState, useEffect } from 'react';
import { User, Mail, Shield, Calendar } from 'lucide-react';

export default function Profile() {
  const [user, setUser] = useState<any>(null);
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({ name: '', phone: '' });

  useEffect(() => {
    // Retreive the verified payload given from login
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      const parsed = JSON.parse(storedUser);
      setUser(parsed);
      setFormData({ name: parsed.name, phone: parsed.phone || '' });
    }
  }, []);

  const handleSave = async () => {
      try {
          await api.put('/users/profile', formData);
          const updatedUser = { ...user, name: formData.name, phone: formData.phone, email: formData.email };
          setUser(updatedUser);
          localStorage.setItem('user', JSON.stringify(updatedUser));
          setEditing(false);
          toast.success("Profile Updated Successfully!");
      } catch (err) {
          console.error("Update failed", err);
      }
  };

  if (!user) return <div className="p-8 text-slate-500 font-medium">Loading profile...</div>;

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-slate-900 tracking-tight">User Profile</h1>
        {!editing ? (
            <button onClick={()=>setEditing(true)} className="bg-white border flex items-center gap-2 border-slate-200 text-slate-700 px-4 py-2 rounded-xl text-sm font-semibold hover:bg-slate-50 transition-colors shadow-sm cursor-pointer">
              Edit Profile
            </button>
        ) : (
             <div className="flex gap-2">
                <button onClick={()=>setEditing(false)} className="bg-slate-100 text-slate-600 px-4 py-2 rounded-xl text-sm font-semibold hover:bg-slate-200 transition-colors cursor-pointer">Cancel</button>
                <button onClick={handleSave} className="bg-primary-600 text-white px-4 py-2 rounded-xl text-sm font-semibold hover:bg-primary-700 shadow-md shadow-primary-600/20 active:scale-[0.98] transition-all cursor-pointer">Save Changes</button>
             </div>
        )}
      </div>
      
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="h-32 bg-gradient-to-r from-primary-600 to-indigo-500"></div>
        <div className="px-8 flex items-end -mt-12 mb-6">
          <div className="w-24 h-24 bg-white rounded-full p-1.5 shadow-md">
            <div className="bg-primary-100 w-full h-full rounded-full flex items-center justify-center text-primary-700 font-extrabold text-3xl tracking-tighter">
              {user.name.substring(0, 2).toUpperCase()}
            </div>
          </div>
          <div className="ml-5 pb-2">
            {editing ? (
                 <input autoFocus type="text" value={formData.name} onChange={(e)=>setFormData({...formData, name: e.target.value})} className="text-2xl font-bold bg-slate-50 border border-slate-200 rounded-md px-2 py-1 outline-none focus:ring-2 focus:ring-primary-500 w-full" />
            ) : (
                <h2 className="text-2xl font-bold text-slate-900 leading-tight">{user.name}</h2>
            )}
            <p className="text-slate-500 font-medium capitalize mt-1">{user.role?.replace('ROLE_', '').toLowerCase()}</p>
          </div>
        </div>
        
        <div className="p-8 border-t border-slate-100">
           <h3 className="text-lg font-semibold text-slate-800 mb-6 flex items-center gap-2">
             <User size={18} className="text-primary-500" /> Account Details
           </h3>
           <div className="grid grid-cols-1 md:grid-cols-2 gap-y-6 gap-x-12">
             <div>
               <label className="text-xs font-semibold text-slate-400 tracking-wider uppercase flex items-center gap-1.5">Phone Number</label>
               {editing ? (
                   <input type="text" value={formData.phone} onChange={(e)=>setFormData({...formData, phone: e.target.value})} className="mt-1 w-full bg-slate-50 border border-slate-200 rounded-md px-3 py-1.5 outline-none focus:ring-2 focus:ring-primary-500" placeholder="+1..." />
               ) : (
                   <p className="text-slate-800 font-medium mt-1 text-lg">{user.phone || 'Not provided'}</p>
               )}
             </div>
             <div>
               <label className="text-xs font-semibold text-slate-400 tracking-wider uppercase flex items-center gap-1.5"><Mail size={12}/> Email Address</label>
               {editing ? (
                   <input type="email" value={formData.email} onChange={(e)=>setFormData({...formData, email: e.target.value})} className="mt-1 w-full bg-slate-50 border border-slate-200 rounded-md px-3 py-1.5 outline-none focus:ring-2 focus:ring-primary-500" placeholder="you@example.com" />
               ) : (
                   <p className="text-slate-800 font-medium mt-1 text-lg">{user.email || 'Not provided'}</p>
               )}
             </div>
             <div>
               <label className="text-xs font-semibold text-slate-400 tracking-wider uppercase flex items-center gap-1.5"><Shield size={12}/> Access Role</label>
               <p className="text-slate-800 font-medium mt-1 capitalize text-lg">{user.role}</p>
             </div>
             <div>
               <label className="text-xs font-semibold text-slate-400 tracking-wider uppercase flex items-center gap-1.5"><Calendar size={12}/> User ID</label>
               <p className="text-slate-800 font-medium mt-1 text-lg"># {user.id}</p>
             </div>
           </div>
        </div>
      </div>
    </div>
  );
}
