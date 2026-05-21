import config from '../conf/config.js'
import {Client,Account,ID} from 'appwrite';


export class AuthService{
   client = new Client();
   account;
   constructor(){
    this.client
        .setEndpoint(config.appwriteUrl)
        .setProject(config.appwriteProjectId);
    this.account = new Account(this.client);
   }
   async createAccount({email,password,name}){
       const userAccount=   await this.account.create(ID.unique(),email,password,name);
       if(userAccount){
         //call another method
         return this.login({email,password});
       }else{
         return userAccount;
       }
   }
   async login({email,password}){
      return await this.account.createEmailPasswordSession(email,password);
   }
   async getCurrentUser(){
     try{
        return await this.account.get();
     }catch(error){
        console.log("Appwrite service :: getCurrentUser :: error",error);
     }
     return null;
   }
   async logout(){
    try{
        await this.account.deleteSessions('current');
    } catch(error){
        console.log("Appwrite service :: logoout :: error",error);
    }
   }
}
const authService = new AuthService();
export default authService
