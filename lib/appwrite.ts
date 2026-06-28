import {Account, Avatars, Client, Databases, ID, Query} from "react-native-appwrite";
import {CreateUserParams, SignInParams} from "@/type";


export const appwriteConfig = {
    endpoint: process.env.EXPO_PUBLIC_APPWRITE_ENDPOINT!,
    platform: 'com.nfornative.superfood',
    projectId: process.env.EXPO_PUBLIC_APPWRITE_PROJECT_ID!,
    databaseId: '6a3eb81e00021368603c',
    userCollectionId: '6a3eb87a00271b8a2990'
}

export const client = new Client();

client
    .setEndpoint(appwriteConfig.endpoint)
    .setProject(appwriteConfig.projectId)
    .setPlatform(appwriteConfig.platform)

export const account = new Account(client);
export const databases = new Databases(client);
const avatars = new Avatars(client);

export const createUser = async ({email, password, name}: CreateUserParams) => {
    try {
        const newAccount = await account.create(ID.unique(), email, password, name);
        if (!newAccount) throw Error(`Account with id ${email} already exists`);

        await signIn({email, password});

        const avatarUrl = avatars.getInitialsURL(name);
        return await databases.createDocument(
            appwriteConfig.databaseId,
            appwriteConfig.userCollectionId,
            ID.unique(),
            {email, name, accountId: newAccount.$id, avatar: avatarUrl})

    } catch (e) {
        throw new Error(`Failed to create user: ${e as string}`);
    }
}

export const signIn = async ({email, password}: SignInParams) => {
    try {
        // Create user session
        return await account.createEmailPasswordSession(email, password);

    } catch (e) {
        throw new Error(`Failed to sign in: ${e}`);
    }
}

export const getCurrentUser = async () => {
    try {
        //Getting current user account
        const currentAccount = await account.get();
        if (!currentAccount) throw Error;

        const currentUser = await databases.listDocuments(
            appwriteConfig.databaseId,
            appwriteConfig.userCollectionId,
            [Query.equal('accountId', currentAccount.$id)]
        )
        if (!currentUser) throw Error;

        return currentUser.documents[0];

    } catch (e) {
        console.log(e);
        throw new Error(e as string);
    }
}
