'use client';

import * as React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { achievements } from '@/lib/data';
import { cn } from '@/lib/utils';
import { Award, Star, Trophy, Sparkles } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { format } from 'date-fns';

const iconMap: { [key: string]: React.ElementType } = {
  Trophy,
  Award,
  Star,
  Sparkles,
};

export default function AchievementsPage() {
  const sortedAchievements = [...achievements].sort((a, b) => {
    if (a.achieved && !b.achieved) return -1;
    if (!a.achieved && b.achieved) return 1;
    return 0;
  });

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold font-headline">My Achievements</h1>
        <p className="text-muted-foreground">Celebrate your progress and milestones on your journey.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {sortedAchievements.map((achievement) => {
          const Icon = iconMap[achievement.icon];
          return (
            <Card
              key={achievement.id}
              className={cn(
                'transition-all',
                achievement.achieved ? 'border-primary/30 bg-primary/10' : 'bg-card'
              )}
            >
              <CardHeader>
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-1">
                    <CardTitle className="font-headline">{achievement.title}</CardTitle>
                    <CardDescription>{achievement.description}</CardDescription>
                  </div>
                  {Icon && (
                    <div
                      className={cn(
                        'flex h-12 w-12 items-center justify-center rounded-lg',
                        achievement.achieved ? 'bg-primary/20 text-primary' : 'bg-muted text-muted-foreground'
                      )}
                    >
                      <Icon className="h-6 w-6" />
                    </div>
                  )}
                </div>
              </CardHeader>
              <CardContent>
                {achievement.achieved ? (
                  <Badge variant="default" className="bg-primary hover:bg-primary/90">
                    Achieved on {format(new Date(achievement.dateAchieved!), 'MMMM d, yyyy')}
                  </Badge>
                ) : (
                  <Badge variant="outline">Locked</Badge>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
