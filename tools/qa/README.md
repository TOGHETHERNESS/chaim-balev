# בדיקה אוטומטית

    python3 -m http.server 8080        # משורש ה-repo
    node tools/qa/bot.js               # כל 12 הכפולות, מחשב + iPhone
    node tools/qa/bot.js p10,p11 iphone
    node tools/qa/home.js              # דף הבית: האם כל 12 המקומות נלחצים

הבוט משחק כל כפולה עד החתימה בהקשות אמיתיות, בודק שהאלמנט שמקישים עליו באמת נמצא למעלה (לא מוסתר, לא מתחת ליד, לא מחוץ למסך),
ואוסף שגיאות קונסול ובקשות שנכשלו. דוח ב-`OUT/report.json` (ברירת מחדל: `tools/qa/shots`, לא נכנס ל-git).
