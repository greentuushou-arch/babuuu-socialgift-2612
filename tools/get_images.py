import sys,os,io,time,urllib.request
from PIL import Image
L='''bgoods-00107 kd0000/default/s1/4973655200308_s1.jpg
bgoods-00108 kd0000/default/s1/4973655200407_s1.jpg
swimava-001 kd0000/default/s1/swimava_nr_s1.jpg
goods-01916 product/others4/goods-01916_s1.jpg
bgoods-00418 kd0000/default/s1/4972990175104_s1.jpg
bgoods-00283 kd0000/default/s1/4945680206259_s1.jpg
bgoods-00116 kd0000/default/s1/4945680207317_s1.jpg
bgoods-00120 kd0000/default/s1/4945680204781_s1.jpg
bgoods-00080 kd0000/default/s1/4955303003561_s1.jpg
bgoods-00127 kd0000/default/s1/4945680207348_s1.jpg
bgoods-00111 kd0000/default/s1/4945680206266_s1.jpg
bgoods-00262 kd0000/default/s1/4969220009520_s1.jpg
bgoods-00461 kd0000/default/s1/4930969225236_s1.jpg
bgoods-00047 kd0000/default/s1/191653007109_s1.jpg
bgoods-00187 kd0000/yamatoya/s1/4539066036709_s1.jpg
bgoods-00186 kd0000/yamatoya/s1/4539066036808_s1.jpg
bgoods-00208 kd0000/default/s1/4969220008042_s1.jpg
bgoods-00071 kd0000/yamatoya/s1/4539066037201_s1.jpg
bgoods-00035 kd0000/default/s1/4972990194945_s1.jpg
bgoods-00007 kd0000/default/s1/4969220010663_s1.jpg
bgoods-00316 kd0000/default/s1/0191653010765_s1.jpg
bgoods-00312 kd0000/default/s1/4969220011479_s1.jpg
bgoods-00353 kd0000/default/s1/4972990199568_s1.jpg
bgoods-00029 kd0000/default/s1/4972990197984_s1.jpg
bgoods-00247 kd0000/default/s1/4930969034128_s1.jpg
bgoods-00468 kd0000/default/s1/4972990197762_s1.jpg'''
out=sys.argv[1]
for line in L.splitlines():
  i,p=line.split()
  dst=os.path.join(out,i+'.jpg')
  if os.path.exists(dst): continue
  u='https://image.rakuten.co.jp/babuuu/cabinet/'+p
  try:
    b=urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'Mozilla/5.0'}),timeout=30).read()
    im=Image.open(io.BytesIO(b)).convert('RGB');im.thumbnail((640,640),Image.LANCZOS)
    im.save(dst,quality=82,optimize=True,progressive=True);print(i,im.size,os.path.getsize(dst)//1024,'KB')
  except Exception as e: print('ERR',i,e)
  time.sleep(.5)
