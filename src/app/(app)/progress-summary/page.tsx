'use client';

import * as React from 'react';
import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Loader2, LineChart, FileText } from 'lucide-react';
import { getProgressSummary } from '@/app/actions';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Generating Summary...
        </>
      ) : (
        <>
          <LineChart className="mr-2 h-4 w-4" />
          Generate Weekly Summary
        </>
      )}
    </Button>
  );
}

export default function ProgressSummaryPage() {
  const [state, formAction] = useActionState(getProgressSummary, null);

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold font-headline">Progress Summary</h1>
        <p className="text-muted-foreground">Get an AI-powered summary of your mood and food intake from the last 7 days.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Generate Your Summary</CardTitle>
          <CardDescription>
            Click the button below to generate a report. This can be a helpful tool for self-reflection or to share with your nutritionist.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form action={formAction}>
            <SubmitButton />
          </form>
        </CardContent>
      </Card>
      
      {state?.message === 'success' && state.summary && (
        <Card className="bg-primary/10 border-primary/20">
          <CardHeader>
             <div className="flex items-center gap-2">
                <FileText className="h-6 w-6 text-primary" />
                <CardTitle className="text-primary">Your Weekly Summary</CardTitle>
              </div>
          </CardHeader>
          <CardContent>
            <div
              className="prose prose-lg max-w-none text-foreground prose-p:leading-relaxed"
              dangerouslySetInnerHTML={{ __html: state.summary.summary.replace(/\n/g, '<br />') }}
            />
          </CardContent>
        </Card>
      )}

      {state?.message && state.message !== 'success' && (
        <Alert variant="destructive">
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>{state.message}</AlertDescription>
        </Alert>
      )}
    </div>
  );
}
