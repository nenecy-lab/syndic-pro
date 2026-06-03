import React, { useState } from 'react';
import { Expense, Budget } from '../types';
import { 
  PiggyBank, 
  Plus, 
  Search, 
  Filter, 
  Coins, 
  Layers, 
  FileCheck, 
  FileX, 
  Info, 
  TrendingUp, 
  Percent, 
  Zap, 
  ShieldAlert, 
  Briefcase 
} from 'lucide-react';

interface BudgetsProps {
  expenses: Expense[];
  budget: Budget;
  onAddExpense: (expense: Omit<Expense, 'id'>) => void;
  showAddModalDirect: boolean;
  onCloseAddModalDirect: () => void;
}

export default function Budgets({ 
  expenses, 
  budget, 
  onAddExpense, 
  showAddModalDirect, 
  onCloseAddModalDirect 
}: BudgetsProps) {
  
  const [search, setSearch] = useState('');
  const [catFilter, setCatFilter] = useState<string>('all');
  const [keyFilter, setKeyFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  
  const [showAddModal, setShowAddModal] = useState(false);

  // Form states
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<Expense['category']>('maintenance');
  const [amount, setAmount] = useState('');
  const [allocationKey, setAllocationKey] = useState<Expense['allocationKey']>('general');
  const [vendor, setVendor] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState<Expense['status']>('pending');

  const filteredExpenses = expenses.filter(e => {
    const textMatch = e.title.toLowerCase().includes(search.toLowerCase()) || e.vendor.toLowerCase().includes(search.toLowerCase());
    const catMatch = catFilter === 'all' || e.category === catFilter;
    const keyMatch = keyFilter === 'all' || e.allocationKey === keyFilter;
    const statMatch = statusFilter === 'all' || e.status === statusFilter;
    return textMatch && catMatch && keyMatch && statMatch;
  });

  const totalActual = expenses.reduce((acc, e) => acc + e.amount, 0);
  const totalPaid = expenses.filter(e => e.status === 'paid').reduce((acc, e) => acc + e.amount, 0);
  const totalPending = expenses.filter(e => e.status === 'pending').reduce((acc, e) => acc + e.amount, 0);

  // Form Submitter
  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !amount || !vendor) return;

    onAddExpense({
      title,
      category,
      amount: parseFloat(amount) || 0,
      date,
      status,
      allocationKey,
      vendor,
      description
    });

    // Reset Form
    setTitle('');
    setAmount('');
    setVendor('');
    setDescription('');
    setStatus('pending');
    setAllocationKey('general');
    
    setShowAddModal(false);
    onCloseAddModalDirect();
  };

  const isModalOpen = showAddModal || showAddModalDirect;

  // Icons helper per category
  const getCategoryTheme = (cat: string) => {
    switch (cat) {
      case 'maintenance': return { icon: <Briefcase className="w-4 h-4" />, bg: 'bg-amber-100 text-amber-700' };
      case 'energy': return { icon: <Zap className="w-4 h-4" />, bg: 'bg-emerald-100 text-emerald-700' };
      case 'insurance': return { icon: <ShieldAlert className="w-4 h-4" />, bg: 'bg-sky-100 text-sky-700' };
      case 'works': return { icon: <TrendingUp className="w-4 h-4" />, bg: 'bg-rose-100 text-rose-700' };
      case 'admin': return { icon: <Layers className="w-4 h-4" />, bg: 'bg-purple-100 text-purple-700' };
      default: return { icon: <Coins className="w-4 h-4" />, bg: 'bg-slate-100 text-slate-700' };
    }
  };

  const getCategoryLabel = (cat: string) => {
    switch (cat) {
      case 'maintenance': return 'Entretien courant';
      case 'energy': return 'Énergie / Électricité';
      case 'insurance': return 'Assurance Immeuble';
      case 'works': return 'Grands travaux';
      case 'admin': return 'Frais de syndic / Admin';
      default: return 'Autres charges';
    }
  };

  return (
    <div className="space-y-8 animate-fade-in" id="budgets-view">
      
      {/* Upper Budget Recap Boxes */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Box 1: Annual precalculated budget overview */}
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-xs">
          <div className="flex justify-between items-center text-slate-500 text-xs font-semibold">
            <span>Budget Prévisionnel Voté ({budget.year})</span>
            <PiggyBank className="w-5 h-5 text-brand-600" />
          </div>
          <p className="text-3xl font-bold font-mono text-slate-900 mt-3">
            {budget.totalBudget.toLocaleString('fr-FR')} €
          </p>
          <div className="mt-4 text-xs font-medium text-slate-400 leading-relaxed flex items-center gap-1">
            <Info className="w-3.5 h-3.5 text-brand-500 shrink-0" />
            <span>Voté d'un commun accord lors de l'AG de 2025.</span>
          </div>
        </div>

        {/* Box 2: Total Realised Expenditures */}
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-xs">
          <div className="flex justify-between items-center text-slate-500 text-xs font-semibold">
            <span>Dépenses Totales Engagées</span>
            <span className="p-1 px-2.5 bg-brand-50 text-brand-700 text-[10px] font-bold rounded-lg">Réel 2026</span>
          </div>
          <p className="text-3xl font-bold font-mono text-slate-900 mt-3">
            {totalActual.toLocaleString('fr-FR')} €
          </p>
          <div className="mt-4 flex items-center gap-3 text-xs">
            <div className="flex items-center gap-1">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
              <span>Payé: <strong className="font-semibold text-slate-800">{totalPaid.toLocaleString()} €</strong></span>
            </div>
            <div className="flex items-center gap-1">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
              <span>En cours: <strong className="font-semibold text-slate-800">{totalPending.toLocaleString()} €</strong></span>
            </div>
          </div>
        </div>

        {/* Box 3: Consumption & Savings Rate */}
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-xs">
          <div className="flex justify-between items-center text-slate-500 text-xs font-semibold">
            <span>Taux de Consommation Prévisionnel</span>
            <Percent className="w-5 h-5 text-slate-400" />
          </div>
          <p className="text-3xl font-bold font-mono text-emerald-600 mt-3">
            {Math.round((totalPaid / budget.totalBudget) * 100)} %
          </p>
          <div className="mt-4 w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
            <div className="bg-emerald-500 h-1.5 rounded-full" style={{ width: `${Math.min(100, Math.round((totalPaid / budget.totalBudget) * 100))}%` }} />
          </div>
          <div className="flex justify-between text-[10px] text-slate-400 mt-1 font-medium">
            <span>Charges réglées vs prévisions</span>
            <span>Reste mobilisable : {(budget.totalBudget - totalPaid).toLocaleString('fr-FR')} €</span>
          </div>
        </div>

      </div>

      {/* Main Expenses Table and Category Progress */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Expense List Card */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-100 shadow-xs overflow-hidden">
          
          <div className="p-5 border-b border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h3 className="text-base font-bold text-slate-900 font-display">Grand livre des dépenses et factures</h3>
              <p className="text-xs text-slate-400 mt-0.5">Listage, clés de répartition et bons à payer émis</p>
            </div>

            <button 
              id="btn-add-expense-direct"
              onClick={() => setShowAddModal(true)}
              className="flex items-center gap-1.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold px-3.5 py-2 rounded-xl transition-all hover:scale-[1.01] cursor-pointer"
            >
              <Plus className="w-4 h-4 text-emerald-400" />
              Saisir Facture
            </button>
          </div>

          {/* Quick Filters line */}
          <div className="p-4 bg-slate-50/50 border-b border-slate-100 flex flex-wrap gap-2 items-center">
            
            {/* Search Input */}
            <div className="relative mr-2 w-full md:w-44 lg:w-48">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400 pointer-events-none" />
              <input 
                type="text" 
                placeholder="Rechercher facture..." 
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full bg-white border border-slate-200 rounded-lg py-1.5 pl-9 pr-3 text-[11px] font-semibold focus:outline-none focus:border-brand-400"
              />
            </div>

            {/* Category Filter */}
            <div className="flex items-center gap-1">
              <span className="text-[10px] uppercase font-bold text-slate-400">Catégorie:</span>
              <select 
                value={catFilter} 
                onChange={(e) => setCatFilter(e.target.value)}
                className="bg-white border border-slate-200 rounded-lg py-1 px-2 text-[11px] text-slate-600 focus:outline-none"
              >
                <option value="all">Toutes</option>
                <option value="maintenance">Entretien</option>
                <option value="energy">Énergie</option>
                <option value="insurance">Assurance</option>
                <option value="works">Travaux</option>
                <option value="admin">Admin</option>
              </select>
            </div>

            {/* Key Filter */}
            <div className="flex items-center gap-1">
              <span className="text-[10px] uppercase font-bold text-slate-400">Clé:</span>
              <select 
                value={keyFilter} 
                onChange={(e) => setKeyFilter(e.target.value)}
                className="bg-white border border-slate-200 rounded-lg py-1 px-2 text-[11px] text-slate-600 focus:outline-none"
              >
                <option value="all">Toutes les clés</option>
                <option value="general">Générale (01)</option>
                <option value="elevator">Ascenseur (02)</option>
                <option value="heating">Chauffage (03)</option>
                <option value="common_ground">Cour / Sols (04)</option>
              </select>
            </div>

            {/* Status Filter */}
            <div className="flex items-center gap-1">
              <span className="text-[10px] uppercase font-bold text-slate-400">État:</span>
              <select 
                value={statusFilter} 
                onChange={(e) => setStatusFilter(e.target.value)}
                className="bg-white border border-slate-200 rounded-lg py-1 px-2 text-[11px] text-slate-600 focus:outline-none"
              >
                <option value="all">Tous</option>
                <option value="paid">Payées</option>
                <option value="pending">En attente</option>
              </select>
            </div>

          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 text-slate-400 text-[10px] uppercase font-bold border-b border-slate-100">
                  <th className="py-4 px-6">Libellé / Fournisseur</th>
                  <th className="py-4 px-6">Détails</th>
                  <th className="py-4 px-6">Clé de répartition</th>
                  <th className="py-4 px-6 text-right">Montant</th>
                  <th className="py-4 px-6 text-center">État</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredExpenses.map((expense) => {
                  const theme = getCategoryTheme(expense.category);
                  
                  return (
                    <tr key={expense.id} className="hover:bg-slate-50/50 transition-colors text-xs">
                      <td className="py-4 px-6">
                        <div className="flex items-center gap-3">
                          <span className={`p-2.5 rounded-lg ${theme.bg}`}>
                            {theme.icon}
                          </span>
                          <div>
                            <p className="font-bold text-slate-900">{expense.title}</p>
                            <p className="text-[10px] text-slate-400 font-medium">Prestataire: {expense.vendor} • {expense.date}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-6">
                        <p className="text-slate-500 max-w-xs truncate font-medium">{expense.description || '—'}</p>
                      </td>
                      <td className="py-4 px-6">
                        <span className={`text-[9px] font-bold px-2 py-0.5 rounded-md ${
                          expense.allocationKey === 'general' ? 'bg-indigo-50 text-indigo-705 text-indigo-700 border border-indigo-100' :
                          expense.allocationKey === 'elevator' ? 'bg-amber-50 text-amber-705 text-amber-750 border border-amber-100' :
                          'bg-slate-100 text-slate-600'
                        }`}>
                          {expense.allocationKey === 'general' ? 'Charges Générales' :
                           expense.allocationKey === 'elevator' ? 'Spéciale Ascenseur' :
                           expense.allocationKey === 'heating' ? 'Chauffage collectif' : 'Travaux extérieurs'}
                        </span>
                      </td>
                      <td className="py-4 px-6 text-right font-mono font-bold text-slate-900 text-sm">
                        {expense.amount.toLocaleString('fr-FR')} €
                      </td>
                      <td className="py-4 px-6 text-center">
                        <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold border ${
                          expense.status === 'paid' ? 'bg-emerald-50 text-emerald-700 border-emerald-100' : 'bg-amber-50 text-amber-750 border-amber-100'
                        }`}>
                          {expense.status === 'paid' ? 'Réglé' : 'À Approcher'}
                        </span>
                      </td>
                    </tr>
                  );
                })}
                {filteredExpenses.length === 0 && (
                  <tr>
                    <td colSpan={5} className="py-12 text-center text-slate-400 font-bold select-none">
                      Aucune dépense enregistrée sur cette sélection.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

        </div>

        {/* Allocation Key details and Budget breakdowns */}
        <div className="space-y-6">
          
          {/* Allocation explanations */}
          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-xs space-y-4">
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider font-display">Clés de Répartition Actives</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Le syndic distribue automatiquement les montants d'appels de charges selon les clés de répartition rédigées dans le règlement :
            </p>

            <div className="space-y-3 pt-2">
              <div className="p-3 bg-slate-50 border border-slate-100 rounded-xl space-y-1">
                <div className="flex justify-between items-center text-xs font-bold text-indigo-850">
                  <span>Clé 01 — Générales</span>
                  <span className="font-mono text-slate-400 text-[10px]">1000 ‰</span>
                </div>
                <p className="text-[10px] text-slate-500">
                  Assurances, électricité communs, entretien, ravalement, frais d'assemblée générale. Distribuable de manière absolue.
                </p>
              </div>

              <div className="p-3 bg-slate-50 border border-slate-100 rounded-xl space-y-1">
                <div className="flex justify-between items-center text-xs font-bold text-amber-850">
                  <span>Clé 02 — Ascenseur</span>
                  <span className="font-mono text-slate-400 text-[10px]">800 ‰</span>
                </div>
                <p className="text-[10px] text-slate-500">
                  Seuls les appartements des étages supérieurs y contribuent. Exclut le RdC et les lots de parking.
                </p>
              </div>
            </div>
          </div>

          {/* Budget vs Actual targets */}
          <div className="bg-slate-900 text-white p-6 rounded-2xl shadow-sm space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300">Alerte Travaux Pluriannuels</h3>
            <div className="space-y-1">
              <span className="text-2xl font-extrabold font-mono text-amber-300">12 500 €</span>
              <p className="text-[11px] text-slate-300">Projet de réfection de la cour intérieure (voté en AG).</p>
            </div>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              Cette charge fait l'objet d'appels de fonds exceptionnels sur 2 échéances trimestrielles distinctes, prévues pour Août et Novembre 2026.
            </p>
            <div className="w-full bg-slate-800 h-1 rounded-full overflow-hidden">
              <div className="bg-amber-400 h-1" style={{ width: '40%' }} />
            </div>
            <div className="flex justify-between text-[9px] text-slate-400 font-semibold uppercase">
              <span>Appelé : 5 000€</span>
              <span>Total : 12 500€</span>
            </div>
          </div>

        </div>

      </div>

      {/* MODAL: REGISTER EXPENSE */}
      {isModalOpen && (
        <div id="add-expense-modal" className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 backdrop-blur-xs">
          <div className="bg-white rounded-2xl border border-slate-150 p-6 md:p-8 max-w-md w-full shadow-xl space-y-6">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-lg font-bold text-slate-905 text-slate-900 font-display">Saisir une nouvelle facture</h3>
              <button 
                onClick={() => { setShowAddModal(false); onCloseAddModalDirect(); }}
                className="text-slate-400 hover:text-slate-600 font-semibold h-8 w-8 hover:bg-slate-100 rounded-full flex items-center justify-center cursor-pointer"
              >
                ×
              </button>
            </div>

            <form onSubmit={handleFormSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-slate-550 uppercase block">Intitulé de la facture</label>
                <input 
                  type="text" 
                  value={title} 
                  onChange={(e) => setTitle(e.target.value)} 
                  placeholder="Ex : Facture eau de Paris trim. 1"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-xs focus:outline-none focus:border-brand-500 focus:bg-white"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold text-slate-550 uppercase block">Catégorie</label>
                  <select 
                    value={category} 
                    onChange={(e) => setCategory(e.target.value as any)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-xs focus:outline-none focus:border-brand-500 focus:bg-white"
                  >
                    <option value="maintenance">Entretien</option>
                    <option value="energy">Énergie</option>
                    <option value="insurance">Assurance</option>
                    <option value="works">Travaux</option>
                    <option value="admin">Administratif</option>
                    <option value="others">Autres</option>
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold text-slate-550 uppercase block">Montant (€ TTC)</label>
                  <input 
                    type="number" 
                    value={amount} 
                    onChange={(e) => setAmount(e.target.value)} 
                    placeholder="Ex: 580"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-xs focus:outline-none focus:border-brand-500 focus:bg-white font-mono text-sm font-semibold"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold text-slate-550 uppercase block">Clé de répartition</label>
                  <select 
                    value={allocationKey} 
                    onChange={(e) => setAllocationKey(e.target.value as any)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-xs focus:outline-none focus:border-brand-500 focus:bg-white"
                  >
                    <option value="general">Générale</option>
                    <option value="elevator">Ascenseur</option>
                    <option value="heating">Chauffage</option>
                    <option value="common_ground">Cour / Sols</option>
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold text-slate-550 uppercase block">État de paiement</label>
                  <select 
                    value={status} 
                    onChange={(e) => setStatus(e.target.value as any)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-xs focus:outline-none focus:border-brand-500 focus:bg-white"
                  >
                    <option value="pending">En attente d'approbation</option>
                    <option value="paid">Payé immédiatement</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-slate-550 uppercase block">Fournisseur / Prestataire</label>
                <input 
                  type="text" 
                  value={vendor} 
                  onChange={(e) => setVendor(e.target.value)} 
                  placeholder="Ex : SUEZ, OTIS, AXA"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-xs focus:outline-none focus:border-brand-500 focus:bg-white"
                  required
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-slate-505 uppercase block">Description / Observations</label>
                <textarea 
                  value={description} 
                  onChange={(e) => setDescription(e.target.value)} 
                  placeholder="Notes optionnelles sur la facture"
                  rows={2}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-xs focus:outline-none focus:border-brand-500 focus:bg-white resize-none"
                />
              </div>

              {/* Justification file mock dropzone */}
              <div className="border border-dashed border-slate-200 rounded-xl p-3 text-center bg-slate-50/50">
                <span className="text-[10px] text-slate-400 block font-bold uppercase">Uploader facture scannée (Mock)</span>
                <span className="text-[9px] text-slate-400 block mt-0.5">Glissez-déposez le PDF ou l'image ici</span>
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
                  className="bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs py-2 px-5 rounded-xl cursor-pointer"
                >
                  Saisir dans le grand livre
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
