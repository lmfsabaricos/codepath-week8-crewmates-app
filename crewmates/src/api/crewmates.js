import { supabase } from '../lib/supabaseClient';
const T = 'crewmates';

export async function listCrew() {
  const { data, error } = await supabase.from(T).select('*').order('created_at', { ascending: false });
  if (error) throw error;
  return data;
}

export async function getCrew(id) {
  const { data, error } = await supabase.from(T).select('*').eq('id', id).single();
  if (error) throw error;
  return data;
}

export async function createCrew({ name, speed, color }) {
  const { data, error } = await supabase.from(T).insert({ name, speed, color }).select().single();
  if (error) throw error;
  return data;
}

export async function updateCrew(id, patch) {
  const { data, error } = await supabase.from(T).update(patch).eq('id', id).select().single();
  if (error) throw error;
  return data;
}

export async function deleteCrew(id) {
  const { error } = await supabase.from(T).delete().eq('id', id);
  if (error) throw error;
}
