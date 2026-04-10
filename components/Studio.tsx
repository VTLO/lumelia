import React, { useState } from 'react';
import { GoogleGenAI } from '@google/genai';

interface GeneratedImage {
  id: string;
  prompt: string;
  imageUrl: string;
  size: string;
  createdAt: number;
}

const Studio: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [size, setSize] = useState('1K');
  const [isGenerating, setIsGenerating] = useState(false);
  const [images, setImages] = useState<GeneratedImage[]>([]);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    
    setIsGenerating(true);
    setError(null);

    try {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        throw new Error("Clé API manquante.");
      }

      const ai = new GoogleGenAI({ apiKey });
      
      const response = await ai.models.generateContent({
        model: 'gemini-3.1-flash-image-preview',
        contents: prompt,
        config: {
          imageConfig: {
            aspectRatio: "1:1",
            imageSize: size as "512px" | "1K" | "2K" | "4K"
          }
        }
      });

      let base64Image = '';
      for (const part of response.candidates?.[0]?.content?.parts || []) {
        if (part.inlineData) {
          base64Image = `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
          break;
        }
      }

      if (!base64Image) {
        throw new Error("Aucune image générée.");
      }

      const newImage: GeneratedImage = {
        id: Date.now().toString(),
        prompt: prompt,
        imageUrl: base64Image,
        size: size,
        createdAt: Date.now()
      };

      setImages([newImage, ...images]);
      setPrompt('');
    } catch (err: any) {
      console.error("Generation error:", err);
      setError(err.message || "Une erreur s'est produite lors de la génération.");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleDelete = (id: string) => {
    setImages(images.filter(img => img.id !== id));
  };

  return (
    <section id="studio" className="py-24 bg-[#EBE7DE] min-h-screen">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#A8A29E] mb-4 block">Atelier Créatif</span>
          <h2 className="text-4xl md:text-5xl font-serif text-[#2C2A26] mb-6">Générez votre inspiration</h2>
          <p className="text-lg text-[#5D5A53] font-light max-w-2xl mx-auto">
            Utilisez l'intelligence artificielle pour visualiser des concepts, des textures et des ambiances qui correspondent à l'esthétique Lumelia.
          </p>
        </div>

        <div className="bg-[#F5F2EB] p-8 md:p-12 shadow-sm border border-[#D6D1C7]">
          <div className="space-y-6 mb-12">
            <div>
              <label className="block text-sm font-medium text-[#2C2A26] mb-2">Que souhaitez-vous visualiser ?</label>
              <textarea 
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Ex: Un salon minimaliste avec des meubles en bois clair, éclairé par la lumière naturelle de fin d'après-midi..."
                className="w-full bg-white border border-[#D6D1C7] focus:border-[#2C2A26] p-4 text-[#2C2A26] placeholder-[#A8A29E] outline-none transition-colors min-h-[120px] resize-y"
              />
            </div>
            
            <div className="flex flex-col sm:flex-row gap-6 items-start sm:items-center justify-between">
              <div>
                <label className="block text-sm font-medium text-[#2C2A26] mb-2">Taille de l'image</label>
                <div className="flex gap-3">
                  {['1K', '2K', '4K'].map(s => (
                    <button
                      key={s}
                      onClick={() => setSize(s)}
                      className={`px-4 py-2 text-xs font-medium uppercase tracking-widest border transition-colors ${
                        size === s 
                          ? 'border-[#2C2A26] bg-[#2C2A26] text-[#F5F2EB]' 
                          : 'border-[#D6D1C7] text-[#5D5A53] hover:border-[#2C2A26]'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
              
              <button 
                onClick={handleGenerate}
                disabled={isGenerating || !prompt.trim()}
                className="w-full sm:w-auto px-8 py-4 bg-[#2C2A26] text-[#F5F2EB] uppercase tracking-widest text-sm font-medium hover:bg-[#433E38] transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {isGenerating ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Génération...
                  </>
                ) : 'Générer'}
              </button>
            </div>
            
            {error && (
              <p className="text-red-500 text-sm mt-2">{error}</p>
            )}
          </div>

          {images.length > 0 && (
            <div>
              <h3 className="text-xl font-serif text-[#2C2A26] mb-6 border-b border-[#D6D1C7] pb-4">Vos Créations (Session actuelle)</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {images.map(img => (
                  <div key={img.id} className="group relative bg-white border border-[#D6D1C7] p-2">
                    <div className="aspect-square overflow-hidden bg-[#EBE7DE] relative">
                      <img src={img.imageUrl} alt={img.prompt} className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-between p-4">
                        <div className="flex justify-between items-start">
                          <span className="bg-white/90 text-[#2C2A26] text-[10px] font-bold px-2 py-1 uppercase tracking-wider">{img.size}</span>
                          <button 
                            onClick={() => handleDelete(img.id)}
                            className="bg-white/90 text-red-500 p-1.5 hover:bg-white transition-colors"
                            title="Supprimer"
                          >
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
                              <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
                            </svg>
                          </button>
                        </div>
                      </div>
                    </div>
                    <p className="text-xs text-[#5D5A53] mt-3 line-clamp-2" title={img.prompt}>{img.prompt}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Studio;
