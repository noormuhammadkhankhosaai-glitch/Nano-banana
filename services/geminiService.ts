
import { GoogleGenAI, Modality } from "@google/genai";
import type { UploadedImageData } from '../types';

export const generateOrEditImage = async (
  imageData: UploadedImageData | null,
  prompt: string
): Promise<string[]> => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

    const parts = [];
    if (imageData) {
      parts.push({
        inlineData: {
          data: imageData.base64,
          mimeType: imageData.mimeType,
        },
      });
    }

    // Always push the user's direct prompt as a text part
    parts.push({ text: prompt });

    // --- CONSOLIDATED SYSTEM INSTRUCTION ---
    let systemInstruction = `You are a highly versatile image generation AI. Please interpret the user's requests flexibly, understanding various forms of natural language, including Roman English (Hinglish), informal phrasing, and code-mixed inputs. Focus on the user's intent to create the best possible image.`;

    if (imageData) {
      systemInstruction += `\n\nWhen editing an large image, it is CRUCIAL to maintain the identity and facial features of the person(s) in the uploaded image. ONLY modify elements explicitly described in the prompt (e.g., clothing, background, style, accessories). Do not alter the core identity of the subject.`;
    }

    let aspect_ratio_guidance = '';
    if (imageData && imageData.width && imageData.height) {
      const aspectRatio = imageData.width / imageData.height;
      // Check if user's prompt already mentions an aspect ratio
      const userHasAspectRatio = /(landscape|portrait|square|16:9|9:16|1:1|21:9|9:21)/i.test(prompt);

      if (!userHasAspectRatio) { // Only add guidance if user didn't specify
        if (aspectRatio > 1.1) { // Landscape
          aspect_ratio_guidance = 'Generate the output image predominantly in a landscape aspect ratio (e.g., 16:9).';
        } else if (aspectRatio < 0.9) { // Portrait
          aspect_ratio_guidance = 'Generate the output image predominantly in a portrait aspect ratio (e.g., 9:16).';
        } else { // Square
          aspect_ratio_guidance = 'Generate the output image predominantly in a square aspect ratio (e.g., 1:1).';
        }
      }
    }
    if (aspect_ratio_guidance) {
      systemInstruction += `\n\nAspect Ratio Guidance: ${aspect_ratio_guidance}`;
    }

    // Enforce realism by default unless a style is specified in the prompt
    // Check if user's prompt explicitly mentions an art style
    const userHasStyle = /(anime|cartoon|3D render|painting|art style|stylized|sketch|pixel art|illustration|watercolor|oil painting|comic book|manga)/i.test(prompt);
    if (!userHasStyle) {
      systemInstruction += `\n\nDefault Style: Unless the prompt explicitly specifies an art style (e.g., anime, cartoon, 3D render, painting), the image MUST be 100% realistic, photorealistic, 8k resolution, and look like a real-life high-quality photograph.`;
    }
    // --- END CONSOLIDATED SYSTEM INSTRUCTION ---

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: parts,
      },
      config: {
        responseModalities: [Modality.IMAGE],
        systemInstruction: systemInstruction, // Apply the consolidated system instruction here
      },
    });

    const generatedImages: string[] = [];
    if (response.candidates && response.candidates.length > 0) {
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
          const base64ImageBytes: string = part.inlineData.data;
          const mimeType = part.inlineData.mimeType;
          const imageUrl = `data:${mimeType};base64,${base64ImageBytes}`;
          generatedImages.push(imageUrl);
        }
      }
    }

    if (generatedImages.length === 0) {
      throw new Error("No image was generated. The model may not have been able to fulfill the request.");
    }
    
    return generatedImages;

  } catch (error) {
    console.error("Error generating image with Gemini:", error);
    if (error instanceof Error) {
        throw new Error(`Failed to generate image: ${error.message}`);
    }
    throw new Error("An unknown error occurred while generating the image.");
  }
};