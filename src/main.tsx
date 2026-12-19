import {createRoot} from "react-dom/client";
import {useState,useEffect} from "react";
import {createClient, type Session,type SupabaseClient} from "@supabase/supabase-js";
import {Sun,ShieldCheck} from "lucide-react";
import Dashboard from "./Dashboard";
import "./style.css";

type Config={url:string;key:string};
function loadConfig():Config|null {try{return JSON.parse(localStorage.getItem("solar-casa-config")||"null")}catch{return null}}
function App(){
 const [config,setConfig]=useState<Config|null>(loadConfig),[client,setClient]=useState<SupabaseClient|null>(null),[session,setSession]=useState<Session|null>(null),[ready,setReady]=useState(false),[url,setUrl]=useState(""),[key,setKey]=useState(""),[email,setEmail]=useState(""),[password,setPassword]=useState(""),[error,setError]=useState(""),[busy,setBusy]=useState(false);
 useEffect(()=>{if(!config){setReady(true);return}try{
 const c=createClient(config.url,config.key);setClient(c);
 const {data:{subscription}}=c.auth.onAuthStateChange((_event,s)=>{setSession(s);setReady(true)});
 c.auth.getSession().then(({data,error})=>{if(error)setError("No se pudo restaurar la sesión.");setSession(data.session);setReady(true)});
 return ()=>subscription.unsubscribe()
 }catch{setError("Configuración de conexión inválida.");setReady(true)}},[config]);
 function configure(e:React.FormEvent){e.preventDefault();try{const u=new URL(url.trim());if(u.protocol!=="https:"||!u.hostname.endsWith(".supabase.co")||u.pathname!=="/"||u.search||u.hash||u.username||u.password)throw Error();const k=key.trim();if(!k.startsWith("sb_publishable_"))throw Error();const c={url:u.origin,key:k};localStorage.setItem("solar-casa-config",JSON.stringify(c));setReady(false);setConfig(c);setError("");setKey("")}catch{setError("Ingresa la URL HTTPS del proyecto y una clave pública sb_publishable_… (no uses claves secretas).")}}
 async function login(e:React.FormEvent){e.preventDefault();if(!client)return;setBusy(true);setError("");try{const {error}=await client.auth.signInWithPassword({email:email.trim(),password});if(error)throw error;setPassword("")}catch{setError("No se pudo iniciar sesión. Revisa el correo, la contraseña y el proyecto.")}finally{setBusy(false)}}
 async function logout(){if(!client)return;const{error}=await client.auth.signOut();if(error){setError("No se pudo cerrar sesión.");return}setSession(null);setPassword("")}
 if(session&&client)return <Dashboard key={session.user.id} client={client} userId={session.user.id} onLogout={logout}/>;
 return <div className="login-shell"><div className="login-hero"><div className="brand-icon"><Sun size={30}/></div><h1>Solar Casa</h1><p>Control de tu energía residencial, desde cualquier dispositivo.</p><div className="login-flow"><ShieldCheck size={24}/> Registros de acceso privado</div></div><section className="login-card"><h2>{!ready?"Conectando…":!config?"Configurar sincronización":"Inicia sesión"}</h2><p>{!config?"Vincula tu proyecto Supabase. Estos valores se guardan en este navegador.": "Accede con tu usuario de Supabase para consultar y registrar datos."}</p>{ready&&(!config?<form onSubmit={configure}><label>URL del proyecto<input required type="url" placeholder="https://proyecto.supabase.co" value={url} onChange={e=>setUrl(e.target.value)}/></label><label>Clave publicable<input required placeholder="sb_publishable_…" value={key} onChange={e=>setKey(e.target.value)}/></label><button className="primary">Vincular proyecto</button></form>:<form onSubmit={login}><label>Correo<input required type="email" autoComplete="username" value={email} onChange={e=>setEmail(e.target.value)}/></label><label>Contraseña<input required type="password" autoComplete="current-password" value={password} onChange={e=>setPassword(e.target.value)}/></label><button className="primary" disabled={busy}>{busy?"Ingresando…":"Ingresar"}</button><button type="button" className="secondary" onClick={()=>{localStorage.removeItem("solar-casa-config");setConfig(null);setClient(null);setError("");setReady(true)}}>Cambiar proyecto</button></form>)}{error&&<p role="alert" className="alert">{error}</p>}<p className="muted">Primera vez: crea tu usuario en Authentication de Supabase. No introduzcas contraseñas o claves secretas de administrador.</p></section></div>
}
createRoot(document.getElementById("root")!).render(<App/>);
