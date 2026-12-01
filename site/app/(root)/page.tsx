import { basePath } from "@/lib/site";

/** "/" picks a language (stored choice → browser language → English) and redirects. */
export default function RootPage() {
  const script = `(function(){var l;try{l=localStorage.getItem('lang')}catch(e){}if(l!=='en'&&l!=='es'){l=(navigator.language||'').toLowerCase().indexOf('es')===0?'es':'en'}location.replace('${basePath}/'+l+'/')})();`;
  return (
    <>
      <meta httpEquiv="refresh" content={`2; url=${basePath}/en/`} />
      <script dangerouslySetInnerHTML={{ __html: script }} />
      <p style={{ fontFamily: "system-ui", padding: 24 }}>
        <a href={`${basePath}/en/`}>English</a> · <a href={`${basePath}/es/`}>Español</a>
      </p>
    </>
  );
}
