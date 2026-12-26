"use client";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function AdminLoginForm() {
  const [email,setEmail]=useState("");
  const [password,setPassword]=useState("");
  const [error,setError]=useState("");
  const [busy,setBusy]=useState(false);
  const router=useRouter();

  async function submit(e:FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError("");
    const supabase=createClient();
    const {error}=await supabase.auth.signInWithPassword({email,password});
    if(error) {
      setError("No fue posible iniciar sesión. Revisa tus datos.");
      setBusy(false);
      return;
    }
    await supabase.auth.getUser();
    router.replace("/admin");
    router.refresh();
  }

  return <main className="admin-login"><form className="login-card" onSubmit={submit}>
    <a className="wordmark" href="/"><img className="brand-logo-image" src="/solvibel-logo.webp" alt="SOLVIBEL"/></a>
    <span className="eyebrow">Administración privada</span><h1>Bienvenido</h1>
    <p>Ingresa para administrar tu tienda.</p>
    <label>Correo electrónico<input type="email" required autoComplete="username" value={email} onChange={e=>setEmail(e.target.value)}/></label>
    <label>Contraseña<input type="password" required autoComplete="current-password" value={password} onChange={e=>setPassword(e.target.value)}/></label>
    {error&&<p className="form-error">{error}</p>}
    <button className="cta" disabled={busy}>{busy?"Ingresando…":"Entrar al panel"}</button>
    <a className="back-link" href="/">Volver a la tienda</a>
  </form></main>;
}
