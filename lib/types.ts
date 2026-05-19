export type LoginDto = {
  email: string;
  password: string;
};

export type AuthTokensDto = {
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
};

export type RefreshTokenDto = {
  refreshToken: string;
};

export type CreateUserDto = {
  email: string;
  password: string;
  fullName: string;
  role: "ADMIN" | "SUPERVISEUR" | "DEVELOPPEUR" | "LECTEUR";
};

export type UserResponseDto = {
  id: string;
  email: string;
  fullName: string;
  role: "ADMIN" | "SUPERVISEUR" | "DEVELOPPEUR" | "LECTEUR";
  active: boolean;
};

export type CreateConnectionDto = {
  label: string;
  type: "ORACLE" | "POSTGRESQL" | "MYSQL" | "MARIADB" | "MSSQL" | "MONGODB";
  host: string;
  port: number;
  database: string;
  username: string;
  password: string;
  environment?: "DEV" | "RECETTE" | "PRODUCTION";
  sslEnabled?: boolean;
  options?: Record<string, unknown>;
};

export type ConnectionResponseDto = {
  id: string;
  label: string;
  type: string;
  host: string;
  port: number;
  database: string;
  username: string;
  environment: string;
  sslEnabled: boolean;
  options?: Record<string, unknown>;
  dateCreation: string;
};

export type CreateMonitoringDto = {
  label: string;
  description?: string;
  queryId: string;
  seuilNonAcceptation: number;
  operateurSeuil: ">" | "<" | "=" | ">=" | "<=" | "!=";
  frequenceCron?: string;
  intervalSeconds?: number;
  canalNotification: "MAIL" | "SMS" | "MAIL+SMS";
  priorite: "BASSE" | "NORMALE" | "HAUTE" | "CRITIQUE";
  contactGroupId: string;
  antiFloodMinutes?: number;
  escaladeMinutes?: number;
  escaladeGroupId?: string;
  correctionQueryId?: string;
  statut?: "ACTIF" | "INACTIF" | "EN_ERREUR";
};

export type MonitoringResponseDto = {
  id: string;
  label: string;
  description?: string;
  queryId: string;
  seuilNonAcceptation: number;
  operateurSeuil: string;
  frequenceCron: string;
  statut: string;
  canalNotification: string;
  priorite: string;
  contactGroupId: string;
  antiFloodMinutes: number;
  escaladeMinutes: number;
  dateCreation: string;
  dateModification: string;
};

export type DashboardStatsDto = {
  alertesActives: number;
  monitoringsEnErreur: number;
  tauxDisponibilite: number;
};

export type MonitoringSummaryDto = {
  id: string;
  label: string;
  statut: string;
  derniereValeur?: number;
  tendance?: string;
};

export type DashboardResponseDto = {
  stats: DashboardStatsDto;
  monitorings: MonitoringSummaryDto[];
};
