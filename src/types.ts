/**
 * TypeScript Types for Syndic Co-ownership SaaS
 */

export interface Building {
  id: string;
  name: string;
  address: string;
  totalLots: number;
  totalTantiemes: number; // usually 1000 or 10000
  constructionYear: number;
}

export interface CoOwner {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  totalTantiemes: number; // e.g. 125 (shares out of 1000)
  balance: number; // Positive = credit, negative = debt
  lots: Lot[];
}

export interface Lot {
  id: string;
  type: 'apartment' | 'parking' | 'cellar' | 'commercial';
  number: string; // Lot number, e.g. "Lot 12"
  floor: number | string;
  tantiemes: number;
}

export interface Expense {
  id: string;
  title: string;
  category: 'maintenance' | 'energy' | 'insurance' | 'works' | 'admin' | 'others';
  amount: number;
  date: string;
  status: 'paid' | 'pending' | 'disputed';
  invoiceUrl?: string;
  allocationKey: 'general' | 'elevator' | 'heating' | 'common_ground';
  vendor: string;
  description?: string;
}

export interface Budget {
  year: number;
  categories: {
    maintenance: number;
    energy: number;
    insurance: number;
    works: number;
    admin: number;
    others: number;
  };
  totalBudget: number;
  totalCollected: number;
}

export interface Incident {
  id: string;
  title: string;
  description: string;
  location: string; // e.g. "Hall A", "Parking -1", "Ascenseur gauche"
  category: 'plumbing' | 'electrical' | 'elevator' | 'structure' | 'cleaning' | 'security' | 'others';
  priority: 'low' | 'medium' | 'high' | 'critical';
  status: 'new' | 'assigned' | 'quote_requested' | 'work_in_progress' | 'solved';
  reportedBy: string; // CoOwner Name
  dateReported: string;
  vendorName?: string;
  comments: IncidentComment[];
}

export interface IncidentComment {
  id: string;
  author: string;
  role: 'coproprietaire' | 'syndic' | 'prestataire';
  content: string;
  date: string;
}

export interface Assembly {
  id: string;
  title: string;
  date: string;
  time: string;
  type: 'ordinary' | 'extraordinary';
  status: 'scheduled' | 'completed' | 'draft';
  location: string;
  quorumNeededPercent: number; // e.g. 50%
  resolutions: Resolution[];
}

export interface Resolution {
  id: string;
  number: number;
  title: string;
  description: string;
  article: string; // e.g. "Article 24", "Article 25GD", "Article 26" (co-ownership law maj levels)
  votesFor: number; // in tantiemes (shares)
  votesAgainst: number; // in tantiemes (shares)
  votesAbstain: number; // in tantiemes (shares)
  status: 'pending' | 'accepted' | 'rejected';
  userVote?: 'for' | 'against' | 'abstain'; // current interactive vote representation
}

export interface Document {
  id: string;
  title: string;
  category: 'rules' | 'meeting_minutes' | 'budget' | 'contracts' | 'letters';
  uploadDate: string;
  fileSize: string;
  fileType: string;
}
