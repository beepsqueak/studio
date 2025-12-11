'use client';

import * as React from 'react';
import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Loader2, Sparkles, WandSparkles } from 'lucide-react';
import { getReframedThought } from '@/app/actions';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Reframing...
        </>
      ) : (
        <>
          <WandSparkles className="mr-2 h-4 w-4" />
          Reframe Thought
        </>
      )}
    </Button>
  );
}

export default function ThoughtReframerPage() {
  const [state, formAction] = useActionState(getReframedThought, null);
  const formRef = React.useRef<HTMLFormElement>(null);
  
  React.useEffect(() => {
    if (state?.message === 'success') {
      formRef.current?.reset();
    }
  }, [state]);

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold font-headline">Thought Reframing Tool</h1>
        <p className="text-muted-foreground">Challenge and change unhelpful thoughts with a little help from AI.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Reframe a Negative Thought</CardTitle>
          <CardDescription>
            Write down a thought that&apos;s bothering you. The AI will help you find a more balanced perspective.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form ref={formRef} action={formAction} className="space-y-4">
            <div className="grid w-full gap-2">
              <Label htmlFor="negative-thought">Your Thought</Label>
              <Textarea
                id="negative-thought"
                name="negativeThought"
                placeholder="e.g., I'll never be good enough."
                rows={4}
                required
              />
            </div>
            <SubmitButton />
          </form>
        </CardContent>
      </Card>
      
      {state?.message === 'success' && state.reframedThought && (
        <Card className="bg-primary/10 border-primary/20">
          <CardHeader>
             <div className="flex items-center gap-2">
                <Sparkles className="h-6 w-6 text-primary" />
                <CardTitle className="text-primary">A New Perspective</CardTitle>
              </div>
          </CardHeader>
          <CardContent>
            <div
              className="prose prose-lg max-w-none text-foreground prose-p:leading-relaxed"
              dangerouslySetInnerHTML={{ __html: state.reframedThought.reframedThought.replace(/\n/g, '<br />') }}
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
