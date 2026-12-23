import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import AdminDashboard from "./ui";

export default async function AdminPage(){
 if(!process.env.NEXT_PUBLIC_SUPABASE_URL||!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) return <main className="admin-login"><section className="login-card"><a className="wordmark" href="/"><img className="brand-logo-image" src="/solvibel-logo.webp" alt="SOLVIBEL"/></a><h1>Panel pendiente de configuración</h1><p>Conecta el proyecto de Supabase y ejecuta el esquema de base de datos para activar el acceso privado.</p><a className="cta" href="https://supabase.com/dashboard">Abrir Supabase</a></section></main>;
 const supabase=await createClient();const {data:{user}}=await supabase.auth.getUser();if(!user)redirect("/admin/login");const {data:profile}=await supabase.from("profiles").select("role,full_name").eq("id",user.id).single();if(profile?.role!=="admin")return <main className="admin-login"><section className="login-card"><h1>Acceso no autorizado</h1><p>Esta cuenta todavía no tiene permisos de administrador.</p><form action="/auth/signout" method="post"><button className="cta">Cerrar sesión</button></form></section></main>;
 return <AdminDashboard email={user.email??""} fullName={profile.full_name??""}/>;
}
