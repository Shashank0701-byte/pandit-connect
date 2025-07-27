'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Loader, Sparkles, AlertCircle, Wand2 } from 'lucide-react';
import { recommendPuja, PujaRecommendation } from '@/ai/flows/recommend-puja-flow';

export function PujaRecommender() {
  const [situation, setSituation] = useState('');
  const [recommendation, setRecommendation] = useState<PujaRecommendation | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!situation.trim()) {
      setError('Please describe your situation.');
      return;
    }
    setError(null);
    setIsLoading(true);
    setRecommendation(null);
    try {
      const result = await recommendPuja(situation);
      setRecommendation(result);
    } catch (err) {
      setError('Sorry, we couldn\'t get a recommendation at this time. Please try again later.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="container px-4 md:px-6">
      <div className="mx-auto max-w-3xl">
        <Card className="glowing-card shadow-2xl overflow-hidden">
          <CardHeader className="text-center">
            <Wand2 className="mx-auto h-12 w-12 text-primary" />
            <CardTitle className="text-3xl font-bold tracking-tighter sm:text-4xl font-headline">AI Puja Recommender</CardTitle>
            <CardDescription className="max-w-xl mx-auto md:text-lg">
              Not sure which puja to perform? Describe your situation or goal, and our AI will suggest the most suitable one for you.
            </CardDescription>
          </CardHeader>
          <form onSubmit={handleSubmit}>
            <CardContent>
              <Textarea
                placeholder="e.g., 'I'm starting a new business', 'We're facing health issues in the family', 'For my child's success in exams'..."
                value={situation}
                onChange={(e) => setSituation(e.target.value)}
                rows={4}
                disabled={isLoading}
                className="text-base"
              />
            </CardContent>
            <CardFooter className="flex justify-center">
              <Button type="submit" disabled={isLoading} size="lg">
                {isLoading ? (
                  <>
                    <Loader className="mr-2 h-5 w-5 animate-spin" />
                    Getting Recommendation...
                  </>
                ) : (
                  <>
                    <Sparkles className="mr-2 h-5 w-5" />
                    Recommend a Puja
                  </>
                )}
              </Button>
            </CardFooter>
          </form>

          <div className="px-6 pb-6">
            {error && (
              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}
            {recommendation && (
              <Alert className="mt-4 border-primary/30 bg-secondary/30">
                <Sparkles className="h-4 w-4 text-primary" />
                <AlertTitle className="font-headline text-xl text-primary">{recommendation.pujaName}</AlertTitle>
                <AlertDescription className="mt-2 space-y-2">
                  <p>{recommendation.reasoning}</p>
                  <div>
                    <h4 className="font-semibold">Key Benefits:</h4>
                    <ul className="list-disc pl-5 text-muted-foreground">
                      {recommendation.benefits.map((benefit, i) => <li key={i}>{benefit}</li>)}
                    </ul>
                  </div>
                </AlertDescription>
              </Alert>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}
