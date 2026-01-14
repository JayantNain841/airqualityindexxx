import JSZip from 'jszip';

export const downloadProjectAsZip = async () => {
  const zip = new JSZip();

  // Project structure - add all necessary files
  const projectFiles = {
    // Config files
    'tailwind.config.ts': await fetch('/src/../tailwind.config.ts').then(r => r.text()).catch(() => ''),
    'vite.config.ts': await fetch('/src/../vite.config.ts').then(r => r.text()).catch(() => ''),
    'tsconfig.json': await fetch('/tsconfig.json').then(r => r.text()).catch(() => ''),
    'package.json': await fetch('/package.json').then(r => r.text()).catch(() => ''),
    'index.html': await fetch('/index.html').then(r => r.text()).catch(() => ''),
    'README.md': `# Air Quality Dashboard

This is an air quality monitoring application built with React, TypeScript, Vite, and Tailwind CSS.

## Getting Started

\`\`\`bash
npm install
npm run dev
\`\`\`

## Features

- Real-time AQI monitoring
- Historical trends analysis
- Interactive map view
- Air quality alerts
- Responsive design

## Tech Stack

- React 18
- TypeScript
- Vite
- Tailwind CSS
- Recharts
- Leaflet
- shadcn/ui components
`,
  };

  // Add config files
  for (const [path, content] of Object.entries(projectFiles)) {
    if (content) zip.file(path, content);
  }

  // Note: In a real scenario, you'd need to fetch all source files
  // This is a simplified version that includes the key files
  const sourceNote = `// Note: This is a simplified export.
// For full source code access, clone the repository or use the Lovable editor.
// Visit: https://lovable.dev`;

  zip.file('src/note.txt', sourceNote);

  // Generate and download
  const blob = await zip.generateAsync({ type: 'blob' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `air-quality-dashboard-${new Date().toISOString().split('T')[0]}.zip`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};
