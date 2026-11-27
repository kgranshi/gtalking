# G Talking — नेपाली AI साथी

G Talking को पहिलो mobile-friendly web prototype। G रोबोटमा idle/listening/thinking/speaking/happy/sad animation states छन्। नेपाली voice input browser को SpeechRecognition मा निर्भर हुन्छ; नेपाली voice output device/browser मा उपलब्ध Nepali voice मा निर्भर हुन्छ।

## Files
- index.html, style.css, app.js: static web app
- worker.js: Gemini API proxy (API key browser मा खुल्दैन)

## Run the web app
Static files Cloudflare Pages मा deploy गर्नुहोस्। Worker लाई छुट्टै deploy गरी /api/* route वा Pages Function proxy जोड्नुहोस्। Worker environment मा secret GEMINI_API_KEY राख्नुहोस्। Optional variable GEMINI_MODEL (default gemini-2.5-flash) हो।

महत्त्वपूर्ण: अहिले यो prototype हो। Login, rate limiting, database chat history, privacy/consent, admin dashboard, वास्तविक lip-sync/3D avatar, robust child/teen safeguards र production security थप्न बाँकी छन्। सार्वजनिक रूपमा खोल्नुअघि authentication वा per-IP/user rate limits र खर्च नियन्त्रण अनिवार्य रूपमा थप्नुहोस्। CORS लाई आफ्नै domain मा सीमित गर्नुहोस्। Browser speech support/voice availability Android/browser अनुसार फरक हुन सक्छ; त्यसैले निःशुल्क नेपाली आवाजको गुणस्तर र API quota वास्तविक उपकरणमा परीक्षण गर्नुहोस्।

## Age-aware behavior
उमेर समूह प्रयोगकर्ताले आफैँ छान्छ। यो स्व-घोषित समूह हो, उमेर प्रमाणित गर्ने प्रणाली होइन। बच्चा/किशोरका लागि prompt-based safeguards मात्र प्रारम्भिक तह हुन्; सार्वजनिक प्रयोग अघि थप सुरक्षा र moderation आवश्यक छ.

## Free-tier note
Free tiers and quotas can change and are not unlimited. Do not promise unlimited usage. Monitor provider quota and return a friendly limit message when exhausted.
