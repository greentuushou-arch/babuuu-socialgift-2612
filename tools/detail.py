import re,json,sys,time,os,urllib.request
d=os.path.dirname(os.path.abspath(sys.argv[0]))
ids=json.load(open(os.path.join(d,'ids.json')))
outp=os.path.join(d,'items.json')
res=json.load(open(outp)) if os.path.exists(outp) else {}
for i in ids:
  if i in res: continue
  for t in range(4):
    try:
      raw=urllib.request.urlopen(urllib.request.Request('https://item.rakuten.co.jp/babuuu/%s/'%i,headers={'User-Agent':'Mozilla/5.0'}),timeout=30).read()
      break
    except Exception as e:
      time.sleep(5);raw=None
  if not raw: continue
  for enc in ('euc-jp','shift_jis','utf-8'):
    try: h=raw.decode(enc);break
    except: pass
  else: h=raw.decode('utf-8','ignore')
  g=lambda p:(re.search(p,h) or [None,None])[1]
  res[i]=dict(name=g(r'<meta property="og:title" content="(.*?)"'),price=g(r'"taxIncludedPrice":(\d+)'),social=g(r'"isSocialGift":(true|false)'),
    rev=g(r'"reviewCount":(\d+)') or g(r'"summaryReviewCount":(\d+)'),avg=g(r'"reviewAverage":([\d.]+)'),img=g(r'<meta property="og:image" content="(.*?)"'))
  json.dump(res,open(outp,'w'),ensure_ascii=False)
  print(i,res[i]['price'],res[i]['social'],res[i]['rev'],(res[i]['name'] or '')[:40],flush=True)
  time.sleep(1)
