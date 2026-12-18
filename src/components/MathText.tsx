import React from 'react';
import katex from 'katex';

interface MathToken {
  type: 'text' | 'inline' | 'display';
  value: string;
}

export function tokenizeMathText(input: string): MathToken[] {
  const tokens: MathToken[] = [];
  let buffer = '';
  let i = 0;

  const flushText = () => {
    if (buffer.length > 0) {
      tokens.push({ type: 'text', value: buffer });
      buffer = '';
    }
  };

  while (i < input.length) {
    // Handle escaped \$
    if (input[i] === '\\' && i + 1 < input.length && input[i + 1] === '$') {
      buffer += '$';
      i += 2;
      continue;
    }

    // Handle block $$...$$
    if (input[i] === '$' && i + 1 < input.length && input[i + 1] === '$') {
      let j = i + 2;
      let foundClose = false;
      while (j < input.length - 1) {
        if (input[j] === '\\' && j + 1 < input.length) {
          j += 2;
          continue;
        }
        if (input[j] === '$' && input[j + 1] === '$') {
          foundClose = true;
          break;
        }
        j += 1;
      }

      if (foundClose) {
        const inner = input.slice(i + 2, j);
        if (inner.trim().length > 0) {
          flushText();
          tokens.push({ type: 'display', value: inner });
          i = j + 2;
          continue;
        }
      }
      buffer += '$$';
      i += 2;
      continue;
    }

    // Handle inline $...$
    if (input[i] === '$') {
      let j = i + 1;
      let foundClose = false;
      while (j < input.length) {
        if (input[j] === '\\' && j + 1 < input.length) {
          j += 2;
          continue;
        }
        if (input[j] === '$') {
          foundClose = true;
          break;
        }
        j += 1;
      }

      if (foundClose) {
        const inner = input.slice(i + 1, j);
        if (inner.trim().length > 0) {
          flushText();
          tokens.push({ type: 'inline', value: inner });
          i = j + 1;
          continue;
        }
      }
      buffer += '$';
      i += 1;
      continue;
    }

    buffer += input[i];
    i += 1;
  }

  flushText();
  return tokens;
}

const katexCache = new Map<string, string | null>();

function renderKatexHtml(latex: string, displayMode: boolean): string | null {
  const cacheKey = `${displayMode ? '1' : '0'}:${latex}`;
  const cached = katexCache.get(cacheKey);
  if (cached !== undefined) {
    return cached;
  }
  let html: string | null;
  try {
    html = katex.renderToString(latex, {
      displayMode,
      throwOnError: false,
      strict: 'ignore'
    });
  } catch {
    html = null;
  }
  if (katexCache.size > 4000) {
    katexCache.clear();
  }
  katexCache.set(cacheKey, html);
  return html;
}

type InlineNode =
  | { kind: 'text'; value: string }
  | { kind: 'code'; value: string }
  | { kind: 'inline'; value: string };

const WORD_CHAR_RE = /[\p{L}\p{N}]/u;

function splitInlineCode(text: string): InlineNode[] {
  const result: InlineNode[] = [];
  const regex = /`([^`\n]+)`/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      result.push({ kind: 'text', value: text.slice(lastIndex, match.index) });
    }
    result.push({ kind: 'code', value: match[1] });
    lastIndex = match.index + match[0].length;
  }
  if (lastIndex < text.length) {
    result.push({ kind: 'text', value: text.slice(lastIndex) });
  }
  return result;
}

function getAdjacentChar(
  nodes: InlineNode[],
  nodeIdx: number,
  pos: number,
  direction: 'prev' | 'next',
  delimLen: number
): { exists: boolean; char: string | null; isInlineMath: boolean } {
  const node = nodes[nodeIdx];
  if (node.kind !== 'text') {
    return { exists: false, char: null, isInlineMath: false };
  }
  if (direction === 'prev') {
    if (pos > 0) {
      return { exists: true, char: node.value[pos - 1], isInlineMath: false };
    }
    if (nodeIdx > 0) {
      const prevNode = nodes[nodeIdx - 1];
      if (prevNode.kind === 'text' && prevNode.value.length > 0) {
        return {
          exists: true,
          char: prevNode.value[prevNode.value.length - 1],
          isInlineMath: false
        };
      }
      return { exists: true, char: null, isInlineMath: prevNode.kind === 'inline' };
    }
    return { exists: false, char: null, isInlineMath: false };
  }

  const afterPos = pos + delimLen;
  if (afterPos < node.value.length) {
    return { exists: true, char: node.value[afterPos], isInlineMath: false };
  }
  if (nodeIdx + 1 < nodes.length) {
    const nextNode = nodes[nodeIdx + 1];
    if (nextNode.kind === 'text' && nextNode.value.length > 0) {
      return { exists: true, char: nextNode.value[0], isInlineMath: false };
    }
    return { exists: true, char: null, isInlineMath: nextNode.kind === 'inline' };
  }
  return { exists: false, char: null, isInlineMath: false };
}

function sliceNodesBefore(nodes: InlineNode[], endIdx: number, endOffset: number): InlineNode[] {
  const result = nodes.slice(0, endIdx);
  const last = nodes[endIdx];
  if (last && last.kind === 'text' && endOffset > 0) {
    result.push({ kind: 'text', value: last.value.slice(0, endOffset) });
  }
  return result;
}

function sliceNodesAfter(nodes: InlineNode[], startIdx: number, startOffset: number): InlineNode[] {
  const result: InlineNode[] = [];
  const first = nodes[startIdx];
  if (first && first.kind === 'text') {
    const tail = first.value.slice(startOffset);
    if (tail.length > 0) {
      result.push({ kind: 'text', value: tail });
    }
  }
  for (let k = startIdx + 1; k < nodes.length; k += 1) {
    result.push(nodes[k]);
  }
  return result;
}

function sliceNodesBetween(
  nodes: InlineNode[],
  startIdx: number,
  startOffset: number,
  endIdx: number,
  endOffset: number
): InlineNode[] {
  if (startIdx === endIdx) {
    const node = nodes[startIdx];
    if (node.kind !== 'text') return [];
    const sub = node.value.slice(startOffset, endOffset);
    return sub.length > 0 ? [{ kind: 'text', value: sub }] : [];
  }

  const result: InlineNode[] = [];
  const first = nodes[startIdx];
  if (first.kind === 'text') {
    const head = first.value.slice(startOffset);
    if (head.length > 0) result.push({ kind: 'text', value: head });
  }
  for (let k = startIdx + 1; k < endIdx; k += 1) {
    result.push(nodes[k]);
  }
  const last = nodes[endIdx];
  if (last.kind === 'text') {
    const tail = last.value.slice(0, endOffset);
    if (tail.length > 0) result.push({ kind: 'text', value: tail });
  }
  return result;
}

function renderLeafNodes(nodes: InlineNode[], keyPrefix: string): React.ReactNode[] {
  return nodes.map((node, idx) => {
    if (node.kind === 'text') {
      return <React.Fragment key={`${keyPrefix}-txt-${idx}`}>{node.value}</React.Fragment>;
    }
    if (node.kind === 'code') {
      return <code key={`${keyPrefix}-code-${idx}`}>{node.value}</code>;
    }
    const html = renderKatexHtml(node.value, false);
    if (html === null) {
      return <code key={`${keyPrefix}-f-${idx}`}>{node.value}</code>;
    }
    return <span key={`${keyPrefix}-i-${idx}`} dangerouslySetInnerHTML={{ __html: html }} />;
  });
}

function canOpenItalic(nodes: InlineNode[], nodeIdx: number, pos: number): boolean {
  const node = nodes[nodeIdx];
  if (node.kind !== 'text') return false;
  if (pos > 0 && node.value[pos - 1] === '*') return false;
  if (pos + 1 < node.value.length && node.value[pos + 1] === '*') return false;

  const next = getAdjacentChar(nodes, nodeIdx, pos, 'next', 1);
  if (!next.exists || (next.char !== null && /\s/.test(next.char))) return false;

  const prev = getAdjacentChar(nodes, nodeIdx, pos, 'prev', 1);
  if (prev.isInlineMath) return false;
  if (prev.char !== null && WORD_CHAR_RE.test(prev.char)) return false;
  return true;
}

function canCloseItalic(nodes: InlineNode[], nodeIdx: number, pos: number): boolean {
  const node = nodes[nodeIdx];
  if (node.kind !== 'text') return false;
  if (pos > 0 && node.value[pos - 1] === '*') return false;
  if (pos + 1 < node.value.length && node.value[pos + 1] === '*') return false;

  const prev = getAdjacentChar(nodes, nodeIdx, pos, 'prev', 1);
  if (!prev.exists || (prev.char !== null && /\s/.test(prev.char))) return false;

  const next = getAdjacentChar(nodes, nodeIdx, pos, 'next', 1);
  if (next.isInlineMath) return false;
  if (next.char !== null && WORD_CHAR_RE.test(next.char)) return false;
  return true;
}

function renderItalicNodes(nodes: InlineNode[], keyPrefix: string): React.ReactNode[] {
  for (let i = 0; i < nodes.length; i += 1) {
    const node = nodes[i];
    if (node.kind !== 'text') continue;

    for (let pos = 0; pos < node.value.length; pos += 1) {
      if (node.value[pos] !== '*' || !canOpenItalic(nodes, i, pos)) continue;

      for (let j = i; j < nodes.length; j += 1) {
        const endNode = nodes[j];
        if (endNode.kind !== 'text') continue;
        const startSearch = j === i ? pos + 1 : 0;
        for (let endPos = startSearch; endPos < endNode.value.length; endPos += 1) {
          if (endNode.value[endPos] !== '*' || !canCloseItalic(nodes, j, endPos)) continue;
          const inner = sliceNodesBetween(nodes, i, pos + 1, j, endPos);
          if (inner.length === 0) continue;

          const before = sliceNodesBefore(nodes, i, pos);
          const after = sliceNodesAfter(nodes, j, endPos + 1);
          return [
            ...renderLeafNodes(before, `${keyPrefix}-pre`),
            <em key={`${keyPrefix}-em-${i}-${pos}`}>
              {renderItalicNodes(inner, `${keyPrefix}-emi-${i}-${pos}`)}
            </em>,
            ...renderItalicNodes(after, `${keyPrefix}-post-${i}-${pos}`)
          ];
        }
      }
    }
  }

  return renderLeafNodes(nodes, keyPrefix);
}

function renderBoldAndItalicNodes(nodes: InlineNode[], keyPrefix: string): React.ReactNode[] {
  for (let i = 0; i < nodes.length; i += 1) {
    const node = nodes[i];
    if (node.kind !== 'text') continue;

    for (let pos = 0; pos < node.value.length - 1; pos += 1) {
      if (node.value[pos] !== '*' || node.value[pos + 1] !== '*') continue;
      const next = getAdjacentChar(nodes, i, pos, 'next', 2);
      if (!next.exists || (next.char !== null && /\s/.test(next.char))) continue;

      for (let j = i; j < nodes.length; j += 1) {
        const endNode = nodes[j];
        if (endNode.kind !== 'text') continue;
        const startSearch = j === i ? pos + 2 : 0;
        for (let endPos = startSearch; endPos < endNode.value.length - 1; endPos += 1) {
          if (endNode.value[endPos] !== '*' || endNode.value[endPos + 1] !== '*') continue;
          const prev = getAdjacentChar(nodes, j, endPos, 'prev', 2);
          if (!prev.exists || (prev.char !== null && /\s/.test(prev.char))) continue;

          const inner = sliceNodesBetween(nodes, i, pos + 2, j, endPos);
          if (inner.length === 0) continue;

          const before = sliceNodesBefore(nodes, i, pos);
          const after = sliceNodesAfter(nodes, j, endPos + 2);
          return [
            ...renderItalicNodes(before, `${keyPrefix}-pre-${i}-${pos}`),
            <strong key={`${keyPrefix}-strong-${i}-${pos}`}>
              {renderBoldAndItalicNodes(inner, `${keyPrefix}-si-${i}-${pos}`)}
            </strong>,
            ...renderBoldAndItalicNodes(after, `${keyPrefix}-post-${i}-${pos}`)
          ];
        }
      }
    }
  }

  return renderItalicNodes(nodes, keyPrefix);
}

function renderInlineRun(runTokens: MathToken[], keyPrefix: string): React.ReactNode {
  const lines: InlineNode[][] = [[]];

  for (const token of runTokens) {
    if (token.type === 'inline') {
      lines[lines.length - 1].push({ kind: 'inline', value: token.value });
      continue;
    }

    const parts = token.value.split('\n');
    parts.forEach((part, idx) => {
      if (idx > 0) {
        lines.push([]);
      }
      if (part.length > 0) {
        lines[lines.length - 1].push(...splitInlineCode(part));
      }
    });
  }

  return lines.map((lineNodes, lineIdx) => (
    <React.Fragment key={`${keyPrefix}-ln-${lineIdx}`}>
      {lineIdx > 0 && <br />}
      {renderBoldAndItalicNodes(lineNodes, `${keyPrefix}-ln-${lineIdx}`)}
    </React.Fragment>
  ));
}

export interface MathTextProps {
  text: string;
  block?: boolean;
  className?: string;
}

export const MathText = React.memo(function MathText({
  text,
  block = false,
  className
}: MathTextProps) {
  if (block) {
    const trimmed = text.trim();
    if (!trimmed) {
      return null;
    }

    if (trimmed.startsWith('$$')) {
      if (trimmed.length >= 4 && trimmed.endsWith('$$')) {
        const unwrapped = trimmed.slice(2, -2).trim();
        if (!unwrapped) {
          return null;
        }
        const html = renderKatexHtml(unwrapped, true);
        if (html === null) {
          return <code className={className}>{unwrapped}</code>;
        }
        return (
          <div
            className={className ? `math-block ${className}` : 'math-block'}
            dangerouslySetInnerHTML={{ __html: html }}
          />
        );
      }

      const stripped = trimmed.slice(2).trim();
      if (!stripped) {
        return null;
      }
      return (
        <div className={className ? `math-block ${className}` : 'math-block'}>
          {stripped}
        </div>
      );
    }

    const html = renderKatexHtml(trimmed, true);
    if (html === null) {
      return <code className={className}>{trimmed}</code>;
    }
    return (
      <div
        className={className ? `math-block ${className}` : 'math-block'}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    );
  }

  const tokens = tokenizeMathText(text);
  const elements: React.ReactNode[] = [];
  let inlineRun: MathToken[] = [];

  const flushInlineRun = (runIdx: number) => {
    if (inlineRun.length === 0) return;
    elements.push(
      <React.Fragment key={`run-${runIdx}`}>
        {renderInlineRun(inlineRun, `run-${runIdx}`)}
      </React.Fragment>
    );
    inlineRun = [];
  };

  tokens.forEach((token, idx) => {
    if (token.type === 'display') {
      flushInlineRun(idx);
      const html = renderKatexHtml(token.value, true);
      if (html === null) {
        elements.push(<code key={`f-${idx}`}>{token.value}</code>);
      } else {
        elements.push(
          <span
            key={`d-${idx}`}
            className="math-block"
            style={{ display: 'block' }}
            dangerouslySetInnerHTML={{ __html: html }}
          />
        );
      }
      return;
    }
    inlineRun.push(token);
  });

  flushInlineRun(tokens.length);

  return <span className={className}>{elements}</span>;
});
