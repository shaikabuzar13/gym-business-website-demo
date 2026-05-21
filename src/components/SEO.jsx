import { Helmet } from 'react-helmet-async'
import { seoConfig } from '../utils/seo'

export const SEO = ({ title, description, canonical }) => (
  <Helmet>
    <title>{title || seoConfig.title}</title>
    <meta name="description" content={description || seoConfig.description} />
    <meta name="keywords" content={seoConfig.keywords} />
    <link rel="canonical" href={canonical || seoConfig.canonical} />
    <meta property="og:title" content={title || seoConfig.title} />
    <meta property="og:description" content={description || seoConfig.description} />
    <meta property="og:type" content="website" />
    <meta property="og:image" content={seoConfig.ogImage} />
    <meta name="twitter:card" content="summary_large_image" />
    <script type="application/ld+json">{JSON.stringify(seoConfig.schema)}</script>
  </Helmet>
)