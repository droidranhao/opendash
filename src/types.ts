/**
 * OpenDash Core Types
 */

export interface Docset {
  id: string;
  name: string;
  icon: string;
  language: string;
  version: string;
}

export interface SearchResult {
  id: string;
  title: string;
  docset_id: string;
  type: 'function' | 'class' | 'method' | 'variable' | 'type' | 'module';
  path: string;
  content_preview: string;
}

export interface Snippet {
  id: string;
  trigger: string;
  content: string;
  language: string;
}

export const MOCK_DOCSETS: Docset[] = [
  { id: 'react', name: 'React', icon: 'Atom', language: 'JavaScript', version: '19.0' },
  { id: 'python', name: 'Python', icon: 'Code', language: 'Python', version: '3.12' },
  { id: 'tailwind', name: 'Tailwind CSS', icon: 'Wind', language: 'CSS', version: '4.0' },
  { id: 'swift', name: 'Swift', icon: 'Bird', language: 'Swift', version: '6.0' },
  { id: 'node', name: 'Node.js', icon: 'Cpu', language: 'JavaScript', version: '22.0' },
];

export const MOCK_RESULTS: SearchResult[] = [
  {
    id: 'r1',
    title: 'useState',
    docset_id: 'react',
    type: 'function',
    path: '/react/hooks/useState',
    content_preview: 'useState is a React Hook that lets you add state to a functional component.'
  },
  {
    id: 'r2',
    title: 'useEffect',
    docset_id: 'react',
    type: 'function',
    path: '/react/hooks/useEffect',
    content_preview: 'useEffect is a React Hook that lets you synchronize a component with an external system.'
  },
  {
    id: 'p1',
    title: 'print()',
    docset_id: 'python',
    type: 'function',
    path: '/python/builtin/print',
    content_preview: 'Prints the values to a stream, or to sys.stdout by default.'
  },
  {
    id: 'p2',
    title: 'List comprehension',
    docset_id: 'python',
    type: 'type',
    path: '/python/tutorial/list-comprehension',
    content_preview: 'List comprehensions provide a concise way to create lists.'
  },
  {
    id: 't1',
    title: 'grid-cols-4',
    docset_id: 'tailwind',
    type: 'class',
    path: '/tailwind/grid/grid-template-columns',
    content_preview: 'Utilities for specifying the columns in a grid layout.'
  }
];

export const MOCK_SNIPPETS: Snippet[] = [
  { id: 's1', trigger: '!rfc', content: "import React from 'react';\n\nexport default function Component() {\n  return (\n    <div>\n      \n    </div>\n  );\n}", language: 'JavaScript' },
  { id: 's2', trigger: '!pts', content: "console.log('--- DEBUG ---', );", language: 'JavaScript' },
  { id: 's3', trigger: '!p', content: "print(f'{=}')", language: 'Python' },
];
