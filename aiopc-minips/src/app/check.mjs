import fs from 'fs';
import { parse } from '@babel/parser';

try {
  const code = fs.readFileSync('components/miniapp/MiniAppRender.tsx', 'utf-8');
  parse(code, {
    sourceType: 'module',
    plugins: ['jsx', 'typescript']
  });
  console.log('Parse successful!');
} catch (e) {
  console.error('Parse error:', e.message, 'at line', e.loc?.line, 'col', e.loc?.column);
}