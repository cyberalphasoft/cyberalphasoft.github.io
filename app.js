import {weightedMean,dateDifference,nextBirthday,todayISO} from './core.mjs';
const ar={home:'الرئيسية',tools:'الأدوات',free:'مجانية، مباشرة، للجميع',hero:'أدوات صغيرة.\nفائدة كبيرة.',intro:'أنجز مهامك اليومية بسهولة من هاتفك أو حاسوبك، دون تسجيل أو تثبيت برامج.',discover:'استكشف الأدوات',alltools:'اختر أداة',subtitle:'كل ما تحتاجه، في مكان واحد.',count:'3 أدوات متاحة',admin:'إدارة ووثائق',education:'تعليم',daily:'أدوات يومية',letter:'مولد الطلبات الخطية',letterDesc:'أنشئ طلباً إدارياً منسقاً بالعربية أو الفرنسية، واحفظه بصيغة PDF.',grades:'حاسبة المعدلات',gradesDesc:'أدخل علامات المواد ومعاملاتها لحساب معدلك الموزون على 20.',age:'حاسبة العمر',ageDesc:'احسب عمرك بالسنوات والأشهر والأيام، أو المدة بين تاريخين.',open:'فتح الأداة',privacy:'خصوصيتك محفوظة',privacyDesc:'تعمل الأدوات داخل متصفحك. لا نرسل البيانات التي تدخلها إلى خادم.',footer:'خدمات رقمية للجميع',back:'جميع الأدوات',info:'معلومات الطلب',docLang:'لغة الوثيقة',type:'نوع الطلب',job:'طلب عمل',leave:'طلب عطلة',resign:'طلب استقالة',cert:'طلب شهادة عمل',custom:'طلب آخر',name:'الاسم واللقب',address:'العنوان (اختياري)',phone:'الهاتف (اختياري)',recipient:'المُرسل إليه / المؤسسة',city:'المدينة',date:'التاريخ',subject:'الموضوع',body:'مضمون الطلب (قابل للتعديل)',preview:'معاينة الوثيقة',copy:'نسخ النص',print:'طباعة / حفظ PDF',printNote:'اختر «حفظ بصيغة PDF» من نافذة الطباعة إذا كان متصفحك يدعم ذلك.',copied:'تم نسخ النص.',copyFailed:'تعذر النسخ التلقائي. حدد النص وانسخه يدوياً.',required:'يرجى ملء الاسم والجهة المستقبلة والمدينة والتاريخ والموضوع والمضمون.',input:'إدخال العلامات',subjectName:'المادة',mark:'العلامة /20',coef:'المعامل',add:'إضافة مادة',reset:'مسح',calc:'احسب',result:'المعدل الموزون',gradeNote:'حساب عام قابل للتخصيص. أدخل العلامة النهائية لكل مادة والمعامل المناسب لمستواك الدراسي؛ لا يطبق قواعد رسمية خاصة بأي شعبة.',gradeErr:'أدخل علامة بين 0 و20 ومعاملاً أكبر من صفر لكل مادة.',birth:'تاريخ الميلاد / البداية',refDate:'تاريخ الحساب / النهاية',dateNote:'اختر تاريخ البداية والنهاية لحساب المدة بدقة. يُحسب 29 فبراير في السنة غير الكبيسة في 28 فبراير.',years:'سنوات',months:'أشهر',days:'أيام',total:'إجمالي الأيام',next:'الأيام حتى عيد الميلاد القادم',ageErr:'أدخل تاريخين صحيحين، على ألا تكون البداية بعد النهاية.',dateResult:'المدة المحسوبة',remove:'حذف المادة',docDetails:'نموذج قابل للتعديل حسب الجهة والغرض.',empty:'لم يتم الحساب بعد'};
const fr={home:'Accueil',tools:'Outils',free:'Gratuit, simple et accessible',hero:'Petits outils.\nGrands services.',intro:'Simplifiez vos tâches quotidiennes sur téléphone ou ordinateur, sans inscription ni installation.',discover:'Découvrir les outils',alltools:'Choisir un outil',subtitle:'Tout ce dont vous avez besoin, au même endroit.',count:'3 outils disponibles',admin:'Administration',education:'Éducation',daily:'Vie quotidienne',letter:'Générateur de demandes',letterDesc:'Créez une demande administrative en arabe ou en français et enregistrez-la en PDF.',grades:'Calcul de moyenne',gradesDesc:'Saisissez les notes et coefficients pour calculer une moyenne pondérée sur 20.',age:'Calculateur d’âge',ageDesc:'Calculez votre âge en années, mois et jours ou la durée entre deux dates.',open:'Ouvrir l’outil',privacy:'Vos données restent privées',privacyDesc:'Les outils fonctionnent dans votre navigateur. Les données saisies ne sont pas envoyées à un serveur.',footer:'Services numériques pour tous',back:'Tous les outils',info:'Informations de la demande',docLang:'Langue du document',type:'Type de demande',job:'Demande d’emploi',leave:'Demande de congé',resign:'Lettre de démission',cert:'Demande de certificat de travail',custom:'Autre demande',name:'Nom et prénom',address:'Adresse (facultatif)',phone:'Téléphone (facultatif)',recipient:'Destinataire / organisme',city:'Ville',date:'Date',subject:'Objet',body:'Contenu (modifiable)',preview:'Aperçu du document',copy:'Copier le texte',print:'Imprimer / Enregistrer en PDF',printNote:'Sélectionnez « Enregistrer en PDF » dans la fenêtre d’impression si votre navigateur le permet.',copied:'Texte copié.',copyFailed:'Copie automatique indisponible. Sélectionnez et copiez le texte manuellement.',required:'Renseignez le nom, le destinataire, la ville, la date, l’objet et le contenu.',input:'Saisie des notes',subjectName:'Matière',mark:'Note /20',coef:'Coef.',add:'Ajouter une matière',reset:'Effacer',calc:'Calculer',result:'Moyenne pondérée',gradeNote:'Calcul générique personnalisable. Saisissez la note finale et le coefficient de chaque matière; aucune règle spécifique à une filière n’est appliquée.',gradeErr:'Entrez une note entre 0 et 20 et un coefficient supérieur à zéro pour chaque matière.',birth:'Date de naissance / début',refDate:'Date de calcul / fin',dateNote:'Choisissez une date de début et de fin. Le 29 février est ramené au 28 février lors des années non bissextiles.',years:'Années',months:'Mois',days:'Jours',total:'Total de jours',next:'Jours avant le prochain anniversaire',ageErr:'Entrez deux dates valides, la date de début devant précéder ou égaler la fin.',dateResult:'Durée calculée',remove:'Supprimer la matière',docDetails:'Modèle à adapter au destinataire et à votre situation.',empty:'Aucun calcul pour le moment'};
let lang='ar';try{const saved=localStorage.getItem('alpha-lang');if(['ar','fr'].includes(saved))lang=saved}catch{}
const t=k=>(lang==='ar'?ar:fr)[k]??k;
const $=id=>document.getElementById(id);
const templates={
 ar:{
 job:['طلب عمل','يشرفني أن أتقدم إلى سيادتكم بهذا الطلب راجياً منكم دراسة إمكانية توظيفي ضمن مؤسستكم. أحيطكم علماً أنني أمتلك المؤهلات التي أود توظيفها لخدمة مؤسستكم، وأنا مستعد لتقديم الوثائق المطلوبة.'],
 leave:['طلب عطلة','يشرفني أن أطلب من سيادتكم الموافقة على منحي عطلة خلال الفترة من [تاريخ البداية] إلى [تاريخ النهاية]، وذلك لأسباب شخصية.'],
 resign:['طلب استقالة','يشرفني أن أتقدم إلى سيادتكم بطلب الاستقالة من منصبي ابتداءً من [التاريخ]. ألتمس منكم دراسة طلبي واتخاذ الإجراءات المناسبة، وفق الأحكام المعمول بها.'],
 cert:['طلب شهادة عمل','يشرفني أن أتقدم إلى سيادتكم بطلب تسليمي شهادة عمل تثبت فترة عملي بمؤسستكم، وذلك لاستخدامها في الإجراءات الإدارية اللازمة.'],
 custom:['طلب إداري','يشرفني أن أتقدم إلى سيادتكم بهذا الطلب المتعلق بـ [موضوع الطلب]. يرجى التكرم بدراسة طلبي.']},
 fr:{
 job:['Demande d’emploi','J’ai l’honneur de vous soumettre ma candidature pour un poste au sein de votre organisme. Je souhaite mettre mes compétences à votre service et reste à votre disposition pour fournir les pièces nécessaires.'],
 leave:['Demande de congé','Je sollicite votre accord pour bénéficier d’un congé du [date de début] au [date de fin], pour des raisons personnelles.'],
 resign:['Demande de démission','J’ai l’honneur de vous présenter ma demande de démission de mon poste à compter du [date]. Je vous prie de bien vouloir examiner ma demande conformément aux dispositions applicables.'],
 cert:['Demande de certificat de travail','Je sollicite la délivrance d’un certificat de travail attestant ma période d’activité au sein de votre organisme, afin de compléter mes démarches administratives.'],
 custom:['Demande administrative','J’ai l’honneur de vous soumettre la présente demande concernant [objet de la demande]. Je vous prie de bien vouloir l’examiner.']}
};
let letter={docLang:lang,type:'job',name:'',address:'',phone:'',recipient:'',city:'',date:todayISO(),subject:templates[lang].job[0],body:templates[lang].job[1]};
let gradeRows=[{name:'',mark:'',coef:'1'},{name:'',mark:'',coef:'1'},{name:'',mark:'',coef:'1'}];
let gradeValue=null,ageData={birth:'',refDate:todayISO()},ageValue=null;
function labelFor(id,key,control,wide=false){return '<div class="field '+(wide?'wide':'')+'"><label for="'+id+'">'+t(key)+'</label>'+control+'</div>'}
function field(id,key,type='text',wide=false){return labelFor(id,key,'<input id="'+id+'" type="'+type+'" autocomplete="off">',wide)}
function options(vals){return vals.map(v=>'<option value="'+v+'">'+t(v)+'</option>').join('')}
function head(key){return '<div class="panel-head"><h1>'+t(key)+'</h1><p>'+t(key+'Desc')+'</p></div>'}
function navigate(){
 const page=location.hash.slice(1);
 const tool=['letter','grades','age'].includes(page);
 $('home-view').hidden=tool;$('tool-view').hidden=!tool;
 if(tool){$('crumb').textContent=t(page);if(page==='letter')renderLetter();if(page==='grades')renderGrades();if(page==='age')renderAge();window.scrollTo(0,0)}
 else if(page==='tools')requestAnimationFrame(()=>$('tools').scrollIntoView({block:'start'}));
 else window.scrollTo(0,0);
}
function applyLang(){
 document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr';
 $('lang').textContent=lang==='ar'?'FR':'العربية';
 document.querySelectorAll('[data-i]').forEach(el=>el.textContent=t(el.dataset.i));
 $('home-view').querySelector('h1').style.whiteSpace='pre-line';
 navigate();
}
$('lang').addEventListener('click',()=>{lang=lang==='ar'?'fr':'ar';try{localStorage.setItem('alpha-lang',lang)}catch{};applyLang()});
window.addEventListener('hashchange',navigate);
function letterParts(){
 const {docLang:l,name,address,phone,recipient,city,date,subject,body}=letter;
 const ar=l==='ar';
 const formattedDate=date?date.split('-').reverse().join('/'):'';
 return {
  ar, name:name||(ar?'[الاسم واللقب]':'[Nom et prénom]'), address, phone,
  phoneLabel:ar?'الهاتف: ':'Tél. : ',
  cityPrefix:city?(ar?city+' في: ':city+', le '):'',
  formattedDate,
  recipientLabel:ar?'إلى السيد(ة): ':'À l’attention de : ',
  recipient:recipient||(ar?'[الجهة المستقبلة]':'[Destinataire]'),
  subjectLabel:ar?'الموضوع: ':'Objet : ', subject,
  greeting:ar?'السلام عليكم ورحمة الله وبركاته،':'Madame, Monsieur,',
  body,closing:ar?'وتفضلوا بقبول فائق الاحترام والتقدير.':'Veuillez agréer, Madame, Monsieur, l’expression de mes salutations distinguées.',
  signatureLabel:ar?'الإمضاء':'Signature'
 };
}
function createLetterText(){
 const d=letterParts();
 const sender=[d.name,d.address,d.phone?d.phoneLabel+d.phone:''].filter(Boolean).join('\n');
 return [d.cityPrefix+d.formattedDate,sender,d.recipientLabel+d.recipient,d.subjectLabel+d.subject,d.greeting,d.body,d.closing,d.signatureLabel+'\n'+d.name].join('\n\n');
}
function updatePaper(){
 const d=letterParts(),p=$('paper');
 p.dir=d.ar?'rtl':'ltr';p.lang=letter.docLang;
 // Use text nodes to preserve user text safely, including line breaks.
 const el=(tag,cls,value)=>{const n=document.createElement(tag);n.className=cls;if(value!==undefined)n.textContent=value;return n};
 const top=el('div','letter-top');
 const sender=el('div','letter-sender');
 sender.append(el('div','letter-sender-name',d.name));
 if(d.address)sender.append(el('div','',d.address));
 if(d.phone){const phone=el('div','',d.phoneLabel);const digits=el('bdi','',d.phone);digits.dir='ltr';phone.append(digits);sender.append(phone)}
 const date=el('div','letter-date',d.cityPrefix);
 const numericDate=el('bdi','',d.formattedDate);numericDate.dir='ltr';date.append(numericDate);top.append(sender,date);
 const recipient=el('div','letter-recipient',d.recipientLabel+d.recipient);
 const subject=el('div','letter-subject',d.subjectLabel+d.subject);
 const content=el('div','letter-content');
 content.append(el('p','letter-greeting',d.greeting),el('p','letter-body',d.body),el('p','letter-closing',d.closing));
 const signature=el('div','letter-signature');
 signature.append(el('div','letter-signature-label',d.signatureLabel),el('div','letter-signature-name',d.name));
 p.replaceChildren(top,recipient,subject,content,signature);
}
function renderLetter(){
 $('panel').innerHTML=head('letter')+'<div class="panel-grid"><section class="panel editor"><h2>'+t('info')+'</h2><div class="form-grid">'+
 labelFor('docLang','docLang','<select id="docLang"><option value="ar">العربية</option><option value="fr">Français</option></select>')+
 labelFor('type','type','<select id="type">'+options(['job','leave','resign','cert','custom'])+'</select>')+
 field('name','name')+field('recipient','recipient')+field('address','address','text',true)+field('phone','phone','tel')+field('city','city')+field('date','date','date')+field('subject','subject','text',true)+labelFor('body','body','<textarea id="body" rows="5"></textarea>',true)+'</div><p class="notice">'+t('docDetails')+'</p><div class="status" id="letterStatus" role="status"></div></section><section class="panel preview"><h2 class="preview-head">'+t('preview')+'</h2><div id="paper" class="paper"></div><div class="action-row"><button id="print" class="button primary">'+t('print')+'</button><button id="copy" class="button secondary">'+t('copy')+'</button></div><p class="print-note">'+t('printNote')+'</p></section></div>';
 for(const k of Object.keys(letter)){$(k).value=letter[k];$(k).addEventListener('input',()=>{letter[k]=$(k).value;if(k==='type'||k==='docLang'){[letter.subject,letter.body]=templates[letter.docLang][letter.type];$('subject').value=letter.subject;$('body').value=letter.body;}$('subject').dir=$('body').dir=letter.docLang==='ar'?'rtl':'ltr';$('letterStatus').textContent='';updatePaper()})}
 $('subject').dir=$('body').dir=letter.docLang==='ar'?'rtl':'ltr';updatePaper();
 function valid(){if(['name','recipient','city','date','subject','body'].some(k=>!letter[k].trim())){$('letterStatus').textContent=t('required');return false}return true}
 $('print').onclick=()=>{if(valid())window.print()};
 $('copy').onclick=async()=>{if(!valid())return;try{await navigator.clipboard.writeText(createLetterText());$('letterStatus').textContent=t('copied')}catch{$('letterStatus').textContent=t('copyFailed')}};
}
function renderGrades(){
 $('panel').innerHTML=head('grades')+'<div class="panel-grid"><section class="panel"><h2>'+t('input')+'</h2><p class="notice">'+t('gradeNote')+'</p><table class="grades-table"><thead><tr><th>'+t('subjectName')+'</th><th>'+t('mark')+'</th><th>'+t('coef')+'</th><th></th></tr></thead><tbody id="gradeBody"></tbody></table><div class="action-row"><button id="add" class="button secondary">'+t('add')+'</button><button id="calc" class="button primary">'+t('calc')+'</button><button id="reset" class="button secondary">'+t('reset')+'</button></div><div id="gradeStatus" class="status" role="status"></div></section><section class="panel"><div class="result-card" aria-live="polite"><span>'+t('result')+'</span><strong class="result-number" id="gradeResult"></strong><div id="gradeHint" class="notice"></div></div></section></div>';
 function show(){const b=$('gradeBody');b.replaceChildren();gradeRows.forEach((row,i)=>{
 const tr=document.createElement('tr');['name','mark','coef'].forEach(k=>{const td=document.createElement('td'),input=document.createElement('input');input.value=row[k];input.type=k==='name'?'text':'number';input.placeholder=k==='name'?t('subjectName')+' '+(i+1):k==='mark'?'0–20':'1';input.setAttribute('aria-label',t(k==='name'?'subjectName':k)+' '+(i+1));if(k!=='name'){input.min=k==='mark'?'0':'0.000001';input.step='any';if(k==='mark')input.max='20'}input.oninput=()=>{row[k]=input.value;gradeValue=null;result();$('gradeStatus').textContent=''};td.append(input);tr.append(td)});let td=document.createElement('td'),btn=document.createElement('button');btn.className='remove';btn.textContent='×';btn.setAttribute('aria-label',t('remove'));btn.disabled=gradeRows.length===1;btn.onclick=()=>{gradeRows.splice(i,1);gradeValue=null;show();result()};td.append(btn);tr.append(td);b.append(tr)})}
 function result(){$('gradeResult').textContent=gradeValue===null?'—':gradeValue.toFixed(2)+' / 20';$('gradeHint').textContent=gradeValue===null?t('empty'):''}
 $('add').onclick=()=>{gradeRows.push({name:'',mark:'',coef:'1'});gradeValue=null;show();result();$('gradeBody').lastElementChild.querySelector('input').focus()};
 $('reset').onclick=()=>{gradeRows=[{name:'',mark:'',coef:'1'}];gradeValue=null;$('gradeStatus').textContent='';show();result()};
 $('calc').onclick=()=>{try{gradeValue=weightedMean(gradeRows);$('gradeStatus').textContent=''}catch{gradeValue=null;$('gradeStatus').textContent=t('gradeErr')}result()};
 show();result();
}
function renderAge(){
 $('panel').innerHTML=head('age')+'<div class="panel-grid"><section class="panel"><h2>'+(lang==='ar'?'إدخال التواريخ':'Saisie des dates')+'</h2><div class="form-grid">'+field('birth','birth','date',true)+field('refDate','refDate','date',true)+'</div><p class="notice">'+t('dateNote')+'</p><div class="action-row"><button id="calcAge" class="button primary">'+t('calc')+'</button><button id="resetAge" class="button secondary">'+t('reset')+'</button></div><div class="status" id="ageStatus" role="status"></div></section><section class="panel"><div class="result-card"><span>'+t('dateResult')+'</span><div class="age-results">'+['years','months','days'].map(k=>'<div class="age-part"><strong id="'+k+'">—</strong><span>'+t(k)+'</span></div>').join('')+'</div></div><div class="details" aria-live="polite"><div class="detail-line"><span>'+t('total')+'</span><strong id="totalDays">—</strong></div><div class="detail-line"><span>'+t('next')+'</span><strong id="nextDays">—</strong></div></div></section></div>';
 function result(){for(const k of ['years','months','days','totalDays','nextDays'])$(k).textContent=ageValue===null?'—':String(ageValue[k])}
 for(const k of ['birth','refDate']){$(k).value=ageData[k];$(k).oninput=()=>{ageData[k]=$(k).value;ageValue=null;result();$('ageStatus').textContent=''}}
 $('calcAge').onclick=()=>{try{ageValue={...dateDifference(ageData.birth,ageData.refDate),nextDays:nextBirthday(ageData.birth,ageData.refDate)};$('ageStatus').textContent=''}catch{ageValue=null;$('ageStatus').textContent=t('ageErr')}result()};
 $('resetAge').onclick=()=>{ageData={birth:'',refDate:todayISO()};ageValue=null;renderAge()};result();
}
applyLang();
