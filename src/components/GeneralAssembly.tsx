import React, { useState } from 'react';
import { Assembly, Resolution, CoOwner } from '../types';
import { 
  Calendar, 
  MapPin, 
  Vote, 
  CheckCircle, 
  XCircle, 
  AlertCircle, 
  ChevronRight, 
  UserCheck, 
  Plus, 
  Info, 
  Users 
} from 'lucide-react';

interface GeneralAssemblyProps {
  assemblies: Assembly[];
  coOwners: CoOwner[];
  onCastVote: (assemblyId: string, resolutionId: string, voteType: 'for' | 'against' | 'abstain', tantiemes: number) => void;
  onAddResolution: (assemblyId: string, resolution: Omit<Resolution, 'id' | 'votesFor' | 'votesAgainst' | 'votesAbstain' | 'status'>) => void;
}

export default function GeneralAssembly({
  assemblies,
  coOwners,
  onCastVote,
  onAddResolution
}: GeneralAssemblyProps) {
  
  const [selectedAssembly, setSelectedAssembly] = useState<Assembly | null>(
    assemblies.find(a => a.status === 'scheduled') || assemblies[0] || null
  );

  // Simulated Voting Persona: Users can cycle co-owners to act as them! This makes the demo extremely fun
  const [voterPersona, setVoterPersona] = useState<CoOwner>(coOwners[1] || coOwners[0]);
  const [votedResolutions, setVotedResolutions] = useState<Record<string, 'for' | 'against' | 'abstain'>>({});
  
  // Resolution Creator Form
  const [showAddResModal, setShowAddResModal] = useState(false);
  const [resTitle, setResTitle] = useState('');
  const [resDescription, setResDescription] = useState('');
  const [resArticle, setResArticle] = useState('Article 24 (Majorité simple)');

  const handleVoteClick = (resolutionId: string, type: 'for' | 'against' | 'abstain') => {
    if (!selectedAssembly) return;

    // Check if they already voted with this exact persona on this resolution
    const voteKey = `${voterPersona.id}-${resolutionId}`;
    if (votedResolutions[voteKey]) {
      alert("Vous avez déjà exprimé votre vote pour cette résolution sous cette identité !");
      return;
    }

    // Cast vote (this lifts state to App.tsx)
    onCastVote(selectedAssembly.id, resolutionId, type, voterPersona.totalTantiemes);
    
    // Track that this persona voted
    setVotedResolutions({
      ...votedResolutions,
      [voteKey]: type
    });
  };

  const handleSubmitResolution = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedAssembly || !resTitle || !resDescription) return;

    // Get order number next
    const nextNum = selectedAssembly.resolutions.length + 1;

    onAddResolution(selectedAssembly.id, {
      number: nextNum,
      title: resTitle,
      description: resDescription,
      article: resArticle
    });

    setResTitle('');
    setResDescription('');
    setShowAddResModal(false);
  };

  const getVoteCountsPercent = (res: Resolution) => {
    const total = res.votesFor + res.votesAgainst + res.votesAbstain;
    if (total === 0) return { for: 0, against: 0, abstain: 0 };
    return {
      for: Math.round((res.votesFor / total) * 100),
      against: Math.round((res.votesAgainst / total) * 100),
      abstain: Math.round((res.votesAbstain / total) * 100),
    };
  };

  // Helper to determine approval status based on article legal framework
  const checkResolutionOutcome = (res: Resolution): { label: string; bg: string; text: string; icon: React.ReactNode } => {
    const totalRepresentedTantiemes = 1000; // base scale
    
    if (res.status !== 'pending') {
      return res.status === 'accepted' 
        ? { label: 'Adoptée', bg: 'bg-emerald-50 text-emerald-700 border-emerald-200', text: 'text-emerald-700', icon: <CheckCircle className="w-4 h-4" /> }
        : { label: 'Rejetée', bg: 'bg-rose-50 text-rose-750 border-rose-200', text: 'text-rose-700', icon: <XCircle className="w-4 h-4" /> };
    }

    // Evaluate live pending vote counts
    const totalVotesExpressed = res.votesFor + res.votesAgainst + res.votesAbstain;
    
    if (res.article.includes('Article 25')) {
      // Article 25 requires absolute majority: more than 500/1000 (50% of the entire building, not just voting expressed)
      if (res.votesFor > 500) {
        return { label: 'Adoptée (Maj. Art 25)', bg: 'bg-emerald-50 border-emerald-200 border text-emerald-800', text: 'text-emerald-700', icon: <CheckCircle className="w-4 h-4" /> };
      } else if (res.votesAgainst >= 500 || (totalVotesExpressed > 850 && res.votesFor < 500)) {
        return { label: 'Rejetée (Manque de voix)', bg: 'bg-rose-50 border-rose-200 border text-rose-800', text: 'text-rose-700', icon: <XCircle className="w-4 h-4" /> };
      } else {
        return { label: 'En attente de quorum (Maj. Absolue requis > 500‰)', bg: 'bg-amber-50 border-amber-200 border text-amber-800', text: 'text-amber-800', icon: <AlertCircle className="w-4 h-4" /> };
      }
    } else {
      // Article 24 requires simple majority: more FOR votes than AGAINST votes of those expressed
      if (totalVotesExpressed > 0) {
        if (res.votesFor > res.votesAgainst) {
          return { label: 'Adoptée (Maj. Art 24)', bg: 'bg-emerald-50 border-emerald-100 border text-emerald-800', text: 'text-emerald-705', icon: <CheckCircle className="w-4 h-4" /> };
        } else {
          return { label: 'Rejetée (Maj. Art 24)', bg: 'bg-rose-50 border-rose-100 border text-rose-800', text: 'text-rose-755', icon: <XCircle className="w-4 h-4" /> };
        }
      } else {
        return { label: 'Aucun vote exprimé', bg: 'bg-slate-50 border-slate-100 border text-slate-500', text: 'text-slate-400', icon: <Info className="w-4 h-4" /> };
      }
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-fade-in" id="assembly-section">
      
      {/* Column 1: Assembly Selection & Persona Settings */}
      <div className="space-y-6">
        
        {/* Assembly Sessions selection Box */}
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-xs space-y-4">
          <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider text-[10px]">Sessions d'Assemblées Générales</h3>
          
          <div className="space-y-3">
            {assemblies.map((assembly) => (
              <div 
                key={assembly.id}
                onClick={() => setSelectedAssembly(assembly)}
                className={`p-4 rounded-xl border cursor-pointer transition-all ${
                  selectedAssembly?.id === assembly.id 
                    ? 'border-brand-500 bg-brand-50/25 shadow-2xs' 
                    : 'border-slate-100 hover:border-slate-200 bg-slate-50/50'
                }`}
              >
                <div className="flex justify-between items-start">
                  <span className={`text-[9px] px-2 py-0.5 rounded-md font-bold uppercase ${
                    assembly.status === 'scheduled' ? 'bg-amber-50 text-amber-700 border border-amber-100' : 'bg-emerald-100 text-emerald-800'
                  }`}>
                    {assembly.status === 'scheduled' ? 'Programmée' : 'Clôturée'}
                  </span>
                  <span className="text-[10px] text-slate-400 font-bold font-mono">{assembly.date}</span>
                </div>
                <h4 className="text-xs font-bold text-slate-905 text-slate-900 mt-2 hover:text-brand-700">{assembly.title}</h4>
                <p className="text-[10px] text-slate-500 flex items-center gap-1.5 mt-1 font-semibold">
                  <MapPin className="w-3.5 h-3.5 text-slate-400" />
                  {assembly.location}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Dynamic Voter Persona Selection Panel */}
        {selectedAssembly?.status === 'scheduled' && (
          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-xs space-y-4">
            <div className="flex items-center gap-2 text-indigo-700">
              <Users className="w-5 h-5" />
              <h3 className="text-sm font-bold uppercase tracking-wider text-[10px]">Simulateur de copropriétaire</h3>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed">
              Sélectionnez un profil ci-dessous pour voter en son nom et observer comment sa quote-part budgétaire (tantièmes) modifie instantanément l'issue légale des résolutions !
            </p>

            <div className="space-y-2 pt-2">
              <label className="text-[10px] font-bold text-slate-405 text-slate-400 uppercase block">Voter en tant que :</label>
              <select 
                value={voterPersona.id}
                onChange={(e) => {
                  const found = coOwners.find(c => c.id === e.target.value);
                  if (found) setVoterPersona(found);
                }}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-xs font-bold focus:outline-none"
              >
                {coOwners.map((owner) => (
                  <option key={owner.id} value={owner.id}>
                    {owner.lastName} {owner.firstName} ({owner.totalTantiemes} ‰ - tantièmes)
                  </option>
                ))}
              </select>
            </div>

            <div className="p-3 bg-indigo-50 border border-indigo-100 rounded-xl flex items-start gap-2 text-xs text-indigo-900 font-semibold leading-relaxed">
              <UserCheck className="w-4 h-4 text-indigo-505 text-indigo-600 shrink-0 mt-0.5" />
              <span>
                Identité active : <strong>{voterPersona.firstName} {voterPersona.lastName}</strong>.<br />
                Votre voix pèse pour <strong>{voterPersona.totalTantiemes} ‰</strong> du pouvoir de décision.
              </span>
            </div>
          </div>
        )}

      </div>

      {/* Column 2 & 3: Selected Assembly & Resolutions details */}
      <div className="lg:col-span-2 space-y-6">
        
        {selectedAssembly ? (
          <div className="bg-white p-6 md:p-8 rounded-2xl border border-slate-100 shadow-xs space-y-6">
            
            <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-slate-100 pb-4 gap-4">
              <div>
                <span className="text-[10px] uppercase font-bold text-slate-400 block tracking-wide">
                  {selectedAssembly.type === 'ordinary' ? 'ORDINAIRE' : 'EXTRAORDINAIRE'} • QUORUM {selectedAssembly.quorumNeededPercent}%
                </span>
                <h2 className="text-xl font-bold text-slate-900 mt-1 font-display">
                  {selectedAssembly.title}
                </h2>
                <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 mt-2 font-medium">
                  <span className="flex items-center gap-1.5"><Calendar className="w-4 h-4 text-slate-400" /> Le {selectedAssembly.date} à {selectedAssembly.time}</span>
                  <span className="flex items-center gap-1.5"><MapPin className="w-4 h-4 text-slate-400" /> {selectedAssembly.location}</span>
                </div>
              </div>

              {selectedAssembly.status === 'scheduled' && (
                <button 
                  id="btn-add-resolution"
                  onClick={() => setShowAddResModal(true)}
                  className="flex items-center justify-center gap-1.5 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold py-2 px-3.5 rounded-xl cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  Insérer Résolution
                </button>
              )}
            </div>

            {/* Resolutions Loop */}
            <div className="space-y-8">
              <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider text-[10px] border-b border-slate-100 pb-2">
                Ordre du jour & résolutions ({selectedAssembly.resolutions.length})
              </h3>

              {selectedAssembly.resolutions.map((res) => {
                const outcome = checkResolutionOutcome(res);
                const percent = getVoteCountsPercent(res);
                const voteKey = `${voterPersona.id}-${res.id}`;
                const hasVoted = votedResolutions[voteKey];

                return (
                  <div key={res.id} className="space-y-4 border-b border-slate-100/60 pb-6 last:border-0 last:pb-0">
                    
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                      <div className="space-y-1.5">
                        <span className="text-[10px] uppercase font-bold text-slate-405 text-slate-400 tracking-wider">Résolution N°{res.number}</span>
                        <h4 className="text-base font-bold text-slate-900 leading-snug">{res.title}</h4>
                        <p className="text-xs text-slate-405 text-slate-400 font-medium">Cadre légal: <span className="font-semibold text-slate-600">{res.article}</span></p>
                      </div>
                      
                      {/* Legal Outcome Badge */}
                      <span className={`text-[10px] px-3 py-1 rounded-full font-bold uppercase shrink-0 border h-max flex items-center gap-1.5 ${outcome.bg}`}>
                        {outcome.icon}
                        {outcome.label}
                      </span>
                    </div>

                    <p className="text-xs text-slate-500 leading-relaxed font-semibold">
                      {res.description}
                    </p>

                    {/* Voting Progress visual columns */}
                    <div className="space-y-2 bg-slate-50/50 p-4 rounded-xl border border-slate-100">
                      <div className="flex justify-between items-center text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                        <span>Score des tantièmes exprimés</span>
                        <span>Total votes: {res.votesFor + res.votesAgainst + res.votesAbstain} / 1000 ‰</span>
                      </div>
                      
                      {/* Interactive Colored horizontal bars */}
                      <div className="w-full h-3 rounded-full overflow-hidden flex bg-slate-100 font-mono text-[9px] text-white font-extrabold text-center">
                        <div 
                          className="bg-emerald-500 h-full flex items-center justify-center transition-all duration-300"
                          style={{ width: `${percent.for}%` }}
                          title={`Pour: ${res.votesFor} ‰`}
                        >
                          {percent.for > 10 && `${percent.for}%`}
                        </div>
                        <div 
                          className="bg-rose-500 h-full flex items-center justify-center transition-all duration-300"
                          style={{ width: `${percent.against}%` }}
                          title={`Contre: ${res.votesAgainst} ‰`}
                        >
                          {percent.against > 10 && `${percent.against}%`}
                        </div>
                        <div 
                          className="bg-slate-400 h-full flex items-center justify-center transition-all duration-300"
                          style={{ width: `${percent.abstain}%` }}
                          title={`Abstention: ${res.votesAbstain} ‰`}
                        >
                          {percent.abstain > 10 && `${percent.abstain}%`}
                        </div>
                      </div>

                      <div className="flex justify-between text-[11px] text-slate-600 font-medium pt-1">
                        <span className="flex items-center gap-1.5 font-bold"><span className="w-2.5 h-2.5 rounded-full bg-emerald-500" /> Pour : {res.votesFor} ‰</span>
                        <span className="flex items-center gap-1.5 font-bold"><span className="w-2.5 h-2.5 rounded-full bg-rose-500" /> Contre : {res.votesAgainst} ‰</span>
                        <span className="flex items-center gap-1.5 font-bold"><span className="w-2.5 h-2.5 rounded-full bg-slate-400" /> Abstention : {res.votesAbstain} ‰</span>
                      </div>
                    </div>

                    {/* Conditional interactive Voting buttons */}
                    {selectedAssembly.status === 'scheduled' ? (
                      <div className="flex flex-wrap items-center justify-between gap-3 bg-indigo-50/20 p-3 rounded-xl border border-indigo-100/40">
                        <div className="flex items-center gap-1">
                          <Vote className="w-4 h-4 text-indigo-550 text-indigo-605 text-indigo-600" />
                          <span className="text-[11px] font-bold text-slate-500">Exprimez votre avis :</span>
                        </div>
                        
                        <div className="flex items-center gap-2">
                          <button
                            disabled={!!hasVoted}
                            onClick={() => handleVoteClick(res.id, 'for')}
                            className={`text-xs py-1.5 px-4 rounded-xl border font-bold cursor-pointer transition-all ${
                              hasVoted === 'for'
                                ? 'bg-emerald-500 border-emerald-500 text-white' 
                                : hasVoted ? 'bg-slate-50 text-slate-300 border-slate-200 cursor-not-allowed'
                                : 'bg-white hover:bg-emerald-50 border-emerald-200 text-emerald-600 shadow-3xs'
                            }`}
                          >
                            ✓ POUR
                          </button>
                          <button
                            disabled={!!hasVoted}
                            onClick={() => handleVoteClick(res.id, 'against')}
                            className={`text-xs py-1.5 px-4 rounded-xl border font-bold cursor-pointer transition-all ${
                              hasVoted === 'against'
                                ? 'bg-rose-500 border-rose-500 text-white' 
                                : hasVoted ? 'bg-slate-50 text-slate-300 border-slate-200 cursor-not-allowed'
                                : 'bg-white hover:bg-rose-50 border-rose-200 text-rose-600 shadow-3xs'
                            }`}
                          >
                            ✗ CONTRE
                          </button>
                          <button
                            disabled={!!hasVoted}
                            onClick={() => handleVoteClick(res.id, 'abstain')}
                            className={`text-xs py-1.5 px-4 rounded-xl border font-bold cursor-pointer transition-all ${
                              hasVoted === 'abstain'
                                ? 'bg-slate-500 border-slate-500 text-white' 
                                : hasVoted ? 'bg-slate-50 text-slate-300 border-slate-200 cursor-not-allowed'
                                : 'bg-white hover:bg-slate-100 border-slate-200 text-slate-500 shadow-3xs'
                            }`}
                          >
                            ABSTENTION
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="text-[10px] text-slate-400 font-bold bg-slate-50 p-2 text-center rounded-lg">
                        ⚠️ Les scrutins sont clos pour cette session passée. Procès-verbal envoyé par recommandé électronique.
                      </div>
                    )}

                  </div>
                );
              })}

            </div>

          </div>
        ) : (
          <div className="bg-slate-50 rounded-2xl border border-slate-200 border-dashed p-8 text-center text-slate-400">
            <Vote className="w-8 h-8 text-slate-400 mx-auto mb-2" />
            <p className="text-xs font-semibold">Veuillez sélectionner une assemblée générale sur le panneau de gauche pour en étudier les résolutions.</p>
          </div>
        )}

      </div>

      {/* MODAL: ADD RESOLUTION */}
      {showAddResModal && selectedAssembly && (
        <div id="add-resolution-modal" className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 backdrop-blur-xs">
          <div className="bg-white rounded-2xl border border-slate-150 p-6 md:p-8 max-w-md w-full shadow-xl space-y-6">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-lg font-bold text-slate-900 font-display">Insérer une nouvelle résolution d'AG</h3>
              <button 
                onClick={() => setShowAddResModal(false)}
                className="text-slate-400 hover:text-slate-600 font-semibold h-8 w-8 hover:bg-slate-100 rounded-full flex items-center justify-center cursor-pointer"
              >
                ×
              </button>
            </div>

            <form onSubmit={handleSubmitResolution} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-slate-505 uppercase block font-sans">Titre du sujet</label>
                <input 
                  type="text" 
                  value={resTitle} 
                  onChange={(e) => setResTitle(e.target.value)} 
                  placeholder="Ex : Vote des honoraires complémentaires syndic"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-xs focus:outline-none focus:border-brand-500 focus:bg-white"
                  required
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-slate-505 uppercase block">Mode de Majorité (Cadre légal 1965)</label>
                <select 
                  value={resArticle} 
                  onChange={(e) => setResArticle(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-xs focus:outline-none focus:border-brand-500 focus:bg-white"
                >
                  <option value="Article 24 (Majorité simple des copropriétaires votants)">Article 24 (Majorité simple)</option>
                  <option value="Article 25 (Majorité absolue des tantièmes de la copropriété)">Article 25 (Majorité absolue - 501/1000 ‰)</option>
                  <option value="Article 26 (Majorité qualifiée double)">Article 26 (Majorité double - 2/3 des voix)</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-slate-555 uppercase block">Description & Texte de la résolution</label>
                <textarea 
                  value={resDescription} 
                  onChange={(e) => setResDescription(e.target.value)} 
                  placeholder="Texte soumis au scrutin collectif..."
                  rows={4}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-xs focus:outline-none focus:border-brand-500 focus:bg-white resize-none font-medium leading-relaxed"
                  required
                />
              </div>

              <div className="p-3 bg-amber-50 border border-amber-200 text-amber-900 rounded-xl text-[11px] flex items-start gap-1.5">
                <Info className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <span>
                  L'inscription de résolutions complémentaires à l'ordre du jour doit légalement s'accompagner de justificatifs et devis joints.
                </span>
              </div>

              <div className="flex gap-3 justify-end pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowAddResModal(false)}
                  className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs py-2 px-4 rounded-xl cursor-pointer"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs py-2 px-5 rounded-xl cursor-pointer"
                >
                  Ajouter à l'ordre du jour
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
