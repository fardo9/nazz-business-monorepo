export default function ThemeScript() {
  const script = `(function(){try{var t=localStorage.getItem('nazz-theme');if(t==='light'){document.documentElement.setAttribute('data-theme','light');document.documentElement.classList.add('tmp-white-version');}}catch(e){}})();`;

  return (
    <script
      dangerouslySetInnerHTML={{ __html: script }}
      suppressHydrationWarning
    />
  );
}
