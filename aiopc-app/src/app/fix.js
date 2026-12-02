const fs = require('fs');
let content = fs.readFileSync('./components/miniapp/MiniAppRender.tsx', 'utf-8');
const searchString = `
他
`;
content = content.replace(searchString, '\n');
fs.writeFileSync('./components/miniapp/MiniAppRender.tsx', content);