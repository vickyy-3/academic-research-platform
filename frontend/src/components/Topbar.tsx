import { Bell, Search, Menu } from 'lucide-react';

export default function Topbar() {
  return (
    <div className="bg-white/80 backdrop-blur-md border-b border-slate-200 h-16 flex items-center justify-between px-8 ml-64 fixed top-0 left-0 right-0 z-20 w-[calc(100%-16rem)] shadow-sm">
      <div className="flex items-center gap-4">
        <button className="lg:hidden text-slate-400 hover:text-slate-600">
             <Menu size={20} />
        </button>
        <div className="flex items-center bg-slate-100/80 rounded-xl px-3 py-2 w-96 focus-within:bg-white focus-within:ring-2 focus-within:ring-primary-500/20 focus-within:border-primary-500 border border-transparent transition-all">
          <Search size={18} className="text-slate-400" />
          <input type="text" placeholder="Search projects, documents, or members..." className="bg-transparent border-none outline-none ml-2 text-sm w-full text-slate-700 placeholder-slate-400" />
          <div className="hidden md:flex items-center gap-1">
             <kbd className="bg-white border border-slate-200 rounded px-1.5 py-0.5 text-[10px] font-medium text-slate-400">Ctrl</kbd>
             <kbd className="bg-white border border-slate-200 rounded px-1.5 py-0.5 text-[10px] font-medium text-slate-400">K</kbd>
          </div>
        </div>
      </div>
      <div className="flex items-center gap-6">
        <button className="relative text-slate-400 hover:text-slate-600 transition-colors p-2 hover:bg-slate-100 rounded-full cursor-pointer">
          <Bell size={20} />
          <span className="absolute top-2 right-2.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
        </button>
        <div className="h-8 w-px bg-slate-200"></div>
        <div className="flex items-center gap-3 cursor-pointer group hover:bg-slate-50 p-1.5 pr-3 rounded-full transition-colors border border-transparent hover:border-slate-200">
          <div className="w-8 h-8 bg-gradient-to-tr from-primary-600 to-indigo-500 text-white rounded-full flex items-center justify-center font-bold text-xs shadow-inner">
            RP
          </div>
          <div className="flex flex-col">
              <span className="text-sm font-semibold text-slate-700 leading-none">Researcher</span>
              <span className="text-[10px] text-slate-500 font-medium tracking-wide">admin@platform.com</span>
          </div>
        </div>
      </div>
    </div>
  );
}
