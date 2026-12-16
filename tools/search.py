import re,json,sys,time,urllib.request,urllib.parse
out=[]
seen=set()
for kw in sys.argv[1:]:
  for p in (1,2,3):
    u="https://search.rakuten.co.jp/search/mall/"+urllib.parse.quote(kw)+"/?sid=422856&gift=50&s=2&p=%d"%p if kw!='-' else "https://search.rakuten.co.jp/search/mall/-/?sid=422856&gift=50&s=2&p=%d"%p
    try:
      h=urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'Mozilla/5.0'}),timeout=30).read().decode('utf-8','ignore')
    except Exception as e:
      print('ERR',u,e,file=sys.stderr);break
    items=re.findall(r'item\.rakuten\.co\.jp/babuuu/([^/"?]+)/',h)
    titles=re.findall(r'"itemName":"(.*?)","',h)
    m=re.search(r'"items":(\[.*?\])\s*,\s*"',h)
    n=0
    for it in dict.fromkeys(items):
      if it in seen: continue
      seen.add(it);out.append(it);n+=1
    print(kw,p,n,file=sys.stderr)
    if n==0:break
    time.sleep(1)
json.dump(out,open(sys.argv[0].replace('search.py','ids.json'),'w'))
print(len(out))
