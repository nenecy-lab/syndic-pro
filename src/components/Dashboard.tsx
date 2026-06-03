import React from 'react';
import { Building, CoOwner, Expense, Incident, Assembly } from '../types';
import { 
  Building2, 
  Users, 
  TrendingUp, 
  AlertTriangle, 
  Clock, 
  ArrowUpRight, 
  ArrowDownRight, 
  FileText, 
  CalendarCheck, 
  CheckCircle2, 
  PlusCircle, 
  Wrench 
} from 'lucide-react';

interface DashboardProps {
  building: Building;
  coOwners: CoOwner[];
  expenses: Expense[];
  incidents: Incident[];
  assemblies: Assembly[];
  onNavigate: (tab: string) => void;
  onOpenReportIncident: () => void;
  onOpenAddExpense: () => void;
}

export default function Dashboard({
  building,
  coOwners,
  expenses,
  incidents,
  assemblies,
  onNavigate,
  onOpenReportIncident,
  onOpenAddExpense
}: DashboardProps) {
  
  // Calculations
  const debts = coOwners.filter(c => c.balance < 0).reduce((acc, c) => acc + c.balance, 0);
  const totalDebts = Math.abs(debts);
  
  const paidExpensesTotal = expenses
    .filter(e => e.status === 'paid')
    .reduce((acc, e) => acc + e.amount, 0);

  const pendingExpensesTotal = expenses
    .filter(e => e.status === 'pending')
    .reduce((acc, e) => acc + e.amount, 0);

  const activeIncidents = incidents.filter(i => i.status !== 'solved');
  const urgentIncidents = activeIncidents.filter(i => i.priority === 'high' || i.priority === 'critical');

  const budgetAnnuelTotal = 25950; // Precalculated based on initialData 
  const validationRatePercent = Math.round(( (budgetAnnuelTotal - totalDebts) / budgetAnnuelTotal) * 100);

  // Find next upcoming AG
  const upcomingAG = assemblies.find(a => a.status === 'scheduled');
  const daysUntilAG = upcomingAG ? Math.ceil((new Date(upcomingAG.date).getTime() - new Date().getTime()) / (1000 * 3600 * 24)) : null;

  // Categories for chart representation
  const categoriesList = [
    { label: 'Entretien & Travaux', amount: 15000 + 4000, color: 'bg-amber-500', pct: 73 },
    { label: 'Énergie / Fluides', amount: 2500, color: 'bg-emerald-500', pct: 10 },
    { label: 'Assurances', amount: 2450, color: 'bg-sky-500', pct: 9 },
    { label: 'Administration / Honoraires', amount: 1200, color: 'bg-purple-500', pct: 5 },
    { label: 'Autres', amount: 800, color: 'bg-slate-400', pct: 3 },
  ];

  return (
    <div className="space-y-8 animate-fade-in" id="dashboard-view">
      
      {/* Title & Slogan section */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <span className="text-xs uppercase bg-brand-100 text-brand-700 px-2.5 py-1 rounded-full font-semibold tracking-wider font-mono">
            COPROPRIÉTÉ CONNECTÉE
          </span>
          <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 mt-2 font-display">
            {building.name}
          </h1>
          <p className="text-slate-500 flex items-center gap-1.5 mt-1 text-sm md:text-base">
            <Building2 className="w-4 h-4 text-slate-400" />
            {building.address} • {building.totalLots} Lots • {building.constructionYear} (Haussmannien)
          </p>
        </div>

        {/* Quick Action Buttons */}
        <div className="flex items-center gap-3">
          <button 
            id="btn-report-incident-dash"
            onClick={onOpenReportIncident}
            className="flex items-center gap-2 bg-rose-600 hover:bg-rose-700 text-white px-4 py-2.5 rounded-xl font-medium shadow-sm transition-all hover:scale-[1.02] cursor-pointer text-sm"
          >
            <AlertTriangle className="w-4 h-4" />
            Signaler un Incident
          </button>
          <button 
            id="btn-add-expense-dash"
            onClick={onOpenAddExpense}
            className="flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white px-4 py-2.5 rounded-xl font-medium shadow-sm transition-all hover:scale-[1.02] cursor-pointer text-sm"
          >
            <PlusCircle className="w-4 h-4 text-emerald-400" />
            Enregistrer Facture
          </button>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        
        {/* Card 1: Account / Treasury */}
        <div id="kpi-treasury" className="bg-white p-6 rounded-2xl border border-slate-100 shadow-xs hover:border-brand-200 transition-all flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold text-slate-500">Charges Payées</span>
            <span className="p-2.5 bg-emerald-50 rounded-xl text-emerald-600">
              <TrendingUp className="w-5 h-5" />
            </span>
          </div>
          <div className="mt-4">
            <p className="text-3xl font-bold font-mono tracking-tight text-slate-900">
              {(budgetAnnuelTotal - totalDebts).toLocaleString('fr-FR')} €
            </p>
            <div className="flex items-center gap-1 mt-1">
              <span className="text-xs text-slate-400 font-medium">Prévisionnel global :</span>
              <span className="text-xs font-semibold text-slate-600">{budgetAnnuelTotal.toLocaleString('fr-FR')} €</span>
            </div>
          </div>
          {/* Progress bar */}
          <div className="mt-4 w-full bg-slate-100 h-2 rounded-full overflow-hidden">
            <div 
              className="bg-emerald-500 h-2 rounded-full" 
              style={{ width: `${validationRatePercent}%` }}
            />
          </div>
          <div className="mt-1 flex justify-between text-[11px] font-medium text-slate-405 text-slate-500">
            <span>Recouvrement</span>
            <span className="text-emerald-600 font-bold">{validationRatePercent}%</span>
          </div>
        </div>

        {/* Card 2: Total Debts */}
        <div id="kpi-debts" className="bg-white p-6 rounded-2xl border border-slate-100 shadow-xs hover:border-rose-200 transition-all flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold text-slate-500">Impayés Restants</span>
            <span className={`p-2.5 rounded-xl ${totalDebts > 0 ? 'bg-rose-50 text-rose-600' : 'bg-slate-50 text-slate-400'}`}>
              <ArrowDownRight className="w-5 h-5" />
            </span>
          </div>
          <div className="mt-4">
            <p className={`text-3xl font-bold font-mono tracking-tight ${totalDebts > 0 ? 'text-rose-600' : 'text-slate-900'}`}>
              {totalDebts.toLocaleString('fr-FR')} €
            </p>
            <div className="flex items-center gap-1.5 mt-1 text-xs text-slate-500">
              <Clock className="w-3.5 h-3.5 text-rose-400" />
              <span>{coOwners.filter(c => c.balance < 0).length} copropriétaires en retard</span>
            </div>
          </div>
          <div className="mt-4 flex gap-1 items-center">
            <button 
              onClick={() => onNavigate('residents')}
              className="text-xs text-brand-600 hover:text-brand-800 hover:underline font-semibold flex items-center gap-1 cursor-pointer mt-2"
            >
              Relancer les impayés →
            </button>
          </div>
        </div>

        {/* Card 3: Active Incidents */}
        <div id="kpi-incidents" className="bg-white p-6 rounded-2xl border border-slate-100 shadow-xs hover:border-amber-200 transition-all flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold text-slate-500">Signalaments Actifs</span>
            <span className={`p-2.5 rounded-xl ${activeIncidents.length > 0 ? 'bg-amber-50 text-amber-600' : 'bg-emerald-50 text-emerald-600'}`}>
              <Wrench className="w-5 h-5" />
            </span>
          </div>
          <div className="mt-4">
            <p className="text-3xl font-bold font-mono tracking-tight text-slate-900">
              {activeIncidents.length}
            </p>
            <div className="flex items-center gap-1.5 mt-1 text-xs text-slate-500">
              <span className={`w-2 h-2 rounded-full ${urgentIncidents.length > 0 ? 'bg-rose-500 animate-pulse' : 'bg-slate-300'}`} />
              <span>{urgentIncidents.length} urgent{urgentIncidents.length > 1 ? 's' : ''} en cours</span>
            </div>
          </div>
          <div className="mt-4 flex gap-1 items-center">
            <button 
              onClick={() => onNavigate('incidents')}
              className="text-xs text-brand-600 hover:text-brand-800 hover:underline font-semibold flex items-center gap-1 cursor-pointer mt-2"
            >
              Suivre les interventions →
            </button>
          </div>
        </div>

        {/* Card 4: Upcoming Assemblies */}
        <div id="kpi-assembly" className="bg-white p-6 rounded-2xl border border-slate-100 shadow-xs hover:border-indigo-200 transition-all flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold text-slate-500">Prochaine Réunion (AG)</span>
            <span className="p-2.5 bg-indigo-50 rounded-xl text-indigo-600">
              <CalendarCheck className="w-5 h-5" />
            </span>
          </div>
          <div className="mt-4">
            {upcomingAG ? (
              <>
                <p className="text-xl font-bold text-indigo-950 truncate max-w-full font-display">
                  Le {new Date(upcomingAG.date).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' })}
                </p>
                <div className="flex items-center gap-1 mt-1 text-xs text-indigo-600 font-semibold bg-indigo-50/70 px-2 py-0.5 rounded-md w-max">
                  <span>J - {daysUntilAG} jours</span>
                </div>
              </>
            ) : (
              <>
                <p className="text-base font-semibold text-slate-400">Aucune AG programmée</p>
                <span className="text-xs text-slate-400">Toutes les réunions validées</span>
              </>
            )}
          </div>
          <div className="mt-4 flex gap-1 items-center">
            <button 
              onClick={() => onNavigate('resolutions')}
              className="text-xs text-indigo-600 hover:text-indigo-800 hover:underline font-semibold flex items-center gap-1 cursor-pointer mt-1"
            >
              Consulter l'ordre du jour →
            </button>
          </div>
        </div>

      </div>

      {/* Deep Analytical Section: Chart & Incidents Ledger */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left 2 Cols: Expense breakdown & Budget tracker */}
        <div className="lg:col-span-2 bg-white p-6 md:p-8 rounded-2xl border border-slate-100 shadow-xs space-y-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <div>
              <h3 className="text-lg font-bold text-slate-900 font-display">Répartition des Dépenses de l'Exercice</h3>
              <p className="text-xs text-slate-400">Analyse budgétaire annuelle estimée par poste clé</p>
            </div>
            <button 
              onClick={() => onNavigate('budgets')}
              className="text-xs font-semibold text-brand-600 hover:text-brand-800 hover:underline flex items-center gap-1 cursor-pointer"
            >
              Détails budget →
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center pt-2">
            
            {/* Visual Custom SVG Circular Breakdown Representation */}
            <div className="flex flex-col items-center justify-center p-4 bg-slate-50 rounded-xl relative">
              <svg className="w-40 h-40 transform -rotate-90" viewBox="0 0 36 36">
                {/* Gray background ring */}
                <circle cx="18" cy="18" r="15.915" fill="none" stroke="#2a2a2d" strokeWidth="2.5" />
                
                {/* Travaux (73%) */}
                <circle cx="18" cy="18" r="15.915" fill="none" stroke="#f59e0b" strokeWidth="3" strokeDasharray="73 27" strokeDashoffset="100" />
                
                {/* Énergie (10%) */}
                <circle cx="18" cy="18" r="15.915" fill="none" stroke="#10b981" strokeWidth="3" strokeDasharray="10 90" strokeDashoffset="27" />
                
                {/* Assurance (9%) */}
                <circle cx="18" cy="18" r="15.915" fill="none" stroke="#0ea5e9" strokeWidth="3" strokeDasharray="9 91" strokeDashoffset="17" />
                 
                {/* Admin (5%) */}
                <circle cx="18" cy="18" r="15.915" fill="none" stroke="#a855f7" strokeWidth="3" strokeDasharray="5 95" strokeDashoffset="8" />
                
                {/* Autres (3%) */}
                <circle cx="18" cy="18" r="15.915" fill="none" stroke="#94a3b8" strokeWidth="3" strokeDasharray="3 97" strokeDashoffset="3" />
              </svg>
              
              <div className="absolute text-center">
                <span className="text-2xl font-extrabold text-slate-900 font-mono">25,9 K€</span>
                <p className="text-[10px] uppercase tracking-wider font-semibold text-slate-400">Budget Voté</p>
              </div>
            </div>

            {/* List with matching metrics */}
            <div className="space-y-4">
              {categoriesList.map((cat, idx) => (
                <div key={idx} className="flex flex-col">
                  <div className="flex justify-between items-center text-xs">
                    <div className="flex items-center gap-2 font-medium text-slate-700">
                      <span className={`w-2.5 h-2.5 rounded-full ${cat.color}`} />
                      {cat.label}
                    </div>
                    <span className="font-semibold text-slate-900 font-mono">{cat.amount.toLocaleString('fr-FR')} € ({cat.pct}%)</span>
                  </div>
                  <div className="w-full bg-slate-50 h-1.5 rounded-full mt-1.5">
                    <div className={`h-1.5 rounded-full ${cat.color}`} style={{ width: `${cat.pct}%` }} />
                  </div>
                </div>
              ))}
            </div>

          </div>

          <div className="bg-brand-50 p-4 rounded-xl border border-brand-100 flex items-start gap-3 mt-4">
            <AlertTriangle className="w-5 h-5 text-brand-600 shrink-0 mt-0.5" />
            <div>
              <p className="text-xs font-bold text-brand-900">Calculateur d'exercice comptable</p>
              <p className="text-xs text-brand-700 leading-relaxed mt-0.5">
                Les tantièmes des charges générales sont configurés sur une base de <strong>1000/1000</strong>. Les charges exceptionnelles (travaux escaliers, cour) de {expenses.filter(e => e.category === 'works').reduce((acc,e)=>acc+e.amount, 0).toLocaleString()} € seront votées pour raccord de tantièmes spécifiques.
              </p>
            </div>
          </div>
        </div>

        {/* Right Col: Active maintenance logs & action items */}
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-4">
              <div>
                <h3 className="text-lg font-bold text-slate-900 font-display">Interventions récentes</h3>
                <p className="text-xs text-slate-400">Derniers travaux et signalements</p>
              </div>
              <button 
                onClick={() => onNavigate('incidents')}
                className="text-xs font-semibold text-brand-600 hover:text-brand-800 hover:underline cursor-pointer"
              >
                Tous →
              </button>
            </div>

            <div className="space-y-4">
              {incidents.slice(0, 3).map((incident) => {
                const getStatusColor = (status: string) => {
                  switch (status) {
                    case 'new': return 'bg-blue-50 text-blue-700 border-blue-100';
                    case 'assigned': return 'bg-amber-50 text-amber-700 border-amber-100';
                    case 'work_in_progress': return 'bg-indigo-50 text-indigo-700 border-indigo-100';
                    case 'solved': return 'bg-emerald-50 text-emerald-700 border-emerald-100';
                    default: return 'bg-slate-50 text-slate-700 border-slate-100';
                  }
                };

                const getStatusLabel = (status: string) => {
                  switch (status) {
                    case 'new': return 'Nouveau';
                    case 'assigned': return 'Assigné';
                    case 'work_in_progress': return 'En Cours';
                    case 'solved': return 'Résolu';
                    default: return status;
                  }
                };

                return (
                  <div key={incident.id} className="p-3.5 bg-slate-50 hover:bg-slate-100/70 border border-slate-100 rounded-xl transition-all space-y-2">
                    <div className="flex justify-between items-start gap-2">
                      <span className={`text-[10px] px-2 py-0.5 rounded-md font-bold border ${getStatusColor(incident.status)}`}>
                        {getStatusLabel(incident.status)}
                      </span>
                      <span className="text-[10px] text-slate-405 font-medium text-slate-400 font-mono">{incident.dateReported}</span>
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-slate-900 truncate">{incident.title}</h4>
                      <p className="text-[11px] text-slate-500 line-clamp-2 mt-0.5">{incident.description}</p>
                    </div>
                    {incident.vendorName && (
                      <div className="flex items-center gap-1.5 text-[10px] text-slate-600 bg-white px-2 py-1 rounded border border-slate-100 w-max">
                        <Wrench className="w-3 h-3 text-slate-400" />
                        <span>Presta: <strong className="font-semibold">{incident.vendorName}</strong></span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="border-t border-slate-150 pt-4 mt-6">
            <div className="bg-amber-50 border border-amber-200 p-3.5 rounded-xl flex gap-2">
              <span className="text-base mt-0.5">💡</span>
              <p className="text-[11px] text-amber-900 leading-relaxed font-medium">
                Vous avez des impayés à récupérer. Utilisez l'<strong>Assistance IA</strong> pour rédiger une mise en demeure professionnelle de premier niveau en 1 clic !
              </p>
            </div>
          </div>
        </div>

      </div>

      {/* Building Summary Banner */}
      <div className="bg-slate-900 rounded-2xl p-6 md:p-8 text-white relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6 shadow-md progress-banner">
        <div className="absolute right-0 bottom-0 opacity-10 pointer-events-none -mr-16 -mb-16">
          <Building2 className="w-80 h-80 text-white" />
        </div>
        
        <div className="space-y-2 relative z-10 text-center md:text-left">
          <span className="bg-amber-400 text-slate-950 font-bold text-[10px] uppercase tracking-wider py-1 px-3 rounded-full font-mono">
            Syndic Professionnel Mandaté
          </span>
          <h3 className="text-2xl font-bold font-display mt-2">Votre copropriété est en parfaite conformité</h3>
          <p className="text-xs text-slate-300 max-w-xl leading-relaxed">
            Comptes approuvés en date de la dernière AG de 2025. Carnet d'entretien et diagnostics techniques immobiliers à jour (DPE collectif, Dossier Technique Amiante).
          </p>
        </div>

        <div className="flex gap-4 relative z-10 flex-wrap justify-center shrink-0">
          <div className="flex flex-col items-center bg-white/10 px-5 py-3 rounded-xl border border-white/10 min-w-[100px]">
            <span className="text-2xl font-extrabold font-mono text-amber-300">100%</span>
            <span className="text-[10px] uppercase tracking-wider font-semibold text-slate-300 mt-1">Quorum AG 25</span>
          </div>
          <div className="flex flex-col items-center bg-white/10 px-5 py-3 rounded-xl border border-white/10 min-w-[100px]">
            <span className="text-2xl font-extrabold font-mono text-emerald-400">0</span>
            <span className="text-[10px] uppercase tracking-wider font-semibold text-slate-300 mt-1">Litiges Judicaires</span>
          </div>
        </div>
      </div>

    </div>
  );
}
