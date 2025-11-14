export interface ApiResponse {
  settings: ApiSettings;
  data: ApiData;
}

export interface ApiSettings {
  message: string;
  status: number;
}

export interface ApiData {
  pageMeta: PageMeta;
  records: CallRecord[];
}

export interface PageMeta {
  page: number;
  limit: number;
  itemCount: number;
  pageCount: number;
  hasPreviousPage: boolean;
  hasNextPage: boolean;
}

export interface CallRecord {
  callAnalysisId: string;
  callerId: string;
  callerDisplayName: string;
  callTime: string;
  status: string;
  callType: string | null;
  ringing: string;
  talking: string;
  totalDuration: string;
  destinationId: string;
  destinationDisplayName: string;
  cost: string;
  sentiment: string | null;
  summary: string | null;
  transcription: string | null;
  trunk: string;
  trunkNumber: string;
  isAnalysed: number;
  createdAt: string;
  updatedAt: string;
}
