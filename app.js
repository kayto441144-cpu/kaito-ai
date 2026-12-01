const $=s=>document.querySelector(s),$$=s=>document.querySelectorAll(s);
const titles={chat:"مساحة الذكاء الاصطناعي",images:"استوديو الصور",writing:"الكتابة",coding:"البرمجة",developer:"حسابات المطور"};
function openSection(s){$$(".nav").forEach(x=>x.classList.toggle("active",x.dataset.section===s));$$(".section").forEach(x=>x.classList.toggle("active",x.id===s));$("#title").textContent=titles[s];$("#sidebar").classList.remove("open")}
$$(".nav").forEach(b=>b.addEventListener("click",()=>openSection(b.dataset.section)));
$$("[data-open]").forEach(b=>b.addEventListener("click",()=>openSection(b.dataset.open)));
$("#menu").addEventListener("click",()=>$("#sidebar").classList.toggle("open"));
$("#newChat").addEventListener("click",()=>{openSection("chat");$("#messages").innerHTML='<div class="empty-chat"><div class="mini-k">K</div><h3>محادثة جديدة</h3><p>اكتب طلبك في الأسفل للبدء.</p></div>'});

let mode="normal";

$$(".mode").forEach(b=>b.addEventListener("click",()=>{
  mode=b.dataset.mode;
  $$(".mode").forEach(x=>x.classList.toggle("active",x===b));
  $("#productFields").classList.toggle("hidden",mode!=="product");
  $("#normalUploadBox").classList.toggle("hidden",mode==="product");
  $("#imageTitle").textContent=mode==="product"?"صور المنتجات والمشاريع":"صور عادية";
  $("#imageHint").textContent=mode==="product"
    ?"ارفع صورة المنتج واضبط أسلوب الإعلان."
    :"يمكنك إنشاء صورة من وصفك أو رفع صورة من جهازك كمرجع.";
  $("#counter").textContent=mode==="product"?"20/20":"10/10";
}));

function bindPreview(input,box){
  input.addEventListener("change",()=>{
    const f=input.files[0];
    if(!f)return;

    const url=URL.createObjectURL(f);

    box.innerHTML=`
      <img src="${url}" alt="معاينة الصورة">
      <button class="outline" id="removePreview">إزالة الصورة</button>
    `;

    box.classList.remove("hidden");

    $("#removePreview").onclick=()=>{
      input.value="";
      box.innerHTML="";
      box.classList.add("hidden");
    };
  });
}

$("#normalUploadBtn").onclick=()=>$("#normalImage").click();

bindPreview(
  $("#normalImage"),
  $("#normalPreview")
);

$("#template").onclick=()=>{
  $("#imagePrompt").value=`Create ONE finished premium product advertising poster from the uploaded product photo in portrait 4:5 format (1080 × 1350 px if supported). Preserve the exact product identity, logo, shape, proportions, label artwork, colors, cap, materials and all visible details. Use reference images only for composition and visual treatment, never to invent product facts. Build an integrated commercial studio scene with a huge 1–3 word headline behind the product, the product overlapping the headline, tactile foreground elements, category-relevant props and tasteful editorial callouts. Use commercial studio lighting, realistic materials, crisp detail and coherent shadows. Do not make a generic headline-on-top layout with an ordinary product photo; redesign the composition into a premium campaign poster. Return only the finished edge-to-edge poster.`;
};

$("#send").onclick=()=>{
  const v=$("#chatInput").value.trim();
  if(!v)return;

  addBubble(v,"user");
  $("#chatInput").value="";

  setTimeout(()=>{
    addBubble(
      "الواجهة جاهزة، لكن الاتصال بالـAI الحقيقي يحتاج Backend آمن. سنربطه في المرحلة التالية.",
      "assistant"
    );
  },250);
};

$("#chatInput").addEventListener("keydown",e=>{
  if(e.key==="Enter"&&!e.shiftKey){
    e.preventDefault();
    $("#send").click();
  }
});

function addBubble(t,c){
  const d=document.createElement("div");
  d.className="bubble "+c;
  d.textContent=t;
  $("#messages").appendChild(d);
  $("#messages").scrollTop=$("#messages").scrollHeight;
}

$("#generate").onclick=()=>{
  $("#imageResult").innerHTML=`
    <div class="social muted">
      تم تجهيز الطلب. التوليد الفعلي يحتاج Backend متصل بخدمة الصور؛
      الواجهة وحدها لا تستطيع إنشاء الصورة بأمان.
    </div>
  `;
};
