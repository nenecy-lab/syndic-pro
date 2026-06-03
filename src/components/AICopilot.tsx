import React, { useState } from 'react';
import { Sparkles, Send, Copy, FileText, HelpCircle, ShieldAlert, FileSignature, AlertCircle, RefreshCw } from 'lucide-react';

interface AICopilotProps {
  coOwners: any[];
}

interface Message {
  sender: 'user' | 'ai';
  content: string;
  template?: boolean;
}

export default function AICopilot({ coOwners }: AICopilotProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: 'ai',
      content: `### Bonjour ! Je suis votre Copilote Syndic Pro ⚡

Je suis un assistant spécialisé en législation de copropriété française (Loi du 10 juillet 1965). Je suis là pour automatiser vos tâches fastidieuses et répondre à vos interrogations juridiques et comptables.

**Que souhaitez-vous faire aujourd'hui ?**
- Générer un document juridique (mise en demeure, convocation d'AG, résolutions...)
- Obtenir un conseil juridique précis (règles de quorum, charges privatives vs communes, sinistre...)
- Rédiger un mémo d'incident pour l'immeuble.

*Sélectionnez un modèle ci-dessous ou posez-moi n'importe quelle question !*`
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const predefinedQuestions = [
    {
      q: 'Différence entre Article 24 et 25 ?',
      a: `### Différence Clé : Majorité Simple (Art. 24) vs Majorité Absolue (Art. 25)

En copropriété, les décisions sont prises à des majorités différentes selon la gravité de l'impact :

1. **L'Article 24 (Majorité Simple) :**
   - **Règle :** Majorité des voix exprimées par les seuls copropriétaires présents ou représentés. Les abstentions ne comptent pas.
   - **Usage :** Gestion courante de l'immeuble. Exemples : travaux d'entretien (peinture, remplacement de vitres), approbation des comptes annuels, menues réparations.

2. **L'Article 25 (Majorité Absolue) :**
   - **Règle :** Majorité des voix de **TOUS** les copropriétaires de l'immeuble (qu'ils soient présents, représentés ou absents). Elle exige **501 millièmes** de votes favorables sur 1000.
   - **Usage :** Décisions d'importance intermédiaire. Exemples : installation de caméras, habilitation du syndic à agir en justice, travaux d'économie d'énergie, travaux modifiant l'aspect extérieur (ravalement de façade standard).

*Note Légale : Si la résolution sous l'Article 25 récolte au moins le tiers (333/1000) des voix de tous les copropriétaires, l'assemblée peut procéder à un second vote immédiat à la majorité simple (Article 24) grâce à la passerelle de l'Article 25-1.*`
    },
    {
      q: 'Qui paie la fuite d\'eau en sous-sol ?',
      a: `### Collationnement de Sinistre : Fuite d'eau en sous-sol

La prise en charge financière d'une fuite d'eau dépend de la localisation de l'origine du sinistre :

1. **Fuite sur canalisation collective (colonne montante, évacuation générale) :**
   - **Responsabilité :** Le Syndic de copropriété prend en charge l'intervention.
   - **Financement :** Intégré dans les charges communes générales (répartition en millièmes généraux de la copropriété). L'assurance de l'immeuble est activée.

2. **Fuite sur canalisation privative (après le compteur individuel, ou dans une cave privée) :**
   - **Responsabilité :** Le copropriétaire du lot concerné.
   - **Financement :** Pris en charge par l'assurance personnelle d'habitation (MRH) du propriétaire occupant ou non-occupant (PNO).

*Action recommandée : Coupez immédiatement la vanne d'arrêt générale si la fuite menace les structures, puis contactez le Syndic pour mandater un diagnostic de recherche de fuite d'urgence.*`
    },
    {
      q: 'Comment réclamer une dette à un copropriétaire ?',
      a: `### Procédure Légale de Recouvrement des Charges Impayées

En cas de retard de paiement de charges, le Syndic doit respecter une procédure stricte ordonnée par le Décret de 1967 :

1. **Relance simple (Amicale) :** Dès le premier mois de retard, envoyer une lettre de relance simple ou un email de courtoisie.
2. **Mise en Demeure par LRAR (Lettre recommandée) :** Si pas de réponse sous 15 jours, adresser une mise en demeure formelle. Elle fait courir les intérêts de retard légal.
3. **Mise en Demeure de l'Article 19-2 :** Si la mise en demeure reste infructueuse pendant 30 jours, le syndic peut saisir le Tribunal pour exiger le paiement immédiat de **l'intégralité des charges prévisionnelles de l'année** (déchéance du terme).

*Astuce : Vous pouvez générer une mise en demeure personnalisée en cliquant sur notre modèle "Relance Copropriétaire" ci-contre.*`
    }
  ];

  const templates = [
    {
      name: 'Relance Copropriétaire',
      desc: 'Mise en demeure pour impayés (Jean Dupont)',
      text: 'Génère une mise en demeure solennelle pour Jean Dupont concernant sa dette de 420 €.'
    },
    {
      name: 'Sinistre Ascenseur',
      desc: 'Courrier de relance prestataire (OTIS)',
      text: 'Draft un courrier de réclamation sévère à OTIS Ascenseurs pour retard d\'intervention sur vibrations cabine.'
    },
    {
      name: 'Notice Incident Hall',
      desc: 'Affiche d\'information pour le hall d\'entrée',
      text: 'Écris un avis d\'information bienveillant à placarder dans le hall A concernant les travaux de rénovation de l\'éclairage.'
    }
  ];

  const handleQuerySend = (usersText: string) => {
    if (!usersText.trim()) return;

    // Append users query
    const userMsg: Message = { sender: 'user', content: usersText };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    // Simulated AI Processing / Matching
    setTimeout(() => {
      let aiResponseText = `Je comprends votre besoin concernant : "${usersText}". 

Je cherche dans les jurisprudences de copropriété... Voici une réponse adaptée :`;

      // Match template queries
      if (usersText.toLowerCase().includes('dupont') || usersText.toLowerCase().includes('demeure') || usersText.toLowerCase().includes('relance')) {
        aiResponseText = `### LETTRE RECOMMANDÉE AVEC ACCUSÉ DE RÉCEPTION (LRAR)
**Objet : Mise en demeure de payer — Solde débiteur de charges de copropriété**

Madame, Monsieur Jean Dupont,

En votre qualité de copropriétaire au sein de la résidence *Le Grand Boulevard*, situé au 42 Rue de l'Échiquier, 75010 Paris, je vous rappelle que vous êtes redevable de quotes-parts de charges de copropriété.

À ce jour, votre compte copropriétaire fait apparaître un solde débiteur exigible de **420,00 €** (Quatre cent vingt euros) après appels de fonds du 1er trimestre 2026.

Par la présente, je vous mets en demeure de régler la somme susvisée de **420,00 €** sous un délai de **15 jours** à compter de la réception de cette lettre.

À défaut de règlement dans les délais prescrits, nous nous verrons dans l'obligation de lancer les poursuites de recouvrement judiciaire à votre encontre, conformément à l'article 19-2 de la loi du 10 juillet 1965, entraînant l'exigibilité immédiate des charges du budget prévisionnel annuel.

Veuillez agréer, Madame, Monsieur, l'expression de nos salutations distinguées.

*Le Syndicat des Copropriétaires / Syndic Mandataire.*`;
      } else if (usersText.toLowerCase().includes('otis') || usersText.toLowerCase().includes('ascenseur')) {
        aiResponseText = `### COURRIER DE RÉCLAMATION CONTRACTUELLE — RAPPEL DE SLA
**Objet : Mise en demeure d'exécution — Contrat de maintenance Ascenseur N° 2024-03**

À l'attention du Service Relation Clients, **Otis Ascenseurs IDF**.

Messieurs,

Nous agissons en qualité de Syndic de copropriété représentant la résidence *Le Grand Boulevard* (Paris 10e). Notre contrat d'entretien préventif référencé N° 2024-03 stipule une obligation d'intervention sous 4 heures en cas de dysfonctionnement technique majeur sur la cabine principale.

Or, depuis plus de 8 jours, nos copropriétaires nous signalent des **vibrations structurelles graves et des bruits métalliques violents** lors des passages entre le 2e et le 3e étage. Cette situation engendre une forte inquiétude des résidents et nous contraint de restreindre son fonctionnement.

Par la présente, nous vous mettons formellement en demeure d'intervenir pour remettre l'appareil en parfaite conformité de marche sous **48 heures ouvrées**. 

À défaut d'intervention, nous appliquerons les pénalités de retard contractuelles à hauteur d'indemnité journalière de 150 € par jour d'immobilisation, et nous nous réservons le droit de faire exécuter ces réparations par un tiers à vos frais exclusifs.

Dans l'attente d'une planification urgente, veuillez agréer nos salutations distinguées.

*Syndic Pro, Agence Paris Centre.*`;
      } else if (usersText.toLowerCase().includes('hall') || usersText.toLowerCase().includes('affiche') || usersText.toLowerCase().includes('notice')) {
        aiResponseText = `### AVIS AUX RÉSIDENTS 📢
**Rénovation de l'Éclairage et Travaux de Sécurité dans le Hall d'Entrée A**

Chers résidents, Chères résidentes,

Nous vous informons qu'à la suite de pannes de minuteries répétées, l'entreprise **ELEC IDF Pro** interviendra dans notre hall d'entrée principal et les escaliers Communs A pour remplacer l'ensemble des relais de minuterie défectueux et installer des ampoules LED basse consommation.

**Dates des travaux :** Le 4 juin 2026 de 08:30 à 13:00.

**Impacts prévisibles :**
- Coupures d'éclairage intermittentes dans la cage d'escalier A pendant la matinée.
- Présence d'échelles et de techniciens dans le couloir de distribution.

Nous vous prions de bien vouloir veiller à garder le passage dégagé pour faciliter la tâche de nos intervenants. Nous nous excusons pour la gêne temporaire occasionnée par ces rénovations nécessaires au confort et à la sécurité de tous.

Pour toute question complémentaire, contactez votre Syndic Pro via l'espace messagerie de votre appli !

*Le Conseil Syndical et votre Syndic.*`;
      } else {
        // Legal Questions matches
        const matchedQ = predefinedQuestions.find(pq => usersText.toLowerCase().includes(pq.q.toLowerCase().split(' ')[0]));
        if (matchedQ) {
          aiResponseText = matchedQ.a;
        } else {
          aiResponseText = `### Réponse de l'IA Co-pilot 🤖

J'ai pris note de votre question sur la copropriété : *"${usersText}"*.

D'après le **Règlement de copropriété-type** et la **Loi du 10 juillet 1965 (Art. 9 et Art. 10)**, l'indivisibilité des parties communes implique que chaque décision doit être entérinée en assemblée générale.

**Recommandations :**
1. **Consulter la GED :** Vérifiez si une clause d'exclusion spécifique figure dans le Règlement de Copropriété de la Résidence *Le Grand Boulevard*.
2. **Inscrire à l'ordre du jour :** Si la décision requiert des fonds exceptionnels, préparez un projet de résolution en contactant le conseil syndical de l'immeuble.

*Souhaitez-vous que je rédige d'autres documents d'avis ou de mise en demeure ? N'hésitez pas !*`;
        }
      }

      setMessages(prev => [...prev, { sender: 'ai', content: aiResponseText }]);
      setIsTyping(false);
    }, 1200);
  };

  const handleCopy = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 animate-fade-in animate-duration-300" id="ai-copilot-tab">
      
      {/* Sidebar: Templates and Pre-written quick prompt shortcuts */}
      <div className="lg:col-span-1 space-y-6">
        
        {/* Templates Panel */}
        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-xs space-y-4">
          <div className="flex items-center gap-2 text-indigo-700">
            <FileSignature className="w-5 h-5 text-indigo-600" />
            <span className="text-xs font-bold uppercase tracking-wider text-[10px]">Modèles de documents</span>
          </div>
          
          <p className="text-[10px] text-slate-400">Cliquez pour générer instantanément l'acte correspondant :</p>

          <div className="space-y-2">
            {templates.map((tpl, i) => (
              <button
                key={i}
                id={`ai-tpl-${i}`}
                onClick={() => handleQuerySend(tpl.text)}
                className="w-full text-left p-3.5 bg-slate-50 hover:bg-slate-100 border border-slate-100 rounded-xl transition-all cursor-pointer group flex items-start gap-2"
              >
                <FileText className="w-4 h-4 text-slate-400 group-hover:text-indigo-605 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-[11px] font-bold text-slate-900 group-hover:text-indigo-700">{tpl.name}</h4>
                  <p className="text-[9px] text-slate-500 line-clamp-1">{tpl.desc}</p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Legal search FAQ prompt helpers */}
        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-xs space-y-4">
          <div className="flex items-center gap-2 text-amber-500">
            <HelpCircle className="w-5 h-5 text-amber-500" />
            <span className="text-xs font-bold uppercase tracking-wider text-[10px]">Questions Juridiques fréquentes</span>
          </div>

          <p className="text-[10px] text-slate-400">Interrogez l'IA sur la loi de 1965 :</p>

          <div className="space-y-1.5">
            {predefinedQuestions.map((pq, idx) => (
              <button
                key={idx}
                onClick={() => handleQuerySend(pq.q)}
                className="w-full text-left p-2.5 bg-amber-50/40 hover:bg-amber-150/40 text-[10px] font-semibold text-amber-900 border border-amber-100/60 rounded-lg cursor-pointer flex gap-1.5 items-center"
              >
                <span>💡</span>
                <span className="truncate">{pq.q}</span>
              </button>
            ))}
          </div>
        </div>

      </div>

      {/* Main chat window */}
      <div className="lg:col-span-3 bg-white rounded-2xl border border-slate-100 shadow-xs overflow-hidden flex flex-col justify-between min-h-[500px]" id="ai-chat-card">
        
        {/* Chat Header */}
        <div className="p-4 border-b border-slate-100 bg-slate-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="p-2 bg-gradient-to-tr from-indigo-505 from-blue-600 to-indigo-500 rounded-lg text-white animate-pulse">
              <Sparkles className="w-4 h-4" />
            </span>
            <div>
              <h3 className="text-sm font-bold font-display">Juriste IA Copropriété</h3>
              <p className="text-[10px] text-slate-350 text-slate-300">Conforme à la Loi de 1965 & Jurisprudences ALUR</p>
            </div>
          </div>
          <span className="text-[10px] uppercase font-bold text-slate-350 bg-white/10 px-2 py-0.5 rounded border border-white/10 text-slate-300">
            Copilot Actif
          </span>
        </div>

        {/* Conversation Feed */}
        <div className="p-6 md:p-8 space-y-6 overflow-y-auto flex-1 max-h-[420px]" id="copilot-messages">
          {messages.map((msg, index) => (
            <div 
              key={index}
              className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'} animate-fade-in`}
            >
              <div className={`max-w-2xl rounded-2xl p-4 md:p-5 relative group shadow-2xs space-y-2 ${
                msg.sender === 'user' 
                  ? 'bg-slate-900 text-white font-medium text-xs' 
                  : 'bg-slate-50 text-slate-800 text-xs border border-slate-100 leading-relaxed font-semibold'
              }`}>
                {/* Parse simulated markdown tags safely for beautiful rendering */}
                <div className="space-y-2 whitespace-pre-line text-xs font-semibold">
                  {msg.content.split('\n').map((line, lIdx) => {
                    if (line.startsWith('### ')) {
                      return <h4 key={lIdx} className="text-sm font-bold text-indigo-950 mt-4 first:mt-0 font-display border-b border-indigo-150 pb-1">{line.replace('### ', '')}</h4>;
                    }
                    if (line.startsWith('**') && line.endsWith('**')) {
                      return <p key={lIdx} className="font-bold text-indigo-950 mt-2">{line.replace(/\*\*/g, '')}</p>;
                    }
                    if (line.startsWith('- ')) {
                      return (
                        <ul className="list-disc pl-4 space-y-1">
                          <li key={lIdx}>{line.replace('- ', '')}</li>
                        </ul>
                      );
                    }
                    return <p key={lIdx}>{line}</p>;
                  })}
                </div>

                {/* Copy helper only on AI answers */}
                {msg.sender === 'ai' && (
                  <button 
                    onClick={() => handleCopy(msg.content, index)}
                    className="absolute right-3.5 bottom-3 p-1.5 bg-white border border-slate-250 hover:bg-slate-100 text-slate-600 rounded-lg transition-all opacity-0 group-hover:opacity-100 hover:scale-[1.05] cursor-pointer"
                    title="Copier le texte"
                  >
                    {copiedIndex === index ? (
                      <span className="text-[9px] font-bold text-emerald-600 px-1">Copié !</span>
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </button>
                )}
              </div>
            </div>
          ))}

          {/* Typing simulation */}
          {isTyping && (
            <div className="flex justify-start">
              <div className="bg-slate-100 text-slate-500 rounded-2xl px-4 py-3 text-xs flex items-center gap-1.5 font-bold">
                <RefreshCw className="w-3.5 h-3.5 animate-spin text-slate-400" />
                <span>Analyse de la législation en cours...</span>
              </div>
            </div>
          )}
        </div>

        {/* Input sender bar */}
        <div className="p-4 bg-slate-50 border-t border-slate-100">
          <form 
            onSubmit={(e) => {
              e.preventDefault();
              handleQuerySend(input);
            }} 
            className="flex gap-2"
          >
            <input 
              id="ai-prompt-input"
              type="text" 
              placeholder="Posez une question légale ou donnez une consigne de rédaction..." 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="flex-1 bg-white border border-slate-200 rounded-xl py-2.5 px-4 text-xs font-semibold focus:outline-none focus:border-indigo-400 focus:ring-1 focus:ring-indigo-400"
            />
            <button 
              type="submit"
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs p-3 px-5 rounded-xl transition-all cursor-pointer shadow-3xs flex items-center gap-1 shrink-0"
            >
              <Send className="w-4 h-4" />
              Envoyer
            </button>
          </form>
        </div>

      </div>

    </div>
  );
}
