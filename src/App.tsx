import React, { useState } from 'react';
import { 
  Building, 
  CoOwner, 
  Expense, 
  Budget, 
  Incident, 
  Assembly, 
  Document,
  Resolution
} from './types';
import { 
  initialBuilding, 
  initialCoOwners, 
  initialExpenses, 
  initialBudget, 
  initialIncidents, 
  initialAssemblies, 
  initialDocuments 
} from './initialData';

// Component Imports
import Dashboard from './components/Dashboard';
import CoOwners from './components/CoOwners';
import Budgets from './components/Budgets';
import Incidents from './components/Incidents';
import GeneralAssembly from './components/GeneralAssembly';
import Documents from './components/Documents';
import AICopilot from './components/AICopilot';

// Lucide Icons
import { 
  LayoutDashboard, 
  Users, 
  Euro, 
  Wrench, 
  Vote, 
  FolderLock, 
  Sparkles, 
  ShieldAlert, 
  Compass, 
  BellRing,
  CheckCircle,
  Smartphone
} from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  
  // App States
  const [building, setBuilding] = useState<Building>(initialBuilding);
  const [coOwners, setCoOwners] = useState<CoOwner[]>(initialCoOwners);
  const [expenses, setExpenses] = useState<Expense[]>(initialExpenses);
  const [budget, setBudget] = useState<Budget>(initialBudget);
  const [incidents, setIncidents] = useState<Incident[]>(initialIncidents);
  const [assemblies, setAssemblies] = useState<Assembly[]>(initialAssemblies);
  const [documents, setDocuments] = useState<Document[]>(initialDocuments);

  // Global modals control states (can be triggered from dashboard to other tabs)
  const [showDirectIncidentModal, setShowDirectIncidentModal] = useState<boolean>(false);
  const [showDirectExpenseModal, setShowDirectExpenseModal] = useState<boolean>(false);

  // Toast / State notifications simulation
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  // State Action: Record Co-owner Funds payment
  const handleRecordPayment = (coOwnerId: string, amount: number) => {
    setCoOwners(prev => prev.map(co => {
      if (co.id === coOwnerId) {
        // Balance reduces debt (or becomes positive)
        const updatedBalance = co.balance + amount;
        showToast(`💰 Paiement de ${amount} € bien encastré pour ${co.firstName} ${co.lastName}.`);
        return { ...co, balance: updatedBalance };
      }
      return co;
    }));
  };

  // State Action: Onboard New CoOwner
  const handleAddCoOwner = (newCo: Omit<CoOwner, 'id'>) => {
    const fresh: CoOwner = {
      ...newCo,
      id: `owner-${Date.now()}`
    };
    setCoOwners(prev => [...prev, fresh]);
    showToast(`👤 Copropriétaire ${newCo.lastName} enregistré avec ${newCo.totalTantiemes} ‰ millièmes.`);
  };

  // State Action: Register Expense Bill
  const handleAddExpense = (newExp: Omit<Expense, 'id'>) => {
    const fresh: Expense = {
      ...newExp,
      id: `expense-${Date.now()}`
    };
    setExpenses(prev => [fresh, ...prev]);
    showToast(`🧾 Dépense de ${newExp.amount} € enregistrée dans le grand livre.`);
  };

  // State Action: File New Incident report
  const handleAddIncident = (newInc: Omit<Incident, 'id' | 'comments'>) => {
    const fresh: Incident = {
      ...newInc,
      id: `inc-${Date.now()}`,
      comments: []
    };
    setIncidents(prev => [fresh, ...prev]);
    showToast(`🔧 Nouveau signalement publié : "${newInc.title}".`);
  };

  // State Action: Add comment on maintenance ticket thread
  const handleAddComment = (incidentId: string, briefComment: any) => {
    setIncidents(prev => prev.map(inc => {
      if (inc.id === incidentId) {
        const freshComment = {
          ...briefComment,
          id: `comment-${Date.now()}`,
          date: new Date().toISOString().split('T')[0]
        };
        return {
          ...inc,
          comments: [...inc.comments, freshComment]
        };
      }
      return inc;
    }));
    showToast("💬 Message publié sur le fil d'incident.");
  };

  // State Action: Update ticket stage status
  const handleUpdateIncidentStatus = (incidentId: string, status: Incident['status']) => {
    setIncidents(prev => prev.map(inc => {
      if (inc.id === incidentId) {
        return { ...inc, status };
      }
      return inc;
    }));
    showToast(`🔄 Statut de l'incident mis à jour.`);
  };

  // State Action: Cast Live vote on GA resolution
  const handleCastVote = (
    assemblyId: string, 
    resolutionId: string, 
    voteType: 'for' | 'against' | 'abstain', 
    tantiemesShares: number
  ) => {
    setAssemblies(prev => prev.map(asm => {
      if (asm.id === assemblyId) {
        const nextRes = asm.resolutions.map(res => {
          if (res.id === resolutionId) {
            let addFor = 0;
            let addAgainst = 0;
            let addAbstain = 0;

            if (voteType === 'for') addFor = tantiemesShares;
            else if (voteType === 'against') addAgainst = tantiemesShares;
            else addAbstain = tantiemesShares;

            showToast(`🗳️ Vote exprimé : +${tantiemesShares} ‰ rajoutés.`);

            return {
              ...res,
              votesFor: res.votesFor + addFor,
              votesAgainst: res.votesAgainst + addAgainst,
              votesAbstain: res.votesAbstain + addAbstain,
            };
          }
          return res;
        });
        return { ...asm, resolutions: nextRes };
      }
      return asm;
    }));
  };

  // State Action: Insert Resolution in GA Order of business
  const handleAddResolution = (assemblyId: string, newRes: Omit<Resolution, 'id' | 'votesFor' | 'votesAgainst' | 'votesAbstain' | 'status'>) => {
    const created: Resolution = {
      ...newRes,
      id: `res-${Date.now()}`,
      votesFor: 0,
      votesAgainst: 0,
      votesAbstain: 0,
      status: 'pending'
    };

    setAssemblies(prev => prev.map(asm => {
      if (asm.id === assemblyId) {
        return {
          ...asm,
          resolutions: [...asm.resolutions, created]
        };
      }
      return asm;
    }));
    showToast(`📝 Sujet d'AG ajouté : N°${newRes.number} - ${newRes.title}.`);
  };

  // State Action: Upload legal file PDF
  const handleUploadDocument = (newDoc: Omit<Document, 'id' | 'uploadDate'>) => {
    const fresh: Document = {
      ...newDoc,
      id: `doc-${Date.now()}`,
      uploadDate: new Date().toISOString().split('T')[0]
    };
    setDocuments(prev => [fresh, ...prev]);
    showToast(`📂 Document archivé avec succès.`);
  };

  // State Action: Purge document
  const handleDeleteDocument = (docId: string) => {
    setDocuments(prev => prev.filter(d => d.id !== docId));
    showToast("🗑️ Document supprimé.");
  };

  return (
    <div className="min-h-screen bg-[#0F0F11] flex flex-col md:flex-row font-sans text-gray-300 transition-colors antialiased">
      
      {/* Dynamic Slide notifications panel */}
      {toastMessage && (
        <div id="toast-notif" className="fixed top-5 right-5 z-50 bg-[#1E1E22] text-white shadow-xl rounded-xl border border-[#2A2A2D] p-4 font-semibold text-xs animate-slide-in flex items-center gap-2">
          <CheckCircle className="w-4 h-4 text-indigo-400 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Modern High-End Left Sidebar */}
      <aside className="w-full md:w-64 bg-[#121214] text-gray-300 md:min-h-screen flex flex-col justify-between shrink-0 border-r border-[#2A2A2D] z-10 p-5 md:py-8 space-y-6">
        
        {/* Core Header info */}
        <div className="space-y-6">
          <div className="flex items-center gap-3.5 border-b border-[#2A2A2D] pb-4">
            <span className="p-2.5 bg-indigo-600 rounded-xl text-white shadow-md">
              <Compass className="w-5 h-5" />
            </span>
            <div>
              <h1 className="text-xl font-extrabold tracking-tight text-white font-display">
                SyndicPro
              </h1>
              <span className="text-[10px] uppercase font-mono font-bold tracking-wider text-gray-500 mt-0.5">SaaS Admin v3.2</span>
            </div>
          </div>

          {/* Nav groups */}
          <nav className="space-y-1" id="nav-tabs">
            
            <button
              id="tab-dashboard"
              onClick={() => setActiveTab('dashboard')}
              className={`w-full flex items-center gap-3 px-3.5 py-3 rounded-xl text-xs font-bold transition-all duration-150 cursor-pointer border ${
                activeTab === 'dashboard' 
                  ? 'bg-[#1E1E22] text-white border-[#2A2A2D] shadow-xs' 
                  : 'text-gray-400 hover:bg-[#1E1E22]/60 hover:text-white border-transparent'
              }`}
            >
              <LayoutDashboard className="w-4.5 h-4.5" />
              Tableau de bord
            </button>

            <button
              id="tab-residents"
              onClick={() => setActiveTab('residents')}
              className={`w-full flex items-center gap-3 px-3.5 py-3 rounded-xl text-xs font-bold transition-all duration-150 cursor-pointer border ${
                activeTab === 'residents' 
                  ? 'bg-[#1E1E22] text-white border-[#2A2A2D] shadow-xs' 
                  : 'text-gray-400 hover:bg-[#1E1E22]/60 hover:text-white border-transparent'
              }`}
            >
              <Users className="w-4.5 h-4.5" />
              Copropriétaires
            </button>

            <button
              id="tab-budgets"
              onClick={() => setActiveTab('budgets')}
              className={`w-full flex items-center gap-3 px-3.5 py-3 rounded-xl text-xs font-bold transition-all duration-150 cursor-pointer border ${
                activeTab === 'budgets' 
                  ? 'bg-[#1E1E22] text-white border-[#2A2A2D] shadow-xs' 
                  : 'text-gray-400 hover:bg-[#1E1E22]/60 hover:text-white border-transparent'
              }`}
            >
              <Euro className="w-4.5 h-4.5" />
              Comptes & Budgets
            </button>

            <button
              id="tab-incidents"
              onClick={() => setActiveTab('incidents')}
              className={`w-full flex items-center gap-3 px-3.5 py-3 rounded-xl text-xs font-bold transition-all duration-150 cursor-pointer border ${
                activeTab === 'incidents' 
                  ? 'bg-[#1E1E22] text-white border-[#2A2A2D] shadow-xs' 
                  : 'text-gray-400 hover:bg-[#1E1E22]/60 hover:text-white border-transparent'
              }`}
            >
              <Wrench className="w-4.5 h-4.5" />
              Incidents & Travaux
            </button>

            <button
              id="tab-resolutions"
              onClick={() => setActiveTab('resolutions')}
              className={`w-full flex items-center gap-3 px-3.5 py-3 rounded-xl text-xs font-bold transition-all duration-150 cursor-pointer border ${
                activeTab === 'resolutions' 
                  ? 'bg-[#1E1E22] text-white border-[#2A2A2D] shadow-xs' 
                  : 'text-gray-400 hover:bg-[#1E1E22]/60 hover:text-white border-transparent'
              }`}
            >
              <Vote className="w-4.5 h-4.5" />
              Assemblées & Votes
            </button>

            <button
              id="tab-documents"
              onClick={() => setActiveTab('documents')}
              className={`w-full flex items-center gap-3 px-3.5 py-3 rounded-xl text-xs font-bold transition-all duration-150 cursor-pointer border ${
                activeTab === 'documents' 
                  ? 'bg-[#1E1E22] text-white border-[#2A2A2D] shadow-xs' 
                  : 'text-gray-400 hover:bg-[#1E1E22]/60 hover:text-white border-transparent'
              }`}
            >
              <FolderLock className="w-4.5 h-4.5" />
              Coffre-fort GED
            </button>

            <button
              id="tab-copilot"
              onClick={() => setActiveTab('copilot')}
              className={`w-full flex items-center gap-3 px-3.5 py-3 rounded-xl text-xs font-bold transition-all duration-150 cursor-pointer border ${
                activeTab === 'copilot' 
                  ? 'bg-indigo-650 bg-indigo-600 text-white shadow-md border-indigo-700' 
                  : 'text-indigo-400 hover:bg-[#1E1E22]/60 hover:text-white border-transparent'
              }`}
            >
              <Sparkles className="w-4.5 h-4.5" />
              Assistance IA
            </button>

          </nav>
        </div>

        {/* Co-ownership info badge */}
        <div className="bg-[#1E1E22] p-4 rounded-xl border border-[#2A2A2D] mt-auto">
          <div className="flex gap-2 items-center">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-[10px] font-bold text-gray-300 bg-[#121214] py-0.5 px-2.5 rounded uppercase tracking-wide border border-[#2A2A2D]">
              Mode Démo
            </span>
          </div>
          <p className="text-[11px] font-semibold text-gray-400 leading-snug mt-2">
            Mise en conformité Loi Alur & diagnostics technique collective 2026.
          </p>
        </div>

      </aside>

      {/* Main content frame container */}
      <main className="flex-1 overflow-x-hidden p-6 md:p-10 space-y-6">
        
        {/* Conditional tabs views mapping */}
        {activeTab === 'dashboard' && (
          <Dashboard 
            building={building}
            coOwners={coOwners}
            expenses={expenses}
            incidents={incidents}
            assemblies={assemblies}
            onNavigate={(tab) => setActiveTab(tab)}
            onOpenReportIncident={() => { setActiveTab('incidents'); setShowDirectIncidentModal(true); }}
            onOpenAddExpense={() => { setActiveTab('budgets'); setShowDirectExpenseModal(true); }}
          />
        )}

        {activeTab === 'residents' && (
          <CoOwners 
            coOwners={coOwners}
            onAddCoOwner={handleAddCoOwner}
            onRecordPayment={handleRecordPayment}
          />
        )}

        {activeTab === 'budgets' && (
          <Budgets 
            expenses={expenses}
            budget={budget}
            onAddExpense={handleAddExpense}
            showAddModalDirect={showDirectExpenseModal}
            onCloseAddModalDirect={() => setShowDirectExpenseModal(false)}
          />
        )}

        {activeTab === 'incidents' && (
          <Incidents 
            incidents={incidents}
            onAddIncident={handleAddIncident}
            onAddComment={handleAddComment}
            onUpdateStatus={handleUpdateIncidentStatus}
            showAddModalDirect={showDirectIncidentModal}
            onCloseAddModalDirect={() => setShowDirectIncidentModal(false)}
          />
        )}

        {activeTab === 'resolutions' && (
          <GeneralAssembly 
            assemblies={assemblies}
            coOwners={coOwners}
            onCastVote={handleCastVote}
            onAddResolution={handleAddResolution}
          />
        )}

        {activeTab === 'documents' && (
          <Documents 
            documents={documents}
            onUploadDocument={handleUploadDocument}
            onDeleteDocument={handleDeleteDocument}
          />
        )}

        {activeTab === 'copilot' && (
          <AICopilot 
            coOwners={coOwners}
          />
        )}

      </main>

    </div>
  );
}
