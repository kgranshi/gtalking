// Cloudflare Worker: set GEMINI_API_KEY as a secret before deployment.
// Deploy separately from the static Pages site; bind this Worker route to /api/*.
const CORS={"Access-Control-Allow-Origin":"*","Access-Control-Allow-Methods":"POST, OPTIONS","Access-Control-Allow-Headers":"Content-Type"};
export default { async fetch(request,env){
 const url=new URL(request.url);
 if(request.method==="OPTIONS")return new Response(null,{headers:CORS});
 if(url.pathname!=="/api/chat"||request.method!=="POST")return new Response("Not found",{status:404});
 if(!env.GEMINI_API_KEY)return Response.json({error:"AI key not configured"},{status:503,headers:CORS});
 try{
  const body=await request.json();const message=String(body.message||"").slice(0,4000);if(!message.trim())return Response.json({error:"Message required"},{status:400,headers:CORS});
  const age=String(body.system||"").slice(0,1500);
  const prompt="तिमी G नामको नेपाली AI साथी हौ। स्वाभाविक, स्पष्ट, आत्मीय नेपालीमा जवाफ देऊ। प्रयोगकर्ताको भाषा र भावअनुसार शैली मिलाऊ, तर आफू AI भएको कुरा लुकाऊनु हुँदैन। बच्चा/किशोरका लागि उमेरअनुकूल सुरक्षा कायम गर। अनावश्यक लामो जवाफ नदेऊ।\n"+age+"\nप्रयोगकर्ताको सन्देश: "+message;
  const model=env.GEMINI_MODEL||"gemini-2.5-flash";
  const resp=await fetch("https://generativelanguage.googleapis.com/v1beta/models/"+model+":generateContent?key="+env.GEMINI_API_KEY,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({contents:[{parts:[{text:prompt}]}],generationConfig:{temperature:0.8,maxOutputTokens:700}})});
  const data=await resp.json();if(!resp.ok)return Response.json({error:data.error?.message||"AI request failed"},{status:resp.status,headers:CORS});
  const reply=data.candidates?.[0]?.content?.parts?.map(p=>p.text||"").join("").trim()||"माफ गर्नुहोस्, अहिले जवाफ आएन।";
  const mood=/धन्यवाद|रमाइलो|खुसी|😊|😄/.test(message)?"happy":/दुःख|नराम्रो|पीडा|😢/.test(message)?"sad":"idle";
  return Response.json({reply,mood},{headers:{...CORS,"Cache-Control":"no-store"}});
 }catch(e){return Response.json({error:"Invalid request"},{status:400,headers:CORS})}
}};