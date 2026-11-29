const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const acorn = require('acorn');
const postcss = require('postcss');
process.chdir(path.join(__dirname, '..'));
const read = p => fs.readFileSync(p, 'utf8');
const write = (p, s) => fs.writeFileSync(p, s);
// Preserve token spellings and line terminators (including ASI). No name mangling:
// the editor resolves names dynamically from markup expressions.
function compactJS(source) {
  const tokens = [];
  acorn.parse(source, {ecmaVersion:'latest', onToken:tokens, allowHashBang:true});
  let out='', end=0;
  for (const token of tokens) {
    const gap=source.slice(end,token.start);
    if (gap && out) out += /[\r\n\u2028\u2029]/.test(gap) ? '\n' : ' ';
    out += source.slice(token.start,token.end); end=token.end;
  }
  acorn.parse(out,{ecmaVersion:'latest'});
  return out;
}
function compactCSS(source) {
  const root=postcss.parse(source);
  root.walk(n=>{
    n.raws.before='';
    if(n.type==='decl') n.raws.between=':';
    if(n.type==='rule') n.raws.between='';
    if(n.nodes) n.raws.after='';
  });
  root.raws.after='';
  return root.toString();
}
const html=read('src/index.html'), js=read('src/script.js'), css=read('src/style.css');
const project=JSON.parse(read('touchdrawer-kodeWeave.json'));
const body=html.match(/<body>([\s\S]*?)<script src="src\/script\.js"><\/script>/);
if(!body) throw Error('Development HTML entry point changed');
// Preserve the existing KodeWeave-only audio-context visibility condition.
project.html=body[1].replace('class="anim-keybar" x-show="!drawingMode"', `class="anim-keybar" x-show="!drawingMode || $el.closest('.timeline-studio').classList.contains('audio-context73')"`);
project.javascript=js; project.css=css;
write('touchdrawer-kodeWeave.json',JSON.stringify(project,null,2)+'\n');
const temp='dist.tmp'; fs.rmSync(temp,{recursive:true,force:true}); fs.mkdirSync(temp,{recursive:true});
write(temp+'/script.min.js',compactJS(js));
write(temp+'/player.min.js',compactJS(read('src/player.js')));
write(temp+'/style.min.css',compactCSS(css));
const entry=html.replace('href="src/style.css"','href="dist/style.min.css"').replace('src="src/script.js"','src="dist/script.min.js"');
const hash=crypto.createHash('sha256').update(entry).update(read(temp+'/script.min.js')).update(read(temp+'/style.min.css')).update(read('manifest.json')).digest('hex').slice(0,12);
write('sw.js',read('sw.js').replace(/const CACHE = '[^']+'/,`const CACHE = 'touchdrawer-2.0.0-${hash}'`).replace('./src/style.css','./dist/style.min.css').replace('./src/script.js','./dist/script.min.js'));
fs.rmSync('dist',{recursive:true,force:true}); fs.renameSync(temp,'dist');
write('index.html',entry);
console.log('Built root application, dist/ and synchronized KodeWeave.');
