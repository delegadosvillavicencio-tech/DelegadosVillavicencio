import { CONFIG } from './config.js';

// Application seed data and persistence keys, isolated from the DOM.
export const DEMO_STATE={
 news:[{id:1,cat:'SALARIAL',title:'Actualización de la escala salarial',date:'28/08/2026',text:'Información salarial para el período vigente. Consultá el detalle y los documentos asociados.'},{id:2,cat:'REUNIÓN',title:'Reunión de Delegados',date:'27/08/2026',text:'Recordatorio de la próxima reunión y agenda de temas a tratar.'},{id:3,cat:'INFORMACIÓN',title:'Novedades de la Rama Bebidas',date:'26/08/2026',text:'Información institucional para los delegados.'}],
 claims:[{id:'RC-001',title:'Falta de iluminación en línea 1',description:'Revisar luminarias del sector.',sector:'Producción – Línea 1',priority:'Alta',status:'En gestión',owner:'32123456',history:['Presentado','En gestión']}],
 proposals:[{id:'PR-001',title:'Mejora en condiciones del comedor',description:'Mejorar variedad y horarios.',sector:'Planta',support:67,status:'En evaluación',owner:'32123456',endorsers:[],comments:[]}],
 docs:[{name:'Convenio Colectivo de Trabajo 152/91 – Rama Bebida',type:'PDF',version:'Texto ordenado',category:'Convenio',url:'https://www.fataga.com.ar/pag_web/docs/convenio_152_91_rama_bebida_TO2014.pdf'},{name:'Escala salarial Rama Bebida – Marzo 2026',type:'PDF',version:'Vigente desde 01/03/2026',category:'Escalas',url:'https://fataga.com.ar/pag_web/docs/esc_ant_rama_bebida/2026_03_bebida.pdf'},{name:'Ley 20.744 – Contrato de Trabajo',type:'PDF',version:'Texto oficial',category:'Legislación',url:'https://www.argentina.gob.ar/normativa/nacional/25552/actualizacion'},{name:'Ley 14.250 – Convenios Colectivos',type:'PDF',version:'Texto oficial',category:'Legislación',url:'https://www.argentina.gob.ar/normativa/nacional/norma-46379/actualizacion'},{name:'Ley 19.587 – Higiene y Seguridad',type:'PDF',version:'Texto oficial',category:'Legislación',url:'https://www.argentina.gob.ar/normativa/nacional/17612/texto'}],
 meetings:[{id:'ME-001',title:'Reunión de Delegados',date:'02/09/2026',time:'14:00',place:'Planta Villavicencio',status:'Confirmada'}],
 salary:{
  'Producción · Operario de Producción Interno':1404839,
  'Producción · Operario Práctico':1545323,
  'Producción · Operario Calificado':1685807,
  'Producción · Operario Múltiple':1826291,
  'Producción · Peón Clasificador':1123871,
  'Producción · Ingresante sin Formación':1176553,
  'Mantenimiento · Operario Práctico':1545323,
  'Mantenimiento · Medio oficial':1685807,
  'Mantenimiento · Oficial':1826291,
  'Mantenimiento · Oficial especializado':1966775,
  'Mantenimiento · Oficial técnico':2107259,
  'Mantenimiento · Ingresante sin Formación':1294208,
  'Administrativo · 1º Categoría':1826291,
  'Administrativo · 2º Categoría':1685807,
  'Administrativo · 3º Categoría':1545323,
  'Administrativo · 4º Categoría':1404839,
  'Administrativo · 5º Categoría - Ingresante sin Formación':1176553
},
meetingNotes:[],
profiles:{} ,
 users:[]
};
export const SALARY_PERIODS={
 'mar2026':{label:'MAR–JUL 2026',from:'01/03/2026',to:'31/07/2026',production:{
  'Operario Interno':1404839,'Operario Práctico':1545323,'Operario Calificado':1685807,'Operario Múltiple':1826291,'Peón Clasificador':1123871,'ITE.S/ Formación':1176553
 },maintenance:{
  'Operario Práctico':1545323,'Medio oficial':1685807,'Oficial':1826291,'Oficial especializado':1966775,'Oficial técnico':2107259,'Ingresante sin Formación':1294208
 }},
 'ago2026':{label:'AGO–NOV 2026',from:'01/08/2026',to:'30/11/2026',production:{
  'Operario Interno':1534917,'Operario Práctico':1688409,'Operario Calificado':1841900,'Operario Múltiple':1995392,'Peón Clasificador':1227934,'ITE.S/ Formación':1285493
 },maintenance:{
  'Operario Práctico':1688409,'Medio oficial':1841900,'Oficial':1995392,'Oficial especializado':2148884,'Oficial técnico':2302376,'Ingresante sin Formación':1414042
 }},
 'dic2026':{label:'DIC 2026',from:'01/12/2026',to:'31/12/2026',production:{
  'Operario Interno':1669815,'Operario Práctico':1836797,'Operario Calificado':2003778,'Operario Múltiple':2170760,'Peón Clasificador':1335852,'ITE.S/ Formación':1398470
 },maintenance:{
  'Operario Práctico':1836797,'Medio oficial':2003778,'Oficial':2170760,'Oficial especializado':2337741,'Oficial técnico':2504723,'Ingresante sin Formación':1538317
 }}
};
export const SALARY_PRESENTISMO={
 'mar2026':351210,'ago2026':383729,'dic2026':417454
};
export const SALARY_NONREM={
 'mar2026':420000,'ago2026':420000,'dic2026':420000
};
export const SENIORITY_PER_YEAR={'mar2026':14048.8,'ago2026':15349.2,'dic2026':16698.2};
export const DEMO_USERS=[{dni:'32123456',name:'Delegado Demo',role:'Delegado',sector:'Producción – Línea 1',active:true,pin:'123456'},{dni:'00000000',name:'Administrador Demo',role:'Administrador',sector:'Administración',active:true,pin:'admin123'},{dni:'28945678',name:'Delegada Demo',role:'Delegado',sector:'Mantenimiento',active:true,pin:'654321'}];
export const DEMO_KEY='dv_demo_state_v218'; export const LEGACY_KEYS=['dv_demo_state_v214','dv_demo_state_v213','dv_demo_state_v211','dv_demo_state_v210','dv_demo_state_v24'];

// Browser persistence adapter for the local demo; replace with Supabase calls later.
export function demoUsers(){try{return JSON.parse(localStorage.getItem('dv_demo_users_v218'))||JSON.parse(localStorage.getItem('dv_demo_users_v214'))||JSON.parse(localStorage.getItem('dv_demo_users_v210'))||DEMO_USERS.map(({pin,...u})=>u)}catch{return DEMO_USERS.map(({pin,...u})=>u)}}
export function demoPins(){try{return JSON.parse(localStorage.getItem('dv_demo_pins_v218'))||JSON.parse(localStorage.getItem('dv_demo_pins_v214'))||JSON.parse(localStorage.getItem('dv_demo_pins_v27'))||Object.fromEntries(DEMO_USERS.map(u=>[u.dni,u.pin]))}catch{return Object.fromEntries(DEMO_USERS.map(u=>[u.dni,u.pin]))}}
export function demoState(){try{let saved=JSON.parse(localStorage.getItem(DEMO_KEY));if(!saved){for(const k of LEGACY_KEYS){try{saved=JSON.parse(localStorage.getItem(k));if(saved)break}catch{}}}if(saved){saved.users=demoUsers();saved.profiles=saved.profiles||{};saved.claims=saved.claims||[];saved.proposals=saved.proposals||[];return saved}return structuredClone({...DEMO_STATE,users:demoUsers()})}catch{return JSON.parse(JSON.stringify({...DEMO_STATE,users:demoUsers()}))}}
const DB_NAME='delegados_villavicencio'; const DB_STORE='state'; const DB_ID='main';
export function idbOpen(){return new Promise((resolve,reject)=>{const r=indexedDB.open(DB_NAME,1);r.onupgradeneeded=()=>{if(!r.result.objectStoreNames.contains(DB_STORE))r.result.createObjectStore(DB_STORE)};r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error)})}
export async function idbGet(){const d=await idbOpen();return new Promise((resolve,reject)=>{const t=d.transaction(DB_STORE,'readonly');const r=t.objectStore(DB_STORE).get(DB_ID);r.onsuccess=()=>resolve(r.result||null);r.onerror=()=>reject(r.error)})}
export async function idbPut(value){const d=await idbOpen();return new Promise((resolve,reject)=>{const t=d.transaction(DB_STORE,'readwrite');t.objectStore(DB_STORE).put(value,DB_ID);t.oncomplete=()=>resolve(true);t.onerror=()=>reject(t.error)})}
export async function saveDemo(db){await idbPut(db); try{localStorage.setItem('dv_demo_users_v218',JSON.stringify(db.users||[]));localStorage.setItem('dv_demo_pins_v218',JSON.stringify(demoPins()))}catch(e){/* IndexedDB is the source of truth; avoid quota failures from localStorage */}}

const AUTH_ACCESS_KEY='dv_token';
const AUTH_REFRESH_KEY='dv_refresh_token';
let authRefreshPromise=null;

function supabaseApiKey(){return CONFIG.SUPABASE_PUBLISHABLE_KEY}
function supabaseBaseUrl(){return CONFIG.SUPABASE_URL.replace(/\/+$/,'')}
export function isSupabaseConfigured(){return Boolean(supabaseBaseUrl()&&supabaseApiKey())}

async function parseSupabaseResponse(response){
 const text=await response.text();
 let data=null;
 if(text){try{data=JSON.parse(text)}catch{throw new Error('Supabase devolvió una respuesta inválida.')}}
 if(!response.ok)throw new Error(data?.msg||data?.message||data?.error_description||data?.hint||data?.error||'No se pudo completar la operación en Supabase.');
 return data;
}

async function supabaseAuthRequest(path,{method='POST',body,token}={}){
 if(!isSupabaseConfigured())throw new Error('Supabase no está configurado.');
 const response=await fetch(`${supabaseBaseUrl()}/auth/v1/${path}`,{
  method,
  headers:{
   apikey:supabaseApiKey(),
   ...(token?{Authorization:`Bearer ${token}`}:{ }),
   ...(body===undefined?{}:{'Content-Type':'application/json'})
  },
  ...(body===undefined?{}:{body:JSON.stringify(body)})
 });
 return parseSupabaseResponse(response);
}

function saveAuthSession(session){
 if(!session?.access_token||!session?.refresh_token)throw new Error('Supabase no devolvió una sesión completa.');
 localStorage.setItem(AUTH_ACCESS_KEY,session.access_token);
 localStorage.setItem(AUTH_REFRESH_KEY,session.refresh_token);
}

export function clearAuthSession(){
 localStorage.removeItem(AUTH_ACCESS_KEY);
 localStorage.removeItem(AUTH_REFRESH_KEY);
}

export async function signOutUser(token=''){
 try{
  const activeToken=localStorage.getItem(AUTH_ACCESS_KEY)||token;
  if(isSupabaseConfigured()&&activeToken&&!activeToken.startsWith('demo-'))await supabaseAuthRequest('logout',{token:activeToken});
 }finally{
  clearAuthSession();
 }
}

function refreshAuthSession(){
 if(!authRefreshPromise){
  authRefreshPromise=(async()=>{
   const refreshToken=localStorage.getItem(AUTH_REFRESH_KEY);
   if(!refreshToken)throw new Error('La sesión venció. Iniciá sesión nuevamente.');
   const session=await supabaseAuthRequest('token?grant_type=refresh_token',{body:{refresh_token:refreshToken}});
   saveAuthSession(session);
   return session.access_token;
  })().finally(()=>{authRefreshPromise=null});
 }
 return authRefreshPromise;
}

async function supabaseRequest(path,{method='GET',body,token,refreshSession=true}={}){
 if(!isSupabaseConfigured())throw new Error('Supabase no está configurado.');
 const storedToken=localStorage.getItem(AUTH_ACCESS_KEY)||'';
 let requestToken=refreshSession&&token&&storedToken?storedToken:token;
 const send=accessToken=>fetch(`${supabaseBaseUrl()}/rest/v1/${path}`,{
  method,
  headers:{
   apikey:supabaseApiKey(),
   ...(accessToken?{Authorization:`Bearer ${accessToken}`}:{ }),
   'Content-Type':'application/json',
   ...(method==='GET'?{}:{Prefer:'return=representation'})
  },
  ...(body===undefined?{}:{body:JSON.stringify(body)})
 });
 let response=await send(requestToken);
 if(response.status===401&&refreshSession&&requestToken&&localStorage.getItem(AUTH_REFRESH_KEY)){
  const latestToken=localStorage.getItem(AUTH_ACCESS_KEY)||'';
  requestToken=latestToken&&latestToken!==requestToken?latestToken:await refreshAuthSession();
  response=await send(requestToken);
 }
 return parseSupabaseResponse(response);
}

export async function getAppState(token='',isAdmin=false){
 const saved=await idbGet().catch(()=>null);
 const state=saved||demoState();
 if(saved)state.users=demoUsers();
 if(isSupabaseConfigured()){
  const collections=[['news','news'],['meetings','meetings'],['docs','docs']];
  if(token)collections.push(['claims','claims'],['proposals','proposals'],['meetingNotes','meetingNotes'],['notifications','notifications']);
  if(token&&isAdmin)collections.push(['users','users']);
  try{
   const remote=await Promise.all(collections.map(async([key,name])=>[key,await getSupabaseCollection(name,key==='users'?'select=dni,name,role,sector,active':key==='meetings'?'select=id,title,date,time,place,status,attachments':'select=*',token)]));
   for(const [key,rows] of remote)state[key]=rows;
   delete state.syncError;
  }catch(error){
   state.syncError=error?.message||'No se pudieron cargar los datos sincronizados.';
  }
 }
 return state;
}

export async function saveAppState(state){
 await saveDemo(state);
}

export async function loginUser(dni,password){
 if(isSupabaseConfigured()){
  const cleanDni=String(dni||'').replace(/\D/g,'');
  if(!/^\d{7,8}$/.test(cleanDni))throw new Error('El DNI debe tener 7 u 8 números.');
  const email=`${cleanDni}@${CONFIG.SUPABASE_AUTH_DOMAIN}`;
  const authSession=await supabaseAuthRequest('token?grant_type=password',{body:{email,password:String(password||'')}});
  try{
   const result=await supabaseRequest(`rpc/${CONFIG.SUPABASE_RPC.login}`,{method:'POST',body:{},token:authSession.access_token,refreshSession:false});
   const payload=Array.isArray(result)?result[0]:result;
   const user=payload?.user||payload;
   if(!user?.dni)throw new Error('Respuesta de acceso inválida.');
   if(user.active===false)throw new Error('Tu cuenta está pendiente de habilitación por el Administrador/Superusuario.');
   saveAuthSession(authSession);
   return {user,token:authSession.access_token};
  }catch(error){
   try{await supabaseAuthRequest('logout',{token:authSession.access_token})}
   catch(logoutError){console.error('No se pudo cerrar la sesión pendiente de Supabase.',logoutError)}
   clearAuthSession();
   throw error;
  }
 }
 const user=demoUsers().find(item=>String(item.dni)===dni);
 if(!user||user.active===false){
  if(user)throw new Error('Tu cuenta está pendiente de habilitación por el Administrador/Superusuario.');
  throw new Error('DNI o contraseña incorrectos.');
 }
 if(demoPins()[dni]!==password)throw new Error('DNI o contraseña incorrectos.');
 return {user,token:`demo-${dni}`};
}

export async function getSessionUser(token){
 if(token.startsWith('demo-')&&!isSupabaseConfigured()){
  const dni=token.slice(5);
  const user=demoUsers().find(item=>item.dni===dni);
  if(!user||user.active===false)throw new Error('Sesión no válida.');
  return user;
 }
 if(!isSupabaseConfigured())throw new Error('Sesión no válida.');
 let accessToken=localStorage.getItem(AUTH_ACCESS_KEY)||token;
 let identity;
 try{identity=await supabaseAuthRequest('user',{method:'GET',token:accessToken})}
 catch(error){
  if(!localStorage.getItem(AUTH_REFRESH_KEY))throw new Error('Sesión no válida.');
  accessToken=await refreshAuthSession();
  identity=await supabaseAuthRequest('user',{method:'GET',token:accessToken});
 }
 if(!identity?.id)throw new Error('Sesión no válida.');
 const result=await supabaseRequest(`rpc/${CONFIG.SUPABASE_RPC.login}`,{method:'POST',body:{},token:accessToken});
 const payload=Array.isArray(result)?result[0]:result;
 const user=payload?.user||payload;
 if(!user?.dni||user.active===false)throw new Error('La cuenta está pendiente o deshabilitada.');
 return user;
}

export async function registerUser({dni,name,password,sector=''}) {
 const cleanDni=String(dni||'').replace(/\D/g,'');
 const cleanName=String(name||'').trim();
 const cleanPassword=String(password||'');
 const cleanSector=String(sector||'').trim();
 if(!/^\d{7,8}$/.test(cleanDni))throw new Error('El DNI debe tener 7 u 8 números.');
 if(cleanName.length<3||cleanName.length>100)throw new Error('Ingresá nombre y apellido (3 a 100 caracteres).');
 if(cleanPassword.length<8)throw new Error('La contraseña debe tener al menos 8 caracteres.');
 if(cleanSector.length>100)throw new Error('El sector no puede superar los 100 caracteres.');
 if(isSupabaseConfigured()){
  const email=`${cleanDni}@${CONFIG.SUPABASE_AUTH_DOMAIN}`;
  const authSession=await supabaseAuthRequest('signup',{body:{email,password:cleanPassword,data:{dni:cleanDni}}});
  if(!authSession?.access_token)throw new Error('El registro no devolvió una sesión. Desactivá la confirmación por correo en Supabase Auth: los alias @delegados.local no reciben emails.');
  let registrationCancelled=false;
  try{
   const result=await supabaseRequest(`rpc/${CONFIG.SUPABASE_RPC.register}`,{
    method:'POST',
    body:{p_dni:cleanDni,p_name:cleanName,p_sector:cleanSector||null},
    token:authSession.access_token,
    refreshSession:false
   });
   return Array.isArray(result)?result[0]:result;
  }catch(error){
   try{
    await supabaseRequest(`rpc/${CONFIG.SUPABASE_RPC.cancelRegistration}`,{method:'POST',body:{},token:authSession.access_token,refreshSession:false});
    registrationCancelled=true;
   }catch(cleanupError){console.error('No se pudo cancelar la cuenta Auth temporal después del error de registro.',cleanupError)}
   throw error;
  }finally{
   if(!registrationCancelled){
    try{await supabaseAuthRequest('logout',{token:authSession.access_token})}
    catch(error){console.error('No se pudo cerrar la sesión temporal del registro.',error)}
   }
  }
 }
 const state=await getAppState();
 state.users=state.users||demoUsers();
 if(state.users.some(user=>String(user.dni)===cleanDni))throw new Error('Ese DNI ya está registrado.');
 const user={dni:cleanDni,name:cleanName,role:'Delegado',sector:cleanSector||'Sin especificar',active:false};
 state.users.push(user);
 const pins=demoPins();
 pins[cleanDni]=cleanPassword;
 localStorage.setItem('dv_demo_users_v218',JSON.stringify(state.users));
 localStorage.setItem('dv_demo_pins_v218',JSON.stringify(pins));
 await saveDemo(state);
 return {user,message:'Registro recibido. Tu cuenta está pendiente de habilitación por la administración.'};
}

export async function createAuthorizedUser({dni,name,password,sector,role='Delegado'},state,token='') {
 state.users=state.users||[];
 const cleanDni=String(dni||'').replace(/\D/g,'');
 const cleanName=String(name||'').trim();
 const cleanPassword=String(password||'');
 const cleanSector=String(sector||'').trim();
 if(!/^\d{7,8}$/.test(cleanDni))throw new Error('El DNI debe tener 7 u 8 números.');
 if(cleanName.length<3||cleanName.length>100)throw new Error('Ingresá nombre y apellido (3 a 100 caracteres).');
 if(cleanPassword.length<8)throw new Error('La contraseña debe tener al menos 8 caracteres.');
 if(!cleanSector||cleanSector.length>100)throw new Error('Ingresá un sector válido.');
 if((state.users||[]).some(user=>String(user.dni)===cleanDni))throw new Error('Ese DNI ya existe en el padrón.');
 if(isSupabaseConfigured()){
  await registerUser({dni:cleanDni,name:cleanName,password:cleanPassword,sector:cleanSector});
  await supabaseRequest(`${CONFIG.SUPABASE_TABLES.users}?dni=eq.${encodeURIComponent(cleanDni)}`,{method:'PATCH',body:{active:true,role},token});
  const users=await getSupabaseCollection('users','select=dni,name,role,sector,active',token);
  state.users=users;
 }else{
  const user={dni:cleanDni,name:cleanName,role,sector:cleanSector,active:true};
  state.users.push(user);
  const pins=demoPins();
  pins[cleanDni]=cleanPassword;
  localStorage.setItem('dv_demo_users_v218',JSON.stringify(state.users));
  localStorage.setItem('dv_demo_pins_v218',JSON.stringify(pins));
 }
 await saveAppState(state);
 return state.users.find(user=>String(user.dni)===cleanDni);
}

export async function toggleUserActive(dni,active,state,token=''){
 if(!state?.users?.some(user=>String(user.dni)===String(dni)))throw new Error('Usuario no encontrado.');
 const user=state.users.find(item=>String(item.dni)===String(dni));
 if(isSupabaseConfigured())await supabaseRequest(`${CONFIG.SUPABASE_TABLES.users}?dni=eq.${encodeURIComponent(dni)}`,{method:'PATCH',body:{active:Boolean(active)},token});
 user.active=Boolean(active);
 await saveAppState(state);
 return user;
}

export function getNews(state){return state?.news||[]}
export function getClaims(state){return state?.claims||[]}
export function getProposals(state){return state?.proposals||[]}
export function getMeetings(state){return state?.meetings||[]}
export function getMeetingNotes(state){return state?.meetingNotes||[]}
export function getDocs(state){return state?.docs||[]}
export function getSalaryPeriods(){return SALARY_PERIODS}
export function getNotifications(state){return state?.notifications||[]}

export async function getSupabaseCollection(name,query='select=*',token=''){
 const table=CONFIG.SUPABASE_TABLES[name];
 if(!table)throw new Error(`Tabla Supabase no configurada para ${name}.`);
 return supabaseRequest(`${table}?${query}`,{token});
}

export async function createRecord(collection,record,state,token=''){
 const table=CONFIG.SUPABASE_TABLES[collection];
 if(isSupabaseConfigured()&&!table)throw new Error(`Tabla Supabase no configurada para ${collection}.`);
 if(isSupabaseConfigured())await supabaseRequest(table,{method:'POST',body:record,token});
 state[collection]=state[collection]||[];
 state[collection].unshift(record);
 await saveAppState(state);
 return record;
}

export async function updateRecord(collection,id,changes,state,token=''){
 const table=CONFIG.SUPABASE_TABLES[collection];
 if(isSupabaseConfigured()&&!table)throw new Error(`Tabla Supabase no configurada para ${collection}.`);
 const rows=state[collection]||[];
 const key=collection==='users'?'dni':'id';
 const record=rows.find(item=>String(item[key])===String(id));
 if(!record)throw new Error('No se encontró el registro solicitado.');
 if(isSupabaseConfigured())await supabaseRequest(`${table}?${key}=eq.${encodeURIComponent(id)}`,{method:'PATCH',body:changes,token});
 Object.assign(record,changes);
 await saveAppState(state);
 return record;
}

export async function deleteRecord(collection,id,state,token=''){
 const table=CONFIG.SUPABASE_TABLES[collection];
 if(isSupabaseConfigured()&&!table)throw new Error(`Tabla Supabase no configurada para ${collection}.`);
 const key=collection==='users'?'dni':'id';
 if(isSupabaseConfigured()){
  if(collection==='users')await supabaseRequest(`rpc/${CONFIG.SUPABASE_RPC.deleteUser}`,{method:'POST',body:{p_dni:String(id)},token});
  else await supabaseRequest(`${table}?${key}=eq.${encodeURIComponent(id)}`,{method:'DELETE',token});
 }
 state[collection]=(state[collection]||[]).filter(item=>String(item[key])!==String(id));
 await saveAppState(state);
}

export const createNews=(record,state,token)=>createRecord('news',record,state,token);
function preparePublicSubmission(record,kind){
 const title=String(record.title||'').trim();
 const description=String(record.description||'').trim();
 const sector=String(record.sector||'').trim();
 const anonymous=record.anonymous===true;
 const authorName=anonymous?'':String(record.authorName||'').trim();
 if(title.length<3||title.length>160)throw new Error('El título debe tener entre 3 y 160 caracteres.');
 if(description.length<5||description.length>5000)throw new Error('La descripción debe tener entre 5 y 5000 caracteres.');
 if(!sector||sector.length>120)throw new Error('Seleccioná un sector válido.');
 if(!anonymous&&(authorName.length<3||authorName.length>100))throw new Error('Ingresá nombre y apellido o elegí enviar anónimamente.');
 return {...record,title,description,sector,anonymous,authorName:anonymous?null:authorName,owner:anonymous?null:(record.owner||null),source:'public_form',submissionType:kind};
}
export const createClaim=(record,state,token)=>createRecord('claims',preparePublicSubmission(record,'claim'),state,token);
export const createProposal=(record,state,token)=>createRecord('proposals',preparePublicSubmission(record,'proposal'),state,token);
export const createMeeting=(record,state,token)=>createRecord('meetings',record,state,token);
export const createMeetingNote=(record,state,token)=>createRecord('meetingNotes',record,state,token);
export const createDoc=(record,state,token)=>createRecord('docs',record,state,token);
