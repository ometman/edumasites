// This file is machine-generated - edit at your own risk!

'use server';

/**
 * @fileOverview Generates SEO metadata (title and description) for a website based on business information.
 *
 * - generateSEOMetadata - A function that generates SEO metadata.
 * - GenerateSEOMetadataInput - The input type for the generateSEOMetadata function.
 * - GenerateSEOMetadataOutput - The return type for the generateSEOMetadata function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateSEOMetadataInputSchema = z.object({
  businessName: z.string().describe('The name of the business.'),
  businessDescription: z.string().describe('A description of the business.'),
  businessKeywords: z.string().describe('Keywords related to the business, comma separated.'),
});

export type GenerateSEOMetadataInput = z.infer<typeof GenerateSEOMetadataInputSchema>;

const GenerateSEOMetadataOutputSchema = z.object({
  metaTitle: z.string().describe('The SEO-friendly meta title for the website.'),
  metaDescription: z.string().describe('The SEO-friendly meta description for the website.'),
});

export type GenerateSEOMetadataOutput = z.infer<typeof GenerateSEOMetadataOutputSchema>;

export async function generateSEOMetadata(input: GenerateSEOMetadataInput): Promise<GenerateSEOMetadataOutput> {
  return generateSEOMetadataFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateSEOMetadataPrompt',
  input: {schema: GenerateSEOMetadataInputSchema},
  output: {schema: GenerateSEOMetadataOutputSchema},
  prompt: `You are an SEO expert tasked with generating meta titles and descriptions for websites.

  Given the following business information, create an SEO-friendly meta title and description.

  Business Name: {{{businessName}}}
  Description: {{{businessDescription}}}
  Keywords: {{{businessKeywords}}}

  The meta title should be concise (under 60 characters) and include the business name and relevant keywords.
  The meta description should be engaging (under 160 characters) and accurately describe the business and its offerings.

  Ensure that the meta title and description are optimized for search engines and will attract potential customers.
  `,
});

const generateSEOMetadataFlow = ai.defineFlow(
  {
    name: 'generateSEOMetadataFlow',
    inputSchema: GenerateSEOMetadataInputSchema,
    outputSchema: GenerateSEOMetadataOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
