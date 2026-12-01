import MarkdownIt from 'markdown-it'
import katexMod from '@vscode/markdown-it-katex'
const katex = katexMod.default ?? katexMod
const md = new MarkdownIt({ html: true })
md.use(katex, { output: 'html', throwOnError: false })

const cases = [
  'A: $u^{\\text{cyc}} = 4.7$pp → 缺口 $-9.4\\%$',
  'B: $u^{\\text{cyc}} = 4.7$ pp → 缺口 $-9.4\\%$',
  'C: $u^{\\text{cyc}} = 4.7\\,\\text{pp}$ → 缺口 $-9.4\\%$',
  'D: 2010 年 $u = 9.5\\%$、$u^* = 4.8\\%$）走一遍',
  'E: $3$% 与 $3\\%$ 与 $3$ pp',
]
for (const c of cases) {
  const html = md.renderInline(c)
  console.log('---', c.slice(0, 2), '| 含 $ 残留:', html.includes('$'), '| 含 katex:', html.includes('katex'))
  console.log(html.replace(/<span class="katex[\s\S]*?<\/annotation>[\s\S]*?<\/span>/g, '[MATH]').slice(0, 300))
}
