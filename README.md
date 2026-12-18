link: https://crop-price-forcasting-ut5w-78kr1ee57-mishraujjawal683-7414.vercel.app/
# Crop Price Forecasting

## Deploy (Vercel)
1. Is folder ko Vercel par deploy karein (index.html + api/mandi.js).
2. Project > Settings > Environment Variables: naam `DATA_GOV_API_KEY`, value aapki key.
3. Redeploy karein (key add karne ke baad zaroori).
4. Test: https://aapki-site.vercel.app/api/mandi?crop=potato  (JSON mein sirf Uttar Pradesh ke `records` aane chahiye)

Local: `npm i -g vercel`, `.env.example` ko `.env.local` banakar key daalein, phir `vercel dev`.
Key kabhi index.html ya GitHub mein na daalein.
