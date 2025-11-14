export interface LoginResponse {
  settings: LoginSettings;
  data: LoginData;
}

export interface LoginSettings {
  message: string;
  status: number;
}

export interface LoginData {
  adminId: number;
  name: string;
  email: string;
  phoneNumber: string;
  status: string;
  groupId: number;
  groupName: string;
  groupCode: string;
  groupStatus: string;
  logId: number;
  access_token: string;
}
