"use server";

import { generateSEOMetadata, type GenerateSEOMetadataInput, type GenerateSEOMetadataOutput } from '@/ai/flows/generate-seo-metadata';
import { z } from 'zod';

const formSchema = z.object({
  businessName: z.string().min(2, { message: 'Business name is required.' }),
  businessDescription: z.string().min(10, { message: 'Description must be at least 10 characters.' }),
  businessKeywords: z.string().min(3, { message: 'Please provide at least one keyword.' }),
});

export type SeoGeneratorState = {
  result?: GenerateSEOMetadataOutput;
  error?: string;
  fieldErrors?: {
    businessName?: string[];
    businessDescription?: string[];
    businessKeywords?: string[];
  };
};

export async function generateSeoAction(
  prevState: SeoGeneratorState,
  formData: FormData
): Promise<SeoGeneratorState> {
    const validatedFields = formSchema.safeParse({
        businessName: formData.get('businessName'),
        businessDescription: formData.get('businessDescription'),
        businessKeywords: formData.get('businessKeywords'),
    });

    if (!validatedFields.success) {
        return {
            error: "Invalid form data.",
            fieldErrors: validatedFields.error.flatten().fieldErrors,
        };
    }
    
    try {
        const result = await generateSEOMetadata(validatedFields.data as GenerateSEOMetadataInput);
        return { result };
    } catch (e) {
        console.error(e);
        return { error: 'An unexpected error occurred. Please try again later.' };
    }
}
