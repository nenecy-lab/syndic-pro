import React, { useState } from 'react';
import { CoOwner, Lot } from '../types';
import { 
  Users, 
  UserPlus, 
  Coins, 
  Search, 
  Phone, 
  Mail, 
  FileText, 
  ChevronRight, 
  CheckCircle, 
  AlertCircle, 
  Maximize2, 
  Plus, 
  Trash2, 
  Building2 
} from 'lucide-react';

interface CoOwnersProps {
  coOwners: CoOwner[];
  onAddCoOwner: (coOwner: Omit<CoOwner, 'id'>) => void;
  onRecordPayment: (coOwnerId: string, amount: number) => void;
}

export default function CoOwners({ coOwners, onAddCoOwner, onRecordPayment }: CoOwnersProps) {
  const [search, setSearch] = useState('');
  const [selectedOwner, setSelectedOwner] = useState<CoOwner | null>(coOwners[0] || null);
  
  // Modals / Form toggles
  const [showAddModal, setShowAddModal] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  
  // "Record Payment" form states
  const [paymentAmount, setPaymentAmount] = useState('');
  const [paymentType, setPaymentType] = useState<'virement' | 'cheque' | 'prelevement'>('virement');
  
  // "Add CoOwner" form states
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [lots, setLots] = useState<Omit<Lot, 'id'>[]>([
    { type: 'apartment', number: 'Lot 11 (Apt 3B)', floor: 3, tantiemes: 90 }
  ]);

  const [currentLotType, setCurrentLotType] = useState<'apartment' | 'parking' | 'cellar'>('apartment');
  const [currentLotNumber, setCurrentLotNumber] = useState('');
  const [currentLotFloor, setCurrentLotFloor] = useState('0');
  const [currentLotTantiemes, setCurrentLotTantiemes] = useState('10');

  const filteredCoOwners = coOwners.filter(c => 
    `${c.firstName} ${c.lastName}`.toLowerCase().includes(search.toLowerCase()) || 
    c.email.toLowerCase().includes(search.toLowerCase())
  );

  const totalTantiemesAll = coOwners.reduce((acc, c) => acc + c.totalTantiemes, 0);
  const totalBalanceAll = coOwners.reduce((acc, c) => acc + c.balance, 0);

  // Form handlers
  const handleAddLot = () => {
    if (!currentLotNumber) return;
    setLots([...lots, {
      type: currentLotType,
      number: currentLotNumber,
      floor: parseInt(currentLotFloor) || 0,
      tantiemes: parseInt(currentLotTantiemes) || 10
    }]);
    setCurrentLotNumber('');
    setCurrentLotTantiemes('10');
  };

  const handleRemoveLot = (index: number) => {
    setLots(lots.filter((_, i) => i !== index));
  };

  const handleSubmitAddOwner = (e: React.FormEvent) => {
    e.preventDefault();
    if (!firstName || !lastName || !email) return;

    const totalTantiemes = lots.reduce((acc, l) => acc + l.tantiemes, 0);
    
    onAddCoOwner({
      firstName,
      lastName,
      email,
      phone,
      totalTantiemes,
      balance: 0,
      lots: lots.map((l, index) => ({
        ...l,
        id: `lot-generated-${Date.now()}-${index}`
      }))
    });

    // Reset Form
    setFirstName('');
    setLastName('');
    setEmail('');
    setPhone('');
    setLots([{ type: 'apartment', number: 'Lot 11', floor: 1, tantiemes: 90 }]);
    setShowAddModal(false);
  };

  const handleRecordPaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedOwner || !paymentAmount) return;
    
    const amountVal = parseFloat(paymentAmount);
    if (isNaN(amountVal) || amountVal <= 0) return;

    onRecordPayment(selectedOwner.id, amountVal);
    setPaymentAmount('');
    setShowPaymentModal(false);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-fade-in" id="coowners-section">
      
      {/* Column 1 & 2: Lists of Co-owners & Actions */}
      <div className="lg:col-span-2 space-y-6">
        
        {/* Metric banner */}
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-xs flex flex-wrap gap-6 items-center justify-between">
          <div className="flex items-center gap-4">
            <span className="p-3 bg-brand-50 text-brand-600 rounded-xl">
              <Users className="w-6 h-6" />
            </span>
            <div>
              <h2 className="text-xl font-bold text-slate-950 font-display">Annuaire des copropriétaires</h2>
              <p className="text-xs text-slate-400">Total: {coOwners.length} copropriétaires enregistrés</p>
            </div>
          </div>
          
          <div className="flex gap-6 items-center">
            <div className="text-right">
              <span className="text-[10px] uppercase font-bold text-slate-405 text-slate-400 tracking-wider">Tantièmes occupés</span>
              <p className="text-lg font-bold font-mono text-slate-900">{totalTantiemesAll} / 1000</p>
            </div>
            <div className="h-8 w-[1px] bg-slate-200" />
            <div className="text-right">
              <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Balance Globale</span>
              <p className={`text-lg font-bold font-mono ${totalBalanceAll >= 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
                {totalBalanceAll.toLocaleString('fr-FR')} €
              </p>
            </div>
          </div>
        </div>

        {/* Directory Card with search and table */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-xs overflow-hidden">
          
          <div className="p-5 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            
            {/* Search Input */}
            <div className="relative w-full sm:max-w-xs">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
              <input 
                id="coowner-search"
                type="text" 
                placeholder="Rechercher par nom..." 
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 pl-10 pr-4 text-xs font-semibold focus:outline-none focus:border-brand-400 focus:bg-white transition-all"
              />
            </div>

            {/* Add CoOwner Trigger Button */}
            <button
              id="btn-add-coowner"
              onClick={() => setShowAddModal(true)}
              className="flex items-center justify-center gap-2 bg-brand-600 hover:bg-brand-700 text-white font-semibold text-xs px-4 py-2.5 rounded-xl transition-all hover:scale-[1.02] cursor-pointer"
            >
              <UserPlus className="w-4 h-4" />
              Ajouter Copropriétaire
            </button>

          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 text-slate-400 text-[10px] uppercase font-bold border-b border-slate-100">
                  <th className="py-4 px-6">Nom</th>
                  <th className="py-4 px-6 text-center">Tantièmes</th>
                  <th className="py-4 px-6">Lots rattachés</th>
                  <th className="py-4 px-6 text-right">Solde Compte</th>
                  <th className="py-4 px-6"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredCoOwners.map((owner) => (
                  <tr 
                    key={owner.id}
                    onClick={() => setSelectedOwner(owner)}
                    className={`hover:bg-slate-50/70 transition-colors cursor-pointer group ${selectedOwner?.id === owner.id ? 'bg-brand-50/40 border-l-4 border-l-brand-500' : ''}`}
                  >
                    <td className="py-4 px-6">
                      <div>
                        <p className="text-sm font-bold text-slate-900 group-hover:text-brand-700 transition-colors">
                          {owner.lastName} {owner.firstName}
                        </p>
                        <p className="text-[11px] text-slate-400 font-medium">{owner.email}</p>
                      </div>
                    </td>
                    <td className="py-4 px-6 text-center font-mono text-sm font-bold text-slate-800">
                      {owner.totalTantiemes} ‰
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex flex-wrap gap-1">
                        {owner.lots.map((lot) => (
                          <span 
                            key={lot.id} 
                            className={`text-[9px] font-bold px-2 py-0.5 rounded-md ${
                              lot.type === 'apartment' ? 'bg-blue-50 text-blue-600 border border-blue-100' :
                              lot.type === 'parking' ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' :
                              'bg-amber-50 text-amber-600 border border-amber-100'
                            }`}
                          >
                            {lot.number}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="py-4 px-6 text-right font-mono text-sm font-semibold">
                      <span className={`px-2.5 py-1 rounded-lg ${
                        owner.balance > 0 ? 'bg-emerald-50 text-emerald-700' :
                        owner.balance < 0 ? 'bg-rose-50 text-rose-705 text-rose-700 font-bold' :
                        'bg-slate-50 text-slate-500'
                      }`}>
                        {owner.balance > 0 ? '+' : ''}{owner.balance.toLocaleString('fr-FR')} €
                      </span>
                    </td>
                    <td className="py-4 px-6 text-right">
                      <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-slate-400 transition-colors inline-block" />
                    </td>
                  </tr>
                ))}
                {filteredCoOwners.length === 0 && (
                  <tr>
                    <td colSpan={5} className="py-8 text-center text-slate-400 font-semibold text-xs">
                      Aucun copropriétaire trouvé pour "{search}"
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

        </div>

      </div>

      {/* Column 3: Detail Panel */}
      <div className="space-y-6">
        
        {selectedOwner ? (
          <div id="coowner-detail-panel" className="bg-white p-6 rounded-2xl border border-slate-100 shadow-xs space-y-6">
            
            <div className="flex justify-between items-start border-b border-slate-100 pb-4">
              <div>
                <span className="text-[10px] py-0.5 px-2 bg-slate-100 text-slate-700 font-bold rounded-md uppercase font-mono">
                  Copropriétaire
                </span>
                <h3 className="text-xl font-bold text-slate-905 text-slate-900 mt-2 font-display">
                  {selectedOwner.firstName} {selectedOwner.lastName}
                </h3>
                <p className="text-xs text-indigo-650 text-indigo-650 font-medium">Répartition générale: {selectedOwner.totalTantiemes}/1000 tantièmes</p>
              </div>
            </div>

            {/* Balances card */}
            <div className={`p-4 rounded-xl flex items-center justify-between border ${
              selectedOwner.balance < 0 ? 'bg-rose-50/70 border-rose-100' : 
              selectedOwner.balance > 0 ? 'bg-emerald-50/70 border-emerald-100' : 
              'bg-slate-50 border-slate-100'
            }`}>
              <div>
                <span className="text-[10px] uppercase font-bold text-slate-400 block tracking-wide">État Solde Syndic</span>
                <span className={`text-xl font-bold font-mono block mt-1 ${
                  selectedOwner.balance < 0 ? 'text-rose-600' : 
                  selectedOwner.balance > 0 ? 'text-emerald-700' : 
                  'text-slate-600'
                }`}>
                  {selectedOwner.balance.toLocaleString('fr-FR')} €
                </span>
              </div>
              
              {selectedOwner.balance < 0 ? (
                <div className="flex flex-col gap-1.5 items-end">
                  <span className="flex items-center gap-1 text-[11px] font-semibold text-rose-700 bg-rose-100/60 px-2 py-0.5 rounded-md">
                    <AlertCircle className="w-3.5 h-3.5" />
                    En Retard
                  </span>
                  <button 
                    id="btn-pay-coowner"
                    onClick={() => setShowPaymentModal(true)}
                    className="text-xs bg-slate-900 hover:bg-slate-800 text-white font-bold py-1 px-3 rounded-lg flex items-center gap-1 shrink-0 cursor-pointer shadow-xs"
                  >
                    <Coins className="w-3.5 h-3.5" />
                    Enregistrer Paiement
                  </button>
                </div>
              ) : (
                <div className="flex flex-col gap-1.5 items-end">
                  <span className="flex items-center gap-1 text-[11px] font-semibold text-emerald-700 bg-emerald-100/60 px-2 py-0.5 rounded-md">
                    <CheckCircle className="w-3.5 h-3.5" />
                    À Jour
                  </span>
                  <button 
                    onClick={() => setShowPaymentModal(true)}
                    className="text-xs bg-brand-55 text-brand-600 hover:bg-brand-100 font-bold py-1 px-3 rounded-lg flex items-center gap-1 cursor-pointer transition-all border border-brand-200"
                  >
                    <Coins className="w-3.5 h-3.5" />
                    Encaisser appel
                  </button>
                </div>
              )}
            </div>

            {/* Direct Contacts */}
            <div className="space-y-3.5 text-xs">
              <h4 className="font-bold text-slate-405 text-slate-400 uppercase tracking-wider text-[10px]">Coordonnées</h4>
              <div className="flex items-center gap-3 text-slate-705 text-slate-750">
                <Mail className="w-4 h-4 text-slate-400 shrink-0" />
                <span className="font-medium select-all">{selectedOwner.email}</span>
              </div>
              <div className="flex items-center gap-3 text-slate-750">
                <Phone className="w-4 h-4 text-slate-400 shrink-0" />
                <span className="font-medium">{selectedOwner.phone || 'Non renseigné'}</span>
              </div>
            </div>

            {/* Lots Breakdown */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="font-bold text-slate-400 uppercase tracking-wider text-[10px]">Lots Cadastraux ({selectedOwner.lots.length})</h4>
                <Building2 className="w-4 h-4 text-slate-300" />
              </div>
              
              <div className="space-y-2">
                {selectedOwner.lots.map((lot) => (
                  <div key={lot.id} className="p-3 bg-slate-50 border border-slate-100 rounded-xl flex items-center justify-between text-xs">
                    <div>
                      <p className="font-bold text-slate-900">{lot.number}</p>
                      <p className="text-[10px] text-slate-400 font-medium">Type: {lot.type === 'apartment' ? 'Appartement' : lot.type === 'parking' ? 'Parking' : 'Cave'} • Étage {lot.floor}</p>
                    </div>
                    <span className="font-mono font-bold text-slate-700 bg-white px-2.5 py-1 rounded-md border border-slate-100">
                      {lot.tantiemes} ‰
                    </span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        ) : (
          <div className="bg-slate-50 rounded-2xl border border-slate-200 border-dashed p-8 text-center text-slate-400">
            <Users className="w-8 h-8 text-slate-300 mx-auto mb-2" />
            <p className="text-xs font-semibold">Sélectionnez un copropriétaire pour observer le détail de ses lots rattachés, comptes syndic et options de télé-paiement.</p>
          </div>
        )}

      </div>

      {/* MODAL 1: ADD CO-OWNER */}
      {showAddModal && (
        <div id="add-coowner-modal" className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 backdrop-blur-xs">
          <div className="bg-white rounded-2xl border border-slate-150 p-6 md:p-8 max-w-lg w-full shadow-xl space-y-6">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-lg font-bold text-slate-900 font-display">Ajouter un nouveau copropriétaire</h3>
              <button 
                onClick={() => setShowAddModal(false)}
                className="text-slate-400 hover:text-slate-600 text-lg font-semibold h-8 w-8 hover:bg-slate-100 rounded-full flex items-center justify-center cursor-pointer"
              >
                ×
              </button>
            </div>

            <form onSubmit={handleSubmitAddOwner} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5Col">
                  <label className="text-[11px] font-bold text-slate-500 uppercase block">Prénom</label>
                  <input 
                    type="text" 
                    value={firstName} 
                    onChange={(e) => setFirstName(e.target.value)} 
                    placeholder="Jean"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-xs focus:outline-none focus:border-brand-500 focus:bg-white"
                    required
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold text-slate-500 uppercase block">Nom</label>
                  <input 
                    type="text" 
                    value={lastName} 
                    onChange={(e) => setLastName(e.target.value)} 
                    placeholder="Martin"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-xs focus:outline-none focus:border-brand-500 focus:bg-white"
                    required
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-slate-500 uppercase block">Adresse Email</label>
                <input 
                  type="email" 
                  value={email} 
                  onChange={(e) => setEmail(e.target.value)} 
                  placeholder="jean.martin@email.fr"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-xs focus:outline-none focus:border-brand-500 focus:bg-white"
                  required
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-slate-500 uppercase block">Téléphone portable</label>
                <input 
                  type="text" 
                  value={phone} 
                  onChange={(e) => setPhone(e.target.value)} 
                  placeholder="06 00 00 00 00"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-xs focus:outline-none focus:border-brand-500 focus:bg-white"
                />
              </div>

              {/* Lot adding segment */}
              <div className="border border-slate-200 bg-slate-50/50 rounded-xl p-4 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold text-slate-650 uppercase">Lots & Tantièmes rattachés ({lots.length})</span>
                  <span className="text-[11px] font-bold text-indigo-650 font-mono">Sous-total : {lots.reduce((acc,l)=>acc+l.tantiemes, 0)} ‰</span>
                </div>

                <div className="grid grid-cols-4 gap-2 items-end">
                  <div className="space-y-1.5 col-span-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase block">Type</label>
                    <select 
                      value={currentLotType} 
                      onChange={(e) => setCurrentLotType(e.target.value as any)}
                      className="w-full bg-white border border-slate-200 rounded-md py-1.5 px-2 text-[11px] focus:outline-none"
                    >
                      <option value="apartment">Apt</option>
                      <option value="parking">Parking</option>
                      <option value="cellar">Cave</option>
                    </select>
                  </div>
                  <div className="space-y-1.5 col-span-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase block">Numéro</label>
                    <input 
                      type="text" 
                      placeholder="Lot 15" 
                      value={currentLotNumber} 
                      onChange={(e) => setCurrentLotNumber(e.target.value)}
                      className="w-full bg-white border border-slate-200 rounded-md py-1 px-1.5 text-[11px] focus:outline-none"
                    />
                  </div>
                  <div className="space-y-1.5 col-span-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase block">Étage</label>
                    <input 
                      type="number" 
                      value={currentLotFloor} 
                      onChange={(e) => setCurrentLotFloor(e.target.value)}
                      className="w-full bg-white border border-slate-200 rounded-md py-1 px-1.5 text-[11px] focus:outline-none"
                    />
                  </div>
                  <div className="space-y-1.5 col-span-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase block">Tantièmes</label>
                    <input 
                      type="number" 
                      value={currentLotTantiemes} 
                      onChange={(e) => setCurrentLotTantiemes(e.target.value)}
                      className="w-full bg-white border border-slate-200 rounded-md py-1 px-1.5 text-[11px] focus:outline-none"
                    />
                  </div>
                </div>

                <button 
                  type="button" 
                  onClick={handleAddLot}
                  className="w-full flex items-center justify-center gap-1.5 bg-slate-200 hover:bg-slate-300 transition-colors text-slate-700 py-1.5 rounded-lg text-xs font-semibold cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Valider et Ajouter ce Lot à la liste
                </button>

                {lots.length > 0 && (
                  <div className="space-y-1 mt-2 max-h-32 overflow-y-auto pt-2 border-t border-slate-200/60">
                    {lots.map((l, idx) => (
                      <div key={idx} className="flex justify-between items-center text-xs bg-white px-2.5 py-1.5 rounded-md border border-slate-100">
                        <span className="font-semibold text-slate-800 uppercase">{l.number} ({l.type === 'apartment' ? 'Apt' : l.type})</span>
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-slate-500 text-[11px]">{l.tantiemes} ‰</span>
                          <button 
                            type="button" 
                            onClick={() => handleRemoveLot(idx)}
                            className="text-rose-500 hover:text-rose-700 hover:bg-rose-50 p-1 rounded cursor-pointer"
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="flex gap-3 justify-end pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs py-2 px-4 rounded-xl cursor-pointer"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="bg-brand-600 hover:bg-brand-700 text-white font-semibold text-xs py-2 px-5 rounded-xl cursor-pointer"
                >
                  Enregistrer Copropriétaire
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 2: RECORD PAYMENT */}
      {showPaymentModal && selectedOwner && (
        <div id="payment-modal" className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 backdrop-blur-xs">
          <div className="bg-white rounded-2xl border border-slate-150 p-6 max-w-sm w-full shadow-xl space-y-6">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-lg font-bold text-slate-900 font-display">Saisir un Paiement</h3>
              <button 
                onClick={() => setShowPaymentModal(false)}
                className="text-slate-400 hover:text-slate-600 font-semibold h-8 w-8 hover:bg-slate-100 rounded-full flex items-center justify-center cursor-pointer"
              >
                ×
              </button>
            </div>

            <form onSubmit={handleRecordPaymentSubmit} className="space-y-4">
              <div>
                <p className="text-xs text-slate-550 text-slate-500">
                  Enregistrer un règlement reçu de <strong className="text-slate-900">{selectedOwner.firstName} {selectedOwner.lastName}</strong>.
                  Dette actuelle : <strong className="text-rose-600 font-mono">{selectedOwner.balance} €</strong>
                </p>
              </div>

              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-slate-500 uppercase block">Montant (€)</label>
                <input 
                  type="number" 
                  value={paymentAmount} 
                  onChange={(e) => setPaymentAmount(e.target.value)} 
                  placeholder="Ex : 420"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-xs focus:outline-none focus:border-brand-500 focus:bg-white font-mono text-sm"
                  required
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-slate-500 uppercase block">Mode de paiement / canal</label>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => setPaymentType('virement')}
                    className={`text-[10px] py-2 px-1 rounded-xl border font-bold text-center cursor-pointer transition-all ${
                      paymentType === 'virement' ? 'bg-brand-50 border-brand-300 text-brand-700' : 'bg-slate-50 border-slate-200 text-slate-550'
                    }`}
                  >
                    Virement Bancaire
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentType('cheque')}
                    className={`text-[10px] py-2 px-1 rounded-xl border font-bold text-center cursor-pointer transition-all ${
                      paymentType === 'cheque' ? 'bg-brand-50 border-brand-300 text-brand-700' : 'bg-slate-50 border-slate-200 text-slate-550'
                    }`}
                  >
                    Chèque
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentType('prelevement')}
                    className={`text-[10px] py-2 px-1 rounded-xl border font-bold text-center cursor-pointer transition-all ${
                      paymentType === 'prelevement' ? 'bg-brand-50 border-brand-300 text-brand-700' : 'bg-slate-50 border-slate-200 text-slate-550'
                    }`}
                  >
                    Prélèvement
                  </button>
                </div>
              </div>

              <div className="flex gap-3 justify-end pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowPaymentModal(false)}
                  className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs py-2 px-4 rounded-xl cursor-pointer"
                >
                  Fermer
                </button>
                <button
                  type="submit"
                  className="bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs py-2 px-5 rounded-xl cursor-pointer"
                >
                  Valider l'encaissement
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
