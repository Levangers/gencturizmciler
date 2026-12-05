import Link from 'next/link';
import { createClient } from '@supabase/supabase-js';

type Article = { id: string; slug: string; title: string; summary: string; category: string; image_url: string | null; published_at: string | null };

async function getArticles(): Promise<Article[]> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return [];
  const supabase = createClient(url, key);
  const { data } = await supabase.from('articles').select('id,slug,title,summary,category,image_url,published_at').eq('published', true).order('sort_order').order('created_at', { ascending: false });
  return data ?? [];
}

export default async function HomePage() {
  const articles = await getArticles();
  const [featured, ...rest] = articles;
  return <>
    <div className="topbar"><div className="container topbar-inner"><span>Turizm dünyasından güncel haberler</span><Link href="/hakkimizda">Hakkımızda</Link></div></div>
    <header className="site-header"><div className="container nav-inner"><Link className="brand" href="/"><span className="brand-mark">GT</span>Genç Turizmciler</Link><nav><Link href="/">Ana Sayfa</Link><a href="#haberler">Haberler</a><Link href="/hakkimizda">Hakkımızda</Link></nav></div></header>
    <main className="container main-content">
      {featured ? <section className="hero">
        <Link className="hero-feature" href={`/haber/${featured.slug}`} style={featured.image_url ? { backgroundImage: `linear-gradient(0deg,rgba(16,42,67,.9),rgba(16,42,67,.12)),url("${featured.image_url}")` } : undefined}>
          <span className="tag">{featured.category || 'Gündem'}</span><h1>{featured.title}</h1><p>{featured.summary}</p>
        </Link>
        <div className="hero-aside">{rest.slice(0, 2).map((article) => <Link className="aside-card" href={`/haber/${article.slug}`} key={article.id}><span className="tag light-tag">{article.category || 'Haber'}</span><h2>{article.title}</h2><p>{article.summary}</p></Link>)}{rest.length === 0 && <div className="aside-card"><span className="tag light-tag">Genç Turizmciler</span><h2>Turizmin yeni nesil hikâyeleri</h2><p>Sektörden haberler, fikirler ve deneyimler burada.</p></div>}</div>
      </section> : <section className="welcome"><span className="tag">Genç Turizmciler</span><h1>Turizmin yeni nesil hikâyeleri</h1><p>Turizm dünyasından haberler, analizler ve genç bakış açıları.</p><Link className="button" href="/admin">Yönetim paneline git</Link></section>}
      <section id="haberler" className="news-section"><div className="section-title"><div><span className="tag light-tag">Güncel</span><h2>Son Haberler</h2></div><Link href="/admin">İçerik yönetimi →</Link></div>
        {articles.length ? <div className="news-grid">{articles.map((article) => <article className="news-card" key={article.id}><Link href={`/haber/${article.slug}`} className="card-image" style={article.image_url ? { backgroundImage: `url("${article.image_url}")` } : undefined} aria-label={article.title} /><div className="card-copy"><span className="tag light-tag">{article.category || 'Haber'}</span><h3><Link href={`/haber/${article.slug}`}>{article.title}</Link></h3><p>{article.summary}</p><small>{article.published_at ? new Date(article.published_at).toLocaleDateString('tr-TR') : ''}</small></div></article>)}</div> : <div className="empty-state">Henüz yayınlanmış haber yok. İçerik eklemek için <Link href="/admin">yönetim panelini</Link> kullanın.</div>}
      </section>
    </main>
    <footer className="site-footer"><div className="container footer-inner"><div><strong>Genç Turizmciler</strong><p>Turizmin geleceğini birlikte konuşuyoruz.</p></div><Link href="/admin">Yönetici girişi</Link></div></footer>
  </>;
}
