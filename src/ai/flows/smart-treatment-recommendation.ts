'use server';
/**
 * @fileOverview A Genkit flow for recommending dental treatments based on user symptoms and aesthetic goals.
 *
 * - smartTreatmentRecommendation - A function that handles the dental treatment recommendation process.
 * - SmartTreatmentRecommendationInput - The input type for the smartTreatmentRecommendation function.
 * - SmartTreatmentRecommendationOutput - The return type for the smartTreatmentRecommendation function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const SmartTreatmentRecommendationInputSchema = z.object({
  symptoms: z
    .string()
    .describe(
      'A detailed description of the patient\u2019s dental symptoms (e.g., \"toothache, sensitivity to cold\").'
    ),
  aestheticGoals: z
    .string()
    .describe(
      'A description of the patient\u2019s aesthetic goals for their teeth (e.g., \"whiter teeth, straighter smile\").'
    ),
});
export type SmartTreatmentRecommendationInput = z.infer<
  typeof SmartTreatmentRecommendationInputSchema
>;

const SmartTreatmentRecommendationOutputSchema = z.object({
  recommendations: z
    .array(z.string())
    .describe('A list of recommended dental treatments.'),
  explanation: z
    .string()
    .describe(
      'A brief explanation of why these treatments are recommended based on the provided symptoms and goals.'
    ),
});
export type SmartTreatmentRecommendationOutput = z.infer<
  typeof SmartTreatmentRecommendationOutputSchema
>;

export async function smartTreatmentRecommendation(
  input: SmartTreatmentRecommendationInput
): Promise<SmartTreatmentRecommendationOutput> {
  return smartTreatmentRecommendationFlow(input);
}

const availableTreatments = [
  'Teeth Cleaning',
  'Teeth Polishing',
  'Root Canal Treatment',
  'Dental Crowns',
  'Dental Bridges',
  'Dental Implants',
  'Smile Makeover',
  'Preventive Dental Care',
  'Emergency Dental Consultation',
];

const prompt = ai.definePrompt({
  name: 'smartTreatmentRecommendationPrompt',
  input: { schema: SmartTreatmentRecommendationInputSchema },
  output: { schema: SmartTreatmentRecommendationOutputSchema },
  prompt: `You are an expert dental professional from CARE DENTAL CLINIC in Byculla, Mumbai. Your goal is to recommend specific dental treatments based on a patient's symptoms and aesthetic goals.

Available Treatments offered by CARE DENTAL CLINIC:
${availableTreatments.map((t) => `- ${t}`).join('\n')}

Patient's Symptoms: {{{symptoms}}}
Patient's Aesthetic Goals: {{{aestheticGoals}}}

Based on the above, please provide personalized recommendations for dental treatments from the available list that best address the patient's needs. Ensure the recommendations are relevant to a modern, premium dental clinic.
`,
});

const smartTreatmentRecommendationFlow = ai.defineFlow(
  {
    name: 'smartTreatmentRecommendationFlow',
    inputSchema: SmartTreatmentRecommendationInputSchema,
    outputSchema: SmartTreatmentRecommendationOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
