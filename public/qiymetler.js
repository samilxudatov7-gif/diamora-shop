// =====================================================================
//  DIAMORA SHOP — QİYMƏTLƏR VƏ NÖMRƏLƏR
//  Qiymət dəyişmək üçün yalnız bu faylı düzəldin.
//    p = satış qiyməti (₼)      o = köhnə qiymət (üstündən xətt; yoxdursa yazmayın)
//    r = kiçik nişan ("Populyar")   out:1 = "Stokda yoxdur"
//  Nöqtə ilə yazın: 7.80 (vergüllə yox).
// =====================================================================
window.DM = {
 // Sifarişləri qəbul edən WhatsApp nömrələri
 wa: [
  {n:"Samil", p:"994513087089", t:"051 308 70 89"},
  {n:"Mətin", p:"994517168701", t:"051 716 87 01"},
  {n:"Vüsal", p:"994506773426", t:"050 677 34 26"}
 ],

 // ------------------------- FREE FIRE -------------------------
 ff: [
  // Almaz
  {id:"d110", cat:"almaz", a:110, p:1.80, o:2.37, tier:1},
  {id:"d220", cat:"almaz", a:220, p:3.30, o:4.73, tier:1},
  {id:"d341", cat:"almaz", a:341, p:4.80, o:7.44, tier:2},
  {id:"d572", cat:"almaz", a:572, p:7.80, o:12.66, r:"Populyar", tier:3},
  {id:"d1166", cat:"almaz", a:1166, p:14.00, o:26.58, tier:4},
  {id:"d2398", cat:"almaz", a:2398, p:28.00, o:55.00, r:"Ən sərfəli", tier:5},
  {id:"d6160", cat:"almaz", a:6160, p:87.00, o:151.80, tier:6},
  // Random paketlər (f = içindən çıxa bilənlər)
  {id:"rnd1", cat:"rnd", n:"Random 110–2398 almaz", p:4.50, r:"Endirimli", tier:5,
   f:["110 almaz","341 almaz","572 almaz","1166 almaz","2398 almaz"]},
  {id:"rnd2", cat:"rnd", n:"Random Abonelik", p:7.00, k:"?",
   f:["Həftəlik","2 × Həftəlik","Aylıq","2 × Aylıq"]},
  // Üzvlük
  {id:"wl", cat:"uzv", n:"Həftəlik Lite", k:"7", al:90, p:0.79, o:1.13},
  {id:"wk", cat:"uzv", n:"Həftəlik Üzvlük", k:"7", al:450, p:2.89, o:4.93},
  {id:"mo", cat:"uzv", n:"Aylıq Üzvlük", k:"30", al:2600, p:10.99, o:20.00, r:"Top seçim"},
  // Evo Access
  {id:"e3", cat:"evo", n:"Evo Access 3 gün", k:"3D", p:1.00, o:1.39},
  {id:"e7", cat:"evo", n:"Evo Access 7 gün", k:"7D", p:1.51, o:2.22},
  {id:"e30", cat:"evo", n:"Evo Access 30 gün", k:"30D", p:4.44, o:7.16},
  // Səviyyə paketləri
  {id:"lv0", cat:"lv", n:"Yeni Başlayan", k:"NEW", p:0.45, o:0.64},
  {id:"lv6", cat:"lv", n:"Səviyyə 6", k:"6", p:0.61, o:0.87},
  {id:"lv10", cat:"lv", n:"Səviyyə 10", k:"10", p:1.10, o:1.62},
  {id:"lv15", cat:"lv", n:"Səviyyə 15", k:"15", p:1.10, o:1.62},
  {id:"lv20", cat:"lv", n:"Səviyyə 20", k:"20", p:1.10, o:1.62},
  {id:"lv25", cat:"lv", n:"Səviyyə 25", k:"25", p:1.10, o:1.62},
  {id:"lv30", cat:"lv", n:"Səviyyə 30", k:"30", p:1.58, o:2.43},
 ],

 // Headshot ayarı (Free Fire səhifəsində)
 hs: [
  {id:"hsN_pay", t:"ORTA", n:"Orta", lv:1, p:2, o:4, s:"Həssaslıq + düymə yerləşimi",
   f:["Telefonuna uyğun həssaslıq (sensitivity) ayarı","Düymə yerləşimi (HUD) tövsiyəsi","Adminlərdən WhatsApp dəstəyi"]},
  {id:"hsH_pay", t:"YÜKSƏK", n:"Yüksək", lv:2, p:5, o:7, s:"Fərdi ayar + canlı yoxlama", r:"Ən güclü",
   f:["Fərdi həssaslıq — telefonun və oyun tərzinə görə","Fərdi HUD düzülüşü","Qrafika və FPS optimallaşdırması","Headshot məşq planı","Admin ilə canlı yoxlama oyunu","1 həftə pulsuz düzəliş"]}
 ],

 // ------------------------ PUBG MOBILE ------------------------
 // Bazar qiymətlərinə görə yazılıb — FazerCards-dakı dəqiq qiymətə baxıb təsdiqləyin.
 pubg: [
  {id:"uc60",   cat:"uc", a:60,   p:1.69,   tier:1},
  {id:"uc325",  cat:"uc", a:325,  p:8.29,   tier:2},
  {id:"uc660",  cat:"uc", a:660,  p:16.39,  tier:3},
  {id:"uc1800", cat:"uc", a:1800, p:41.49,  tier:4},
  {id:"uc3850", cat:"uc", a:3850, p:82.49,  tier:5},
  {id:"uc8100", cat:"uc", a:8100, p:161.99, tier:6}
 ]
};
