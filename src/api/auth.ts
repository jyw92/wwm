import {supabase} from '../lib/supabase';

export type LoginDto = {
  email:string;
  password:string;
}

export const authApi = {
  loginWithEmail:async (dto: LoginDto) => {
    const { data, error } = await supabase.auth.signInWithPassword(dto)
    if(error) throw error;
    return data;
  },
  loginWithOAuth:async (provider:'google' | 'github' | 'kakao') => {
    const {error} = await supabase.auth.signInWithOAuth({provider, options:{redirectTo:window.location.origin}})
    if(error) throw error;
  },
  signOut:async () => {
    const {error} = await supabase.auth.signOut()
    if(error) throw error;
  }
}

