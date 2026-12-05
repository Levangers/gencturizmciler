import Link from 'next/link';
import { notFound } from 'next/navigation';
import { createClient } from '@supabase/supabase-js';

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) notFound();
  const supabase = createClient(url, key);
  const { data: article } = await supabase.from('articles').select('*').eq('slug', slug).eq('published', true).single();
  if (!article) notFound();
  return <><header className="site-header"><div className="container nav-inner"><Link className="brand" href="/"><span className="brand-mark">GT</span>Genç Turizmciler</Link><Link href="/#haberler">← Haberler</Link></div></header><main className="container article-main"><article className="article"><div className="article-cover" style={article.image_url ? { backgroundImage: `url("${article.image_url}")` } : undefined} /><div className="article-copy"><span className="tag light-tag">{article.category || 'Haber'}</span><h1>{article.title}</h1><p className="article-date">{article.published_at ? new Date(article.published_at).toLocaleDateString('tr-TR') : ''}</p>{article.summary && <p className="article-summary">{article.summary}</p>}<div className="article-body">{article.body}</div></div></article></main><footer className="site-footer"><div className="container footer-inner"><strong>Genç Turizmciler</strong><Link href="/">Ana sayfa</Link></div></footer></>;
}
