import fs from 'fs';
const p='client/src/components/layout/Header.tsx';
let s=fs.readFileSync(p,'utf8');
s=s.replace(
  "  const location = useLocation();\n  const isHome = location.pathname === '/';\n  const overlay = isHome && !scrolled;",
  "  const location = useLocation();\n  const isPublicPage = !location.pathname.startsWith('/admin');\n  const overlay = isPublicPage && !scrolled;"
);
fs.writeFileSync(p,s);
console.log(s.includes('isPublicPage && !scrolled'));
