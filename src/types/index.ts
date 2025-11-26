// User related types
export interface User {
  id: string;
  email: string;
  phoneNumber: string;
  role: 'PLAYER' | 'ORGANIZER' | 'ADMIN';
  createdAt: string;
  updatedAt: string;
  name?: string; // Optional name field
}

export interface SignupData {
  email: string;
  phoneNumber: string;
  password: string;
  confirmPassword: string;
  role?: 'PLAYER' | 'ORGANIZER' | 'ADMIN';
}

export interface LoginData {
  email: string;
  password: string;
}

export interface AuthResponse {
  message: string;
  user: User;
  token: string;
}

export interface ProfileResponse {
  user: User;
}

// Tournament related types
export interface Tournament {
  id: string;
  name: string;
  gameMode: string;
  gameMap?: string;
  categoryId: string;
  category?: TournamentCategory;
  startDate: string;
  endDate: string;
  prizePool?: number;
  maxTeams: number;
  entryFee: number;
  status: TournamentStatus;
  createdAt: string;
  updatedAt: string;
}

export interface TournamentCategory {
  id: string;
  name: string;
  description?: string;
  maxTeamSize: number;
  minTeamSize: number;
  gameMode: string;
  createdAt: string;
  updatedAt: string;
}

export interface TournamentRegistration {
  id: string;
  tournamentId: string;
  tournament?: Tournament;
  teamId: string;
  team?: Team;
  participatingMembers: string[];
  paymentStatus: PaymentStatus;
  paymentProof?: string;
  createdAt: string;
  updatedAt: string;
}

export enum GameMode {
  PUBG_MOBILE = 'PUBG_MOBILE',
  PUBG_PC = 'PUBG_PC',
  PUBG_LITE = 'PUBG_LITE',
  TDM = 'TDM',
  CLASSIC = 'CLASSIC',
}

export enum TournamentStatus {
  REGISTRATION = 'REGISTRATION',
  IN_PROGRESS = 'IN_PROGRESS',
  COMPLETED = 'COMPLETED',
  CANCELLED = 'CANCELLED',
}

export enum PaymentStatus {
  PENDING = 'PENDING',
  VERIFIED = 'VERIFIED',
  REJECTED = 'REJECTED',
}


// Team related types
export interface Team {
  id: string;
  name: string;
  ownerId: string;
  owner?: User;
  members: TeamMember[];
  tournaments: Tournament[];
  matches: any[];
  registrations: TournamentRegistration[];
  positions: any[];
  createdAt: string;
  updatedAt: string;
}

export interface TeamMember {
  id: string;
  teamId: string;
  team?: Team;
  gameUsername: string;
  pubgMobileId?: string;
  pubgPcId?: string;
  pubgLiteId?: string;
  isLeader: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface UserRegisteredTournament {
  registrationId: string;
  tournament: {
    id: string;
    name: string;
    gameMode: string;
    gameMap?: string;
    startDate: string;
    endDate: string;
    prizePool?: number;
    maxTeams: number;
    entryFee: number;
    status: TournamentStatus;
    category: TournamentCategory;
  };
  team: {
    id: string;
    name: string;
    members: TeamMember[];
  };
  participatingMembers: TeamMember[];
  paymentStatus: PaymentStatus;
  paymentProof?: string;
  registeredAt: string;
}

// Payment related types
export interface Payment {
  id: string;
  userId: string;
  tournamentId?: string;
  amount: number;
  currency: string;
  status: 'pending' | 'completed' | 'failed' | 'refunded';
  paymentMethod: string;
  transactionId?: string;
  createdAt: string;
  updatedAt: string;
}

// OTP related types
export interface OTPVerification {
  phoneNumber: string;
  otp: string;
}

// Common response types
export interface PaginationParams {
  page?: number;
  limit?: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

export interface SearchParams extends PaginationParams {
  query?: string;
  filters?: Record<string, any>;
}
