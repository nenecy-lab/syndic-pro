import React, { useState } from 'react';
import { Document } from '../types';
import { 
  FileText, 
  FolderLock, 
  Search, 
  Download, 
  Upload, 
  Trash2, 
  FileCheck, 
  PlusCircle, 
  BookOpen, 
  FileSignature, 
  HardDrive 
} from 'lucide-react';

interface DocumentsProps {
  documents: Document[];
  onUploadDocument: (document: Omit<Document, 'id' | 'uploadDate'>) => void;
  onDeleteDocument: (docId: string) => void;
}

export default function Documents({ documents, onUploadDocument, onDeleteDocument }: DocumentsProps) {
  const [search, setSearch] = useState('');
  const [catFilter, setCatFilter] = useState<string>('all');
  
  // Drag and drop simulator states
  const [isDragging, setIsDragging] = useState(false);
  
  // Custom Manual Upload Dialog
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<Document['category']>('rules');
  const [fileSize, setFileSize] = useState('1.5 MB');
  const [fileType, setFileType] = useState('PDF');

  const filteredDocs = documents.filter(d => {
    const textMatch = d.title.toLowerCase().includes(search.toLowerCase());
    const catMatch = catFilter === 'all' || d.category === catFilter;
    return textMatch && catMatch;
  });

  const getCategoryColor = (cat: string) => {
    switch (cat) {
      case 'rules': return 'bg-amber-50 text-amber-700 border-amber-100';
      case 'meeting_minutes': return 'bg-sky-50 text-sky-750 border-sky-100';
      case 'budget': return 'bg-emerald-50 text-emerald-705 border-emerald-100';
      case 'contracts': return 'bg-purple-50 text-purple-700 border-purple-100';
      default: return 'bg-slate-50 text-slate-600 border-slate-100';
    }
  };

  const getCategoryLabel = (cat: string) => {
    switch (cat) {
      case 'rules': return 'Règlement & Diagnostics';
      case 'meeting_minutes': return 'Procès-Verbaux AG';
      case 'budget': return 'Budgets & Comptes';
      case 'contracts': return 'Contrats Fournisseurs';
      default: return 'Courriers / Lettres';
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    // Simulate drop
    onUploadDocument({
      title: 'Facture uploader-draggée',
      category: 'contracts',
      fileSize: '1.2 MB',
      fileType: 'PDF'
    });
  };

  const handleSubmitUpload = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title) return;

    onUploadDocument({
      title,
      category,
      fileSize,
      fileType
    });

    setTitle('');
    setShowUploadModal(false);
  };

  // Safe download click effect
  const handleDownload = (docTitle: string) => {
    alert(`⬇️ Téléchargement virtuel de "${docTitle}"...`);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-fade-in" id="documents-section">
      
      {/* Column 1 & 2: Document Browser */}
      <div className="lg:col-span-2 space-y-6">
        
        {/* Metric Header box */}
        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-xs flex flex-wrap gap-4 items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="p-3 bg-brand-50 text-brand-600 rounded-xl">
              <FolderLock className="w-5 h-5" />
            </span>
            <div>
              <h2 className="text-lg font-bold text-slate-900 font-display">Coffre-fort numérique copropriété</h2>
              <p className="text-xs text-slate-400">Total documents légaux archivés: {documents.length}</p>
            </div>
          </div>

          <button
            id="btn-trigger-upload"
            onClick={() => setShowUploadModal(true)}
            className="flex items-center gap-1.5 bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs py-2 px-4 rounded-xl cursor-pointer shadow-3xs"
          >
            <Upload className="w-4 h-4 text-brand-400" />
            Déposer Document
          </button>
        </div>

        {/* Directory Card with search and files list */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-xs overflow-hidden">
          
          <div className="p-4 border-b border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
            
            {/* Direct Filters line */}
            <div className="flex gap-1 overflow-x-auto pb-1 md:pb-0">
              <button 
                id="doc-filter-all"
                onClick={() => setCatFilter('all')}
                className={`text-[11px] font-bold py-1 px-3 rounded-lg border transition-all cursor-pointer whitespace-nowrap ${
                  catFilter === 'all' ? 'bg-brand-50 border-brand-200 text-brand-700' : 'bg-slate-50 border-slate-100 text-slate-600'
                }`}
              >
                Tous
              </button>
              <button 
                onClick={() => setCatFilter('rules')}
                className={`text-[11px] font-bold py-1 px-3 rounded-lg border transition-all cursor-pointer whitespace-nowrap ${
                  catFilter === 'rules' ? 'bg-brand-50 border-brand-200 text-brand-700' : 'bg-slate-50 border-slate-100 text-slate-600'
                }`}
              >
                Règlements & Tech
              </button>
              <button 
                onClick={() => setCatFilter('meeting_minutes')}
                className={`text-[11px] font-bold py-1 px-3 rounded-lg border transition-all cursor-pointer whitespace-nowrap ${
                  catFilter === 'meeting_minutes' ? 'bg-brand-50 border-brand-200 text-brand-700' : 'bg-slate-50 border-slate-100 text-slate-600'
                }`}
              >
                PV d'AG
              </button>
              <button 
                onClick={() => setCatFilter('contracts')}
                className={`text-[11px] font-bold py-1 px-3 rounded-lg border transition-all cursor-pointer whitespace-nowrap ${
                  catFilter === 'contracts' ? 'bg-brand-50 border-brand-200 text-brand-700' : 'bg-slate-50 border-slate-100 text-slate-600'
                }`}
              >
                Contrats
              </button>
            </div>

            {/* Document search bar */}
            <div className="relative w-full md:max-w-xs">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
              <input 
                type="text" 
                placeholder="Rechercher par titre de document..." 
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl py-1.5 pl-9 pr-4 text-xs font-semibold focus:outline-none focus:border-brand-500 focus:bg-white"
              />
            </div>

          </div>

          <div className="divide-y divide-slate-100">
            {filteredDocs.map((doc) => (
              <div 
                key={doc.id} 
                className="p-4 md:p-5 flex items-center justify-between gap-4 hover:bg-slate-50/50 transition-colors"
                id={`doc-row-${doc.id}`}
              >
                <div className="flex items-start gap-4 min-w-0">
                  <span className="p-3 bg-red-50 text-rose-600 rounded-xl border border-red-100 shrink-0">
                    <FileText className="w-6 h-6" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-bold text-slate-900 text-sm truncate pr-2 max-w-sm md:max-w-md">{doc.title}</p>
                    <div className="flex flex-wrap items-center gap-2 mt-1">
                      <span className={`text-[9px] font-bold px-2 py-0.5 rounded-md border ${getCategoryColor(doc.category)}`}>
                        {getCategoryLabel(doc.category)}
                      </span>
                      <span className="text-slate-400 text-[10px] font-mono font-medium">• {doc.fileSize} ({doc.fileType}) • Archivé le {doc.uploadDate}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 shrink-0">
                  <button 
                    onClick={() => handleDownload(doc.title)}
                    className="p-2 bg-slate-50 hover:bg-slate-100 text-slate-600 rounded-lg border border-slate-200/80 transition-colors cursor-pointer"
                    title="Télécharger"
                  >
                    <Download className="w-4 h-4" />
                  </button>
                  <button 
                    onClick={() => onDeleteDocument(doc.id)}
                    className="p-2 bg-rose-50 hover:bg-rose-100 text-rose-600 rounded-lg border border-rose-100 transition-colors cursor-pointer"
                    title="Supprimer définitivement"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}

            {filteredDocs.length === 0 && (
              <div className="py-12 text-center text-slate-400 font-bold select-none text-xs">
                Aucun document ne répond à ces critères.
              </div>
            )}
          </div>

        </div>

      </div>

      {/* Column 3: Custom Drag-and-drop simulated section and compliance logs */}
      <div className="space-y-6">
        
        {/* Drag and drop module simulator */}
        <div 
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={`p-8 rounded-2xl border-2 border-dashed text-center transition-all ${
            isDragging 
              ? 'border-brand-500 bg-brand-50/40 text-brand-900' 
              : 'border-slate-300 bg-white hover:border-slate-400'
          }`}
        >
          <HardDrive className={`w-10 h-10 mx-auto mb-3 ${isDragging ? 'text-brand-500 animate-bounce' : 'text-slate-300'}`} />
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">Dépôt rapide par glisser-déposer</h3>
          <p className="text-[11px] text-slate-400 mt-1 max-w-xs mx-auto leading-relaxed">
            Faites glisser n'importe quel devis ou compte-rendu dans cette zone pour l'enregistrer directement en GED.
          </p>
        </div>

        {/* Legal obligations for syndics compliance cards */}
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-xs space-y-4">
          <div className="flex gap-2 items-center text-amber-700">
            <BookOpen className="w-5 h-5 text-amber-500" />
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-805">Rappels Techniques Légaux</h3>
          </div>
          
          <p className="text-[11px] text-slate-500 leading-relaxed">
            Le syndic de l'immeuble est légalement contraint d'archiver de manière permanente les fiches et documents d'entretien suivants:
          </p>

          <div className="space-y-3.5 pt-1">
            <div className="flex items-start gap-2.5 text-xs">
              <span className="w-4 h-4 bg-emerald-50 text-emerald-700 font-bold flex items-center justify-center rounded-sm shrink-0 mt-0.5 text-[9px]">✔</span>
              <div>
                <strong className="font-semibold text-slate-850">Diagnostic Technique Global (DTG)</strong>
                <p className="text-[10px] text-slate-400">Vote obligatoire pour les immeubles construits il y a plus de 10 ans.</p>
              </div>
            </div>

            <div className="flex items-start gap-2.5 text-xs">
              <span className="w-4 h-4 bg-emerald-50 text-emerald-700 font-bold flex items-center justify-center rounded-sm shrink-0 mt-0.5 text-[9px]">✔</span>
              <div>
                <strong className="font-semibold text-slate-850">Fiche Synthétique de Copropriété</strong>
                <p className="text-[10px] text-slate-400">Doit être mise à jour sous 2 mois après clotûre de l'AG.</p>
              </div>
            </div>

            <div className="flex items-start gap-2.5 text-xs">
              <span className="w-4 h-4 bg-amber-50 text-amber-700 font-bold flex items-center justify-center rounded-sm shrink-0 mt-0.5 text-[9px]">!</span>
              <div>
                <strong className="font-semibold text-slate-850">Plan Pluriannuel de Travaux (PPT)</strong>
                <p className="text-[10px] text-slate-400 text-amber-800">Obligatoire d'ici la prochaine convocation d'AG.</p>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* MODAL: UPLOAD FILE SCENE */}
      {showUploadModal && (
        <div id="upload-doc-modal" className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 backdrop-blur-xs">
          <div className="bg-white rounded-2xl border border-slate-150 p-6 md:p-8 max-w-sm w-full shadow-xl space-y-6">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-lg font-bold text-slate-900 font-display">Déposer un document en GED</h3>
              <button 
                onClick={() => setShowUploadModal(false)}
                className="text-slate-400 hover:text-slate-600 font-semibold h-8 w-8 hover:bg-slate-100 rounded-full flex items-center justify-center cursor-pointer"
              >
                ×
              </button>
            </div>

            <form onSubmit={handleSubmitUpload} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-slate-505 uppercase block">Nom du document</label>
                <input 
                  type="text" 
                  value={title} 
                  onChange={(e) => setTitle(e.target.value)} 
                  placeholder="Ex : Diagnostic amiante parties communes"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-xs focus:outline-none focus:border-brand-500"
                  required
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-slate-505 uppercase block">Catégorie d'archive</label>
                <select 
                  value={category} 
                  onChange={(e) => setCategory(e.target.value as any)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-xs focus:outline-none focus:border-brand-550"
                >
                  <option value="rules">Référentiel Technique / Rèlement</option>
                  <option value="meeting_minutes">Compte-rendu d'AG / Procès-Verbal</option>
                  <option value="budget">Comptabilité / Échéancier Budget</option>
                  <option value="contracts">Contrats de Services Extérieurs</option>
                  <option value="letters">Courriers et Recommandés</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold text-slate-505 uppercase block">Taille fichier</label>
                  <input 
                    type="text" 
                    value={fileSize} 
                    onChange={(e) => setFileSize(e.target.value)}
                    placeholder="1.2 MB"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-xs focus:outline-none"
                    required
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold text-slate-505 uppercase block font-sans">Type format</label>
                  <select 
                    value={fileType} 
                    onChange={(e) => setFileType(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-xs focus:outline-none"
                  >
                    <option value="PDF">PDF</option>
                    <option value="DOCX">DOCX</option>
                    <option value="PNG/JPG">PNG/JPG</option>
                    <option value="XLSX">XLSX</option>
                  </select>
                </div>
              </div>

              <div className="flex gap-3 justify-end pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowUploadModal(false)}
                  className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs py-2 px-4 rounded-xl cursor-pointer"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs py-2 px-5 rounded-xl cursor-pointer"
                >
                  Téléverser document
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
