from pathlib import Path
import json,csv,re,base64,zipfile,xml.etree.ElementTree as ET
from html.parser import HTMLParser
root=Path(__file__).resolve().parent.parent
name='Kimi使用说明黑皮书'
def read(n):return (root/n).read_text(encoding='utf-8-sig')
def rows(n):return list(csv.DictReader(read('practice/'+n).splitlines()))
html=read('index.html')
assert html==read(name+'.html')
book=json.loads(read('book.json'))
manifest=json.loads(read('manifest.json'))
md=read(name+'.md')
assert len(book['chapters'])==manifest['chapters']==20
assert manifest['coverIcon']=='assets/brand.svg'
icon=(root/manifest['coverIcon']).read_bytes()
assert base64.b64encode(icon).decode() in html and 'assets/brand.svg' in md
assert manifest['figures']==20 and manifest['prompts']==html.count('class="prompt"')
assert '<!--FIG-->' not in html+md and '/Users/' not in html+md
assert not re.search(r'(?:src|href)="(?:file:|assets/|practice/)',html)
class Parser(HTMLParser):
 def __init__(self):
  super().__init__();self.ids=set();self.local=[];self.downloads=[];self.urls=set()
 def handle_starttag(self,tag,attrs):
  kv=dict(attrs)
  if 'id' in kv:
   assert kv['id'] not in self.ids
   self.ids.add(kv['id'])
  if tag!='a':return
  u=kv.get('href','')
  if u.startswith('#'):self.local.append(u[1:])
  assert not u.startswith('http:'),u
  if u.startswith('https://'):self.urls.add(u)
  if 'download' in kv:
   f=kv['download']
   p=root/'可编辑稿与配图.zip' if f.endswith('.zip') else root/('examples' if f in ('审片资料核对单.md','screening-planner.html') else 'practice')/f
   assert base64.b64decode(u.split(',',1)[1],validate=True)==p.read_bytes()
   self.downloads.append(f)
parser=Parser();parser.feed(html)
assert not set(parser.local)-parser.ids
assert len(set(parser.downloads))==7
assert parser.urls==set(json.loads(read('sources.json'))['urls'])
for i,c in enumerate(book['chapters'],1):
 s=read('chapters/'+c['file'])
 assert s.count('<!--FIG-->')==1 and s.count('## 官方参考')==1 and '```text' in s
 assert s.count('```')==2*s.count('```text')
 assert s.count('```text')==(2 if 6<=i<=8 else 1)
 assert c['title'] in html and c['title'] in md and 'task-'+str(i) in parser.ids
 ET.parse(root/f'assets/guide-{i:02}.svg')
for path in re.findall(r'\]\(((?:assets|practice|examples)/[^)]+)\)',md):assert (root/path).is_file(),path
with zipfile.ZipFile(root/'可编辑稿与配图.zip') as z:
 assert z.testzip() is None and len(z.namelist())==28
 assert all(z.read(n)==(root/n).read_bytes() for n in z.namelist())
assert manifest['prompts']==23 and 'class="prompt example"' not in html
assert all(s in read('practice/06-影片资料.txt') for s in ['13 分 10 秒','12 分 40 秒','林芮','尚无获奖和首映证明','敲三下扳手'])
def check_time(r):
 minutes,seconds=int(r['分钟']),int(r['秒'])
 if not (0<=seconds<60 and 0<minutes*60+seconds<=180*60 and minutes>=0):raise ValueError('无效片长')
 return minutes*60+seconds
data=rows('07-放映顺序.csv')
assert [int(r['顺序']) for r in data]==[1,2,3]
assert [r['片名'] for r in data]==['桥下的回声','末班船','屋顶的信']
durations=list(map(check_time,data))
assert durations==[760,995,590] and sum(durations)==2345
fixed=300+sum(durations)+90*(len(data)-1)
assert fixed+15*60-3600==125 and 3600-fixed==12*60+55
for invalid in [('-1','40'),('1','60'),('0','0'),('1','-1'),('180','1'),('','5'),('0.5','0')]:
 try:check_time(dict(zip(['分钟','秒'],invalid)))
 except ValueError:pass
 else:raise AssertionError('未拒绝错误时间')
assert read('assets/guide-08.svg')==read('assets/poster.svg')
assert (root/'practice/08-海报校样.png').read_bytes()[:8]==bytes.fromhex('89504e470d0a1a0a')
labels=[e.text for e in ET.parse(root/'assets/poster.svg').iter('{http://www.w3.org/2000/svg}text')]
assert labels[2:]==['小厅 B','18:40 入场','19:00 开始','01','《桥下的回声》','13:10','02','《末班船》','16:35','03','《屋顶的风》','09:50']
assert all(x in read('practice/答案与复算.md') for x in ['小厅 A','19:47:05','12 分 55 秒','《屋顶的信》','12:40'])
print('已核对章节、内嵌下载、配图、练习、示例与可编辑包',len(parser.urls),'个来源链接')
