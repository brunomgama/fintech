import { supabase } from "@/lib/supabase";

export const fetchUserProfile = async () => {
  const { data: { user } } = await supabase.auth.getUser();
  
  if (!user) {
    throw new Error('No authenticated user');
  }

  const { data, error } = await supabase
    .from('profiles')
    .select('first_name, last_name, image_url')
    .eq('id', user.id)
    .single();

  if (error) throw error;
  return data;
};