#!/usr/bin/env python3
"""יוצר את עמודי pNN.html: מעטפת קבועה שטוענת את המנוע ואת קובץ המשחק assets/games/pNN.js."""
import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TITLES={2:'שער העיר',3:'תחנת האוטובוס',4:'הגלגל הענק',6:'גן הסבלנות',7:'שוק העיר',8:'המסעדה',9:'תחנת השידור',10:'המגדלור',11:'גשר הסליחה',12:'כיכר המסדר'}
T='''<!DOCTYPE html>
<html lang="he" dir="rtl"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="robots" content="noindex"><meta name="theme-color" content="#2f7d5c">
<title>חיים בלב · {t}</title>
<link rel="preload" href="fonts/skf-oliver.otf" as="font" type="font/otf" crossorigin><link rel="stylesheet" href="assets/core/city.css">{css}
<script>if(location.protocol==='http:'&&location.hostname==='chaimbalev.com')location.replace('https://'+location.host+location.pathname+location.search+location.hash)</script>
</head><body>
<script src="assets/core/city.js"></script>
<script src="assets/games/p{n:02d}.js"></script>
</body></html>
'''
for n,t in TITLES.items():
    css=f'<link rel="stylesheet" href="assets/games/p{n:02d}.css">' if os.path.exists(f'{ROOT}/assets/games/p{n:02d}.css') else ''
    open(f'{ROOT}/p{n:02d}.html','w',encoding='utf-8').write(T.format(t=t,n=n,css=css))
print('ok')
