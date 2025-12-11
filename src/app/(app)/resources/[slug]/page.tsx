import { notFound } from 'next/navigation';
import Image from 'next/image';
import { articles } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Badge } from '@/components/ui/badge';
import { Calendar, User } from 'lucide-react';

type Props = {
  params: { slug: string };
};

export function generateStaticParams() {
  return articles.map((article) => ({
    slug: article.slug,
  }));
}

export default function ArticlePage({ params }: Props) {
  const article = articles.find((a) => a.slug === params.slug);

  if (!article) {
    notFound();
  }

  const placeholderImage = PlaceHolderImages.find(p => p.id === article.imageId);

  return (
    <article className="max-w-4xl mx-auto">
      <div className="space-y-4 text-center">
        <div className="flex justify-center gap-2">
          {article.tags.map(tag => (
            <Badge key={tag} variant="outline" className="text-sm">{tag}</Badge>
          ))}
        </div>
        <h1 className="text-4xl font-bold font-headline md:text-5xl">{article.title}</h1>
        <div className="flex items-center justify-center gap-6 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <User className="w-4 h-4" />
            <span>{article.author}</span>
          </div>
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4" />
            <span>{article.date}</span>
          </div>
        </div>
      </div>

      {placeholderImage && (
        <div className="my-8 overflow-hidden rounded-lg shadow-lg">
          <Image
            src={placeholderImage.imageUrl}
            alt={article.title}
            width={1200}
            height={600}
            className="object-cover w-full"
            data-ai-hint={placeholderImage.imageHint}
            priority
          />
        </div>
      )}

      <div className="prose prose-lg max-w-none text-foreground prose-headings:text-foreground prose-headings:font-headline prose-p:leading-relaxed prose-a:text-accent hover:prose-a:text-accent/80">
        <p className="text-xl leading-relaxed text-muted-foreground">{article.description}</p>
        <p>{article.content}</p>
      </div>
    </article>
  );
}
