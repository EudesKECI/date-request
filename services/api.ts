import { DateRequestState } from "@/types";

/**
 * Fonction prête à être connectée à Supabase / Resend
 * pour envoyer les emails et sauvegarder en base de données.
 */
export const submitDateRequest = async (data: DateRequestState) => {
  console.log("🚀 [MOCK API] Début de l'envoi des données...", data);

  // Simulation d'un appel réseau (2 secondes)
  await new Promise((resolve) => setTimeout(resolve, 2000));

  // 1. Logique future : Sauvegarde dans Supabase
  // const { data, error } = await supabase.from('requests').insert([data])

  // 2. Logique future : Envoi email au créateur
  console.log(`📧 [MOCK API] Email envoyé à l'admin : "Nouvelle demande de ${data.firstName}"`);

  // 3. Logique future : Envoi email au destinataire
  console.log(`📧 [MOCK API] Email envoyé à ${data.email} : "Votre invitation est confirmée"`);

  return { success: true, message: "Demande envoyée avec succès" };
};