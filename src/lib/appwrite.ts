import { Account, Client, Databases } from 'appwrite';

const endpoint = process.env.EXPO_PUBLIC_APPWRITE_ENDPOINT ?? '';
const projectId = process.env.EXPO_PUBLIC_APPWRITE_PROJECT_ID ?? '';

export const appwriteConfig = {
  endpoint,
  projectId,
  databaseId: process.env.EXPO_PUBLIC_APPWRITE_DATABASE_ID ?? '',
  menuCollectionId: process.env.EXPO_PUBLIC_APPWRITE_MENU_COLLECTION_ID ?? '',
};

const client = new Client();

if (endpoint && projectId) {
  client.setEndpoint(endpoint).setProject(projectId);
}

export const databases = endpoint && projectId ? new Databases(client) : null;
export const account = endpoint && projectId ? new Account(client) : null;
export const isAppwriteConfigured =
  Boolean(endpoint) &&
  Boolean(projectId) &&
  Boolean(appwriteConfig.databaseId) &&
  Boolean(appwriteConfig.menuCollectionId);
