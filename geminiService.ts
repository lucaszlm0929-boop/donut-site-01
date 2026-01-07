import { GoogleGenAI } from "@google/genai";

// Inicialização conforme diretrizes: usar process.env.API_KEY diretamente
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateFlavorIdeas = async (baseFlavor: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Gere 3 combinações criativas e gourmet de sabores para Donuts americanos, baseando-se no ingrediente ou tema: "${baseFlavor}". 
      Retorne em um formato amigável, listando o nome do donut, a cobertura e o recheio sugerido. Use tom de voz apetitoso.`,
      config: {
        temperature: 0.8,
        topP: 0.95,
      }
    });
    return response.text;
  } catch (error) {
    console.error("Erro ao gerar sabores:", error);
    return "Não foi possível gerar sugestões no momento. Tente novamente!";
  }
};

export const editDonutImage = async (base64Image: string, prompt: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            inlineData: {
              data: base64Image,
              mimeType: 'image/jpeg',
            },
          },
          {
            text: `Você é um mestre confeiteiro digital. Edite esta imagem de donut de acordo com este pedido: "${prompt}". Retorne apenas a imagem editada. Mantenha o estilo profissional e apetitoso.`,
          },
        ],
      },
    });

    if (response.candidates?.[0]?.content?.parts) {
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
          return `data:image/png;base64,${part.inlineData.data}`;
        }
      }
    }
    throw new Error("Nenhuma imagem retornada pela IA");
  } catch (error) {
    console.error("Erro ao editar imagem:", error);
    throw error;
  }
};
