
"use client";

import { useState } from 'react';
import { smartTreatmentRecommendation } from '@/ai/flows/smart-treatment-recommendation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Sparkles, BrainCircuit, RefreshCcw, CheckCircle } from 'lucide-react';

export function AIRecommender() {
  const [symptoms, setSymptoms] = useState('');
  const [aestheticGoals, setAestheticGoals] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [recommendation, setRecommendation] = useState<{ recommendations: string[], explanation: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const result = await smartTreatmentRecommendation({ symptoms, aestheticGoals });
      setRecommendation(result);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const reset = () => {
    setRecommendation(null);
    setSymptoms('');
    setAestheticGoals('');
  };

  return (
    <section id="ai-recommender" className="py-24 bg-gradient-to-b from-white to-background relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-[100px] -mr-48 -mt-48" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/5 rounded-full blur-[100px] -ml-48 -mb-48" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-widest mb-4">
              <Sparkles className="h-3.5 w-3.5" /> AI Diagnostic Tool
            </div>
            <h2 className="text-3xl md:text-5xl font-headline font-bold text-secondary mb-4">
              Smart Treatment <span className="text-primary">Recommender</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Not sure what you need? Describe your symptoms and goals, and our AI will suggest the best personalized treatments.
            </p>
          </div>

          {!recommendation ? (
            <Card className="border-none shadow-2xl rounded-[2.5rem] overflow-hidden">
              <CardContent className="p-8 md:p-12">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-secondary ml-1">Current Symptoms</label>
                      <Textarea 
                        placeholder="e.g. Tooth sensitivity, pain in gums..." 
                        className="min-h-[120px] rounded-3xl bg-background/50 border-border/50 focus:ring-primary/20"
                        value={symptoms}
                        onChange={(e) => setSymptoms(e.target.value)}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-secondary ml-1">Aesthetic Goals</label>
                      <Textarea 
                        placeholder="e.g. Brighter smile, straighter teeth..." 
                        className="min-h-[120px] rounded-3xl bg-background/50 border-border/50 focus:ring-primary/20"
                        value={aestheticGoals}
                        onChange={(e) => setAestheticGoals(e.target.value)}
                        required
                      />
                    </div>
                  </div>
                  <Button 
                    type="submit" 
                    size="lg" 
                    className="w-full rounded-full h-14 text-lg font-bold shadow-xl shadow-primary/20"
                    disabled={isLoading}
                  >
                    {isLoading ? (
                      <span className="flex items-center gap-2">
                        <BrainCircuit className="h-5 w-5 animate-pulse" /> Analyzing your needs...
                      </span>
                    ) : (
                      "Get My Smart Recommendation"
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          ) : (
            <Card className="border-none shadow-2xl rounded-[2.5rem] overflow-hidden animate-in fade-in zoom-in duration-500">
              <div className="bg-primary/5 p-8 md:p-12">
                <div className="flex justify-between items-start mb-6">
                  <div className="space-y-1">
                    <h3 className="text-2xl font-bold text-secondary">Expert Recommendations</h3>
                    <p className="text-sm text-primary font-medium">Specially generated for your profile</p>
                  </div>
                  <Button variant="ghost" size="icon" onClick={reset} className="rounded-full hover:bg-white">
                    <RefreshCcw className="h-5 w-5 text-muted-foreground" />
                  </Button>
                </div>
                
                <div className="space-y-8">
                  <div className="grid md:grid-cols-2 gap-4">
                    {recommendation.recommendations.map((item, idx) => (
                      <div key={idx} className="flex items-center gap-3 p-4 bg-white rounded-2xl shadow-sm border border-primary/10">
                        <CheckCircle className="h-5 w-5 text-primary shrink-0" />
                        <span className="font-semibold text-secondary">{item}</span>
                      </div>
                    ))}
                  </div>

                  <div className="bg-white/60 p-6 rounded-3xl border border-white">
                    <h4 className="text-sm font-bold text-secondary uppercase tracking-widest mb-3 flex items-center gap-2">
                      <BrainCircuit className="h-4 w-4 text-primary" /> Why these treatments?
                    </h4>
                    <p className="text-muted-foreground leading-relaxed italic">
                      "{recommendation.explanation}"
                    </p>
                  </div>

                  <div className="flex justify-center">
                    <Button size="lg" className="rounded-full px-10 h-14 shadow-lg shadow-primary/20" asChild>
                      <a href="#appointment">Proceed to Booking</a>
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          )}
        </div>
      </div>
    </section>
  );
}
