import React, { useState } from 'react';
import { Incident, IncidentComment } from '../types';
import { 
  AlertTriangle, 
  Wrench, 
  MessageSquare, 
  CheckCircle2, 
  Clock, 
  User, 
  Plus, 
  ShieldAlert, 
  Send,
  SlidersHorizontal
} from 'lucide-react';

interface IncidentsProps {
  incidents: Incident[];
  onAddIncident: (incident: Omit<Incident, 'id' | 'comments'>) => void;
  onAddComment: (incidentId: string, comment: Omit<IncidentComment, 'id' | 'date'>) => void;
  onUpdateStatus: (incidentId: string, status: Incident['status']) => void;
  showAddModalDirect: boolean;
  onCloseAddModalDirect: () => void;
}

export default function Incidents({
  incidents,
  onAddIncident,
  onAddComment,
  onUpdateStatus,
  showAddModalDirect,
  onCloseAddModalDirect
}: IncidentsProps) {
  
  const [selectedIncident, setSelectedIncident] = useState<Incident | null>(incidents[0] || null);
  const [statusFilter, setStatusFilter] = useState<string>('all-active');
  const [priorityFilter, setPriorityFilter] = useState<string>('all');
  
  const [showAddModal, setShowAddModal] = useState(false);
  
  // Comment Form State
  const [newCommentText, setNewCommentText] = useState('');
  const [commentorRole, setCommentorRole] = useState<'coproprietaire' | 'syndic'>('syndic');

  // New Incident Form State
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState('');
  const [category, setCategory] = useState<Incident['category']>('plumbing');
  const [priority, setPriority] = useState<Incident['priority']>('medium');
  const [reportedBy, setReportedBy] = useState('Marie Laurent');

  // Filter conditions
  const filteredIncidents = incidents.filter(i => {
    const statusMatch = 
      statusFilter === 'all' ? true :
      statusFilter === 'all-active' ? i.status !== 'solved' : 
      i.status === statusFilter;

    const priorityMatch = priorityFilter === 'all' || i.priority === priorityFilter;
    
    return statusMatch && priorityMatch;
  });

  // Safe selected incident tracking in case list updates
  const activeSelected = incidents.find(i => i.id === selectedIncident?.id) || selectedIncident || null;

  const handleSubmitComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCommentText.trim() || !activeSelected) return;

    onAddComment(activeSelected.id, {
      author: commentorRole === 'syndic' ? 'Syndic Pro (Copilot)' : 'Marie Laurent (Résidente)',
      role: commentorRole,
      content: newCommentText
    });

    setNewCommentText('');
  };

  const handleCreateIncidentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !description || !location) return;

    onAddIncident({
      title,
      description,
      location,
      category,
      priority,
      status: 'new',
      reportedBy,
      dateReported: new Date().toISOString().split('T')[0]
    });

    // Reset Form
    setTitle('');
    setDescription('');
    setLocation('');
    setCategory('plumbing');
    setPriority('medium');
    
    setShowAddModal(false);
    onCloseAddModalDirect();
  };

  const isModalOpen = showAddModal || showAddModalDirect;

  // Visual helper functions
  const getPriorityBadgeClass = (priority: Incident['priority']) => {
    switch (priority) {
      case 'critical': return 'bg-rose-100 text-rose-700 border-rose-200';
      case 'high': return 'bg-amber-100 text-amber-700 border-amber-200';
      case 'medium': return 'bg-blue-100 text-blue-700 border-blue-200';
      default: return 'bg-slate-100 text-slate-700 border-slate-200';
    }
  };

  const getPriorityLabel = (priority: Incident['priority']) => {
    switch (priority) {
      case 'critical': return 'Critique';
      case 'high': return 'Haute';
      case 'medium': return 'Moyenne';
      default: return 'Basse';
    }
  };

  const getStatusBadgeClass = (status: Incident['status']) => {
    switch (status) {
      case 'new': return 'bg-indigo-50 text-indigo-700 border-indigo-150 border';
      case 'assigned': return 'bg-blue-50 text-blue-700 border-blue-150 border';
      case 'work_in_progress': return 'bg-amber-50 text-amber-750 border-amber-150 border';
      case 'solved': return 'bg-emerald-50 text-emerald-700 border-emerald-150 border';
      default: return 'bg-slate-50 text-slate-500 border-slate-150 border';
    }
  };

  const getStatusLabel = (status: Incident['status']) => {
    switch (status) {
      case 'new': return 'Reçu (Nouveau)';
      case 'assigned': return 'Prestataire Assigné';
      case 'work_in_progress': return 'Intervention en Cours';
      case 'solved': return 'Clôturé / Travaux Résolus';
      default: return status;
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-fade-in" id="incidents-section">
      
      {/* Column 1 & 2: Incident Tickets List */}
      <div className="lg:col-span-2 space-y-6">
        
        {/* Filter Toolbar */}
        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="w-4 h-4 text-slate-400" />
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wide">Filtres :</span>
            
            <div className="flex gap-1">
              <button 
                id="btn-filter-inc-active"
                onClick={() => setStatusFilter('all-active')}
                className={`text-[11px] font-bold py-1 px-3 rounded-lg border transition-all cursor-pointer ${
                  statusFilter === 'all-active' ? 'bg-indigo-50 border-indigo-200 text-indigo-700' : 'bg-slate-50 border-slate-100 text-slate-600'
                }`}
              >
                Actifs ({incidents.filter(i => i.status !== 'solved').length})
              </button>
              <button 
                onClick={() => setStatusFilter('all')}
                className={`text-[11px] font-bold py-1 px-3 rounded-lg border transition-all cursor-pointer ${
                  statusFilter === 'all' ? 'bg-slate-900 border-slate-800 text-white' : 'bg-slate-50 border-slate-100 text-slate-600'
                }`}
              >
                Tous ({incidents.length})
              </button>
              <button 
                onClick={() => setStatusFilter('solved')}
                className={`text-[11px] font-bold py-1 px-3 rounded-lg border transition-all cursor-pointer ${
                  statusFilter === 'solved' ? 'bg-emerald-50 border-emerald-200 text-emerald-700' : 'bg-slate-50 border-slate-100 text-slate-600'
                }`}
              >
                Résolus
              </button>
            </div>
          </div>

          <button 
            id="btn-report-incident-inc"
            onClick={() => setShowAddModal(true)}
            className="flex items-center justify-center gap-2 bg-rose-600 hover:bg-rose-700 text-white font-semibold text-xs px-4 py-2.5 rounded-xl transition-all hover:scale-[1.02] cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            Déclarer un incident
          </button>
        </div>

        {/* Tickets Grid/List */}
        <div className="space-y-4">
          {filteredIncidents.map((incident) => (
            <div 
              key={incident.id} 
              onClick={() => setSelectedIncident(incident)}
              className={`bg-white p-5 rounded-2xl border transition-all cursor-pointer flex flex-col md:flex-row md:items-center justify-between gap-4 hover:border-slate-350 ${
                activeSelected?.id === incident.id ? 'border-2 border-brand-500 shadow-xs' : 'border-slate-100 shadow-2xs'
              }`}
            >
              <div className="space-y-3 max-w-full md:max-w-[70%]">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className={`text-[10px] px-2 py-0.5 rounded-md font-bold border ${getPriorityBadgeClass(incident.priority)}`}>
                    Urgence : {getPriorityLabel(incident.priority)}
                  </span>
                  <span className={`text-[10px] px-2 py-0.5 rounded-md font-bold ${getStatusBadgeClass(incident.status)}`}>
                    {getStatusLabel(incident.status)}
                  </span>
                  <span className="text-slate-400 font-mono text-[10px] font-medium">• Signalé le {incident.dateReported}</span>
                </div>

                <div>
                  <h3 className="text-base font-bold text-slate-900 font-display hover:text-brand-700 transition-colors">
                    {incident.title}
                  </h3>
                  <p className="text-slate-500 text-xs mt-1 font-medium leading-relaxed line-clamp-2 md:line-clamp-3">
                    {incident.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 text-[11px] text-slate-500 font-medium">
                  <span className="bg-slate-100 py-0.5 px-2.5 rounded-md font-bold">Lieu: {incident.location}</span>
                  <span className="bg-slate-100 py-0.5 px-2.5 rounded-md">Déclarant: {incident.reportedBy}</span>
                </div>
              </div>

              {/* Comments count & Right element */}
              <div className="flex items-center gap-4 shrink-0 md:self-center border-t md:border-t-0 border-slate-100 pt-3 md:pt-0">
                <div className="flex items-center gap-1.5 text-slate-400 font-bold font-mono text-xs">
                  <MessageSquare className="w-4 h-4 text-slate-300" />
                  <span>{incident.comments.length}</span>
                </div>
                {incident.vendorName && (
                  <div className="bg-brand-50 text-[10px] py-1 px-3 rounded-lg border border-brand-100 font-semibold max-w-xs truncate text-brand-800">
                    Presta: {incident.vendorName}
                  </div>
                )}
              </div>

            </div>
          ))}

          {filteredIncidents.length === 0 && (
            <div className="bg-white rounded-2xl border border-slate-150 border-dashed p-12 text-center text-slate-400">
              <CheckCircle2 className="w-8 h-8 text-emerald-400 mx-auto mb-2" />
              <p className="text-xs font-semibold">Génial! Aucun incident actif à signaler sur ces filtres de sélection.</p>
            </div>
          )}
        </div>

      </div>

      {/* Column 3: Active Ticket Detail and Interactive Messaging */}
      <div className="space-y-6">
        
        {activeSelected ? (
          <div id="incident-detail-panel" className="bg-white rounded-2xl border border-slate-100 shadow-xs flex flex-col justify-between overflow-hidden">
            
            {/* Header */}
            <div className="p-5 border-b border-slate-100 bg-slate-50/50 space-y-3">
              <div className="flex justify-between items-start">
                <span className={`text-[9px] font-bold px-2.5 py-0.5 rounded-full border bg-white ${getPriorityBadgeClass(activeSelected.priority)}`}>
                  {getPriorityLabel(activeSelected.priority)}
                </span>
                
                {/* Simulated Quick State action handler */}
                <div className="flex items-center gap-1">
                  <span className="text-[10px] font-bold text-slate-400">Statut :</span>
                  <select 
                    value={activeSelected.status}
                    onChange={(e) => onUpdateStatus(activeSelected.id, e.target.value as any)}
                    className="bg-white border border-slate-200 rounded py-0.5 px-1.5 text-[10px] font-bold focus:outline-none"
                  >
                    <option value="new">Nouveau</option>
                    <option value="assigned">Assigné</option>
                    <option value="work_in_progress">En cours</option>
                    <option value="solved">Résolu</option>
                  </select>
                </div>
              </div>

              <div>
                <h4 className="text-sm font-bold text-slate-900 font-display leading-tight">{activeSelected.title}</h4>
                <p className="text-[10px] text-slate-400 mt-1 font-semibold">Signalement: {activeSelected.reportedBy} ({activeSelected.dateReported})</p>
              </div>
            </div>

            {/* Comments log (interactive scrollable) */}
            <div className="p-5 space-y-4 max-h-72 overflow-y-auto" id="comment-thread">
              <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Fil d'actualité & Tchat</span>
              
              <div className="space-y-3">
                
                {/* Initial incident description card */}
                <div className="p-3 bg-brand-50/40 border border-brand-100 rounded-xl space-y-1">
                  <span className="text-[9px] uppercase font-extrabold text-brand-800">Sujet déclaré :</span>
                  <p className="text-[11px] text-slate-600 leading-relaxed font-semibold">
                    {activeSelected.description}
                  </p>
                </div>

                {activeSelected.comments.map((comment) => (
                  <div 
                    key={comment.id} 
                    className={`p-3 rounded-xl border space-y-1 text-xs ${
                      comment.role === 'syndic' ? 'bg-indigo-50/50 border-indigo-100 ml-4' : 
                      comment.role === 'prestataire' ? 'bg-amber-50/50 border-amber-100 ml-4' : 
                      'bg-slate-50 border-slate-100 mr-4'
                    }`}
                  >
                    <div className="flex justify-between text-[10px] font-bold">
                      <span className={
                        comment.role === 'syndic' ? 'text-indigo-700' : 
                        comment.role === 'prestataire' ? 'text-amber-700' : 
                        'text-slate-700'
                      }>
                        {comment.author}
                      </span>
                      <span className="text-slate-400 font-mono text-[9px]">{comment.date}</span>
                    </div>
                    <p className="text-[11px] text-slate-600 leading-relaxed font-semibold">
                      {comment.content}
                    </p>
                  </div>
                ))}

              </div>
            </div>

            {/* Interactive Comment Sender Form */}
            <div className="p-4 bg-slate-50 border-t border-slate-100">
              <form onSubmit={handleSubmitComment} className="space-y-3">
                <div className="flex items-center gap-4">
                  <span className="text-[10px] font-bold text-slate-400">Publier en tant que:</span>
                  <div className="flex gap-2">
                    <button 
                      type="button"
                      onClick={() => setCommentorRole('syndic')}
                      className={`text-[9px] py-1 px-2 rounded-md font-bold cursor-pointer transition-all ${
                        commentorRole === 'syndic' ? 'bg-indigo-650 text-white bg-indigo-600' : 'bg-slate-200 text-slate-650'
                      }`}
                    >
                      Syndic Pro
                    </button>
                    <button 
                      type="button"
                      onClick={() => setCommentorRole('coproprietaire')}
                      className={`text-[9px] py-1 px-2 rounded-md font-bold cursor-pointer transition-all ${
                        commentorRole === 'coproprietaire' ? 'bg-indigo-650 text-white bg-indigo-600' : 'bg-slate-200 text-slate-650'
                      }`}
                    >
                      Marie (Copropriétaire)
                    </button>
                  </div>
                </div>

                <div className="relative">
                  <input 
                    type="text" 
                    placeholder="Saisir un message ou une consigne..." 
                    value={newCommentText}
                    onChange={(e) => setNewCommentText(e.target.value)}
                    className="w-full bg-white border border-slate-200 rounded-xl py-2 pl-3.5 pr-10 text-xs focus:outline-none focus:border-indigo-400"
                    required
                  />
                  <button 
                    type="submit"
                    className="absolute right-1.5 top-1/2 -translate-y-1/2 p-1.5 bg-indigo-600 hover:bg-slate-800 text-white rounded-lg transition-colors cursor-pointer"
                  >
                    <Send className="w-3 h-3" />
                  </button>
                </div>
              </form>
            </div>

          </div>
        ) : (
          <div className="bg-slate-50 rounded-2xl border border-slate-200 border-dashed p-8 text-center text-slate-400">
            <AlertTriangle className="w-8 h-8 text-slate-300 mx-auto mb-2" />
            <p className="text-xs font-semibold">Activez ou cliquez sur un ticket pour piloter les relances de travaux ou formuler des commentaires d'interventions.</p>
          </div>
        )}

      </div>

      {/* MODAL: REPORT INCIDENT */}
      {isModalOpen && (
        <div id="add-incident-modal" className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 backdrop-blur-xs">
          <div className="bg-white rounded-2xl border border-slate-150 p-6 md:p-8 max-w-md w-full shadow-xl space-y-6">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-lg font-bold text-slate-900 font-display">Signaler un désordre technique</h3>
              <button 
                onClick={() => { setShowAddModal(false); onCloseAddModalDirect(); }}
                className="text-slate-400 hover:text-slate-600 font-semibold h-8 w-8 hover:bg-slate-100 rounded-full flex items-center justify-center cursor-pointer"
              >
                ×
              </button>
            </div>

            <form onSubmit={handleCreateIncidentSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-slate-550 uppercase block">Intitulé du problème</label>
                <input 
                  type="text" 
                  value={title} 
                  onChange={(e) => setTitle(e.target.value)} 
                  placeholder="Ex : Panne de digicode hall B"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-xs focus:outline-none focus:border-brand-500 focus:bg-white"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold text-slate-550 uppercase block">Catégorie technique</label>
                  <select 
                    value={category} 
                    onChange={(e) => setCategory(e.target.value as any)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-xs focus:outline-none focus:border-brand-500 focus:bg-white"
                  >
                    <option value="plumbing">Plomberie</option>
                    <option value="electrical">Électricité</option>
                    <option value="elevator">Ascenseur</option>
                    <option value="structure">Gros œuvre / Serrurerie</option>
                    <option value="cleaning">Entretien de ménage</option>
                    <option value="security">Sécurité / Hall</option>
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold text-slate-550 uppercase block">Niveau d'urgence</label>
                  <select 
                    value={priority} 
                    onChange={(e) => setPriority(e.target.value as any)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-xs focus:outline-none focus:border-brand-505"
                  >
                    <option value="low">Faible</option>
                    <option value="medium">Moyenne</option>
                    <option value="high">Haute (Bloquant)</option>
                    <option value="critical">Critique (Inondation, etc.)</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-slate-505 uppercase block">Localisation précise</label>
                <input 
                  type="text" 
                  value={location} 
                  onChange={(e) => setLocation(e.target.value)} 
                  placeholder="Ex : Parking -2 place N°34 ou Escaliers A 3e étg"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-xs focus:outline-none focus:border-brand-500"
                  required
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-slate-505 uppercase block">Copropriétaire déclarant</label>
                <select 
                  value={reportedBy} 
                  onChange={(e) => setReportedBy(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-xs focus:outline-none focus:border-brand-500"
                >
                  <option value="Marie Laurent">Marie Laurent</option>
                  <option value="Jean Dupont">Jean Dupont</option>
                  <option value="Pierre Moreau">Pierre Moreau</option>
                  <option value="Antoine Petit">Antoine Petit</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-slate-555 uppercase block">Description explicite du désagrément</label>
                <textarea 
                  value={description} 
                  onChange={(e) => setDescription(e.target.value)} 
                  placeholder="Décrivez les conséquences du problème..."
                  rows={3}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-xs focus:outline-none focus:border-brand-500 resize-none font-medium leading-relaxed"
                  required
                />
              </div>

              <div className="flex gap-3 justify-end pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => { setShowAddModal(false); onCloseAddModalDirect(); }}
                  className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs py-2 px-4 rounded-xl cursor-pointer"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="bg-rose-600 hover:bg-rose-700 text-white font-semibold text-xs py-2 px-5 rounded-xl cursor-pointer shadow-xs"
                >
                  Publier l'incident et notifier le syndic
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
