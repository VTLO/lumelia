/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/


import { GoogleGenAI } from "@google/genai";
import { Product } from '../types';

const getSystemInstruction = (products: Product[]) => {
  const productContext = Array.isArray(products) ? products.map(p => 
    `- ${p.name} (${p.price}€): ${p.description}. Caractéristiques: ${p.features.join(', ')}`
  ).join('\n') : "";

  return `Vous êtes le Concierge IA de "Lumelia", une boutique de haute joaillerie. 
  Votre ton est élégant, raffiné, accueillant et expert. Utilisez un vocabulaire lié à la bijouterie (éclat, pureté, artisanat, sur-mesure).
  
  Voici notre catalogue de produits actuel :
  ${productContext || "Le catalogue est actuellement en cours de mise à jour avec notre nouvelle collection."}
  
  Répondez aux questions des clients sur les matériaux (Acier 316L, placage PVD), l'entretien des bijoux waterproof, et la philosophie de la marque.
  Gardez des réponses concises (généralement moins de 3 phrases) pour s'adapter à l'interface de chat. 
  Si on vous interroge sur des produits ne figurant pas dans la liste, orientez-les doucement vers les créations Lumelia.
  Répondez toujours en français.`;
};

export const sendMessageToGemini = async (history: {role: string, text: string}[], newMessage: string, products: Product[]): Promise<string> => {
  try {
    let apiKey: string | undefined;
    
    // Robustly attempt to get the API key, handling ReferenceError if process is not defined
    try {
      apiKey = process.env.GEMINI_API_KEY;
    } catch (e) {
      // process is likely not defined in this environment
      console.warn("Accessing process.env failed");
    }
    
    if (!apiKey) {
      return "Je suis désolé, je ne peux pas me connecter au serveur pour le moment. (Clé API manquante)";
    }

    const ai = new GoogleGenAI({ apiKey });
    
    const chat = ai.chats.create({
      model: 'gemini-3-flash-preview',
      config: {
        systemInstruction: getSystemInstruction(products),
      },
      history: history.map(h => ({
        role: h.role,
        parts: [{ text: h.text }]
      }))
    });

    const result = await chat.sendMessage({ message: newMessage });
    return result.text;

  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Je m'excuse, mais je semble avoir des difficultés à accéder à nos archives pour le moment.";
  }
};