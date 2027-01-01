/* Cuenta de Fichas JP2: entrar, crear la cuenta y recuperar la contraseña sin salir de la app.
   Son las mismas cuentas de Evaluaciones EF: una sirve para las dos */
const CTA = {modo:""};
const correoOk = (t)=> /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(t);
function errorCta(e){ const t = String(e && e.message || e || "");
  return esErrorRed(e) ? "No hay conexión. Revisa tu internet e intenta de nuevo." : /rate limit|too many|security purposes|429/i.test(t) ? "Se enviaron muchos correos seguidos. Espera una hora e intenta de nuevo." : /registered|already/i.test(t) ? "Ese correo ya tiene cuenta. Toca «Ya tengo cuenta» para entrar." : /signups? not allowed|disabled/i.test(t) ? "El registro de cuentas está cerrado. Avisa a quien te compartió la app." : /not confirmed/i.test(t) ? "Falta confirmar tu correo. Abre el enlace que te enviamos y vuelve a entrar. Si no lo ves, mira en correo no deseado." : /invalid.*(email|format)|email.*invalid/i.test(t) ? "Ese correo no es válido. Revísalo." : /weak|password should|at least/i.test(t) ? "Elige una contraseña más larga, con letras y números." : t || "No se pudo completar. Intenta de nuevo."; }
function loginHTML(){ const n = (CTA.modo || (LS.get("correoK", "") ? "entrar" : "crear")) === "crear", correo = esc(LS.get("correoK", ""));
  return `<div class="login-k" id="kCaja"><b>Cuenta de Fichas JP2</b><p class="nota" style="margin:4px 0 10px">Guarda tu trabajo en la nube y te sirve en todos tus equipos.</p>
    <div class="seg" id="kModo"><button type="button" data-v="crear" class="${n ? "on" : ""}" aria-pressed="${n}">Crear mi cuenta</button><button type="button" data-v="entrar" class="${n ? "" : "on"}" aria-pressed="${!n}">Ya tengo cuenta</button></div>
    <p class="nota" style="margin:10px 0">${n ? "Si ya usas Evaluaciones EF, no crees otra: toca «Ya tengo cuenta»." : "Sirve la misma cuenta de Evaluaciones EF."}</p>
    <label class="campo"><span>Correo</span><input class="inp" id="kCorreo" type="email" inputmode="email" autocapitalize="none" autocomplete="username" value="${correo}"></label>
    <label class="campo"><span>${n ? "Elige una contraseña" : "Contraseña"}</span><input class="inp" id="kClave" type="password" autocomplete="${n ? "new-password" : "current-password"}"></label>
    <label class="k-ver"><input type="checkbox" id="kVer"> Mostrar la contraseña</label>${n ? `<p class="nota" style="margin:0 0 10px">Mínimo 8 caracteres. No uses la misma de tu correo.</p>` : ""}
    <button type="button" class="btn pri full" id="kEntrar">${n ? "Crear mi cuenta" : "Entrar"}</button>${n ? "" : `<button type="button" class="k-olv" id="kOlv">Olvidé mi contraseña</button>`}<p class="nota" id="kErr" role="alert" style="color:var(--mal)"></p></div>`; }
function activarLogin(alEntrar){
  const b = $("#kEntrar"); if(!b) return; const n = $("#kModo .on").dataset.v === "crear", err = (t, ok)=>{ const z = $("#kErr"); if(z){ z.textContent = t; z.style.color = ok ? "var(--bien,#1e6b49)" : "var(--mal)"; } else if(t) toast(t, 4000); };
  $("#kModo").onclick = e=>{ const x = e.target.closest("button"); if(!x || x.classList.contains("on")) return; const c = $("#kCorreo").value; CTA.modo = x.dataset.v; $("#kCaja").outerHTML = loginHTML(); $("#kCorreo").value = c; activarLogin(alEntrar); };
  $("#kVer").onchange = e=>{ $("#kClave").type = e.target.checked ? "text" : "password"; };
  b.onclick = async ()=>{ const correo = $("#kCorreo").value.trim(), clave = $("#kClave").value; err("");
    if(!correoOk(correo)){ err("Escribe tu correo completo."); $("#kCorreo").focus(); return; } if(!clave || (n && clave.length < 8)){ err(n ? "La contraseña debe tener al menos 8 caracteres." : "Escribe tu contraseña."); $("#kClave").focus(); return; }
    b.disabled = true; b.textContent = n ? "Creando tu cuenta…" : "Entrando…";
    try{ if(n){ if(!await crearCuenta(correo, clave)){ CTA.modo = "entrar"; LS.set("correoK", correo); const z = $("#kCaja"); if(z){ z.outerHTML = loginHTML(); activarLogin(alEntrar); } err(`Te enviamos un correo a ${correo}. Ábrelo, toca el enlace para confirmar y después entra aquí con tu contraseña. Si no llega, mira en correo no deseado.`, true); return; } toast("¡Cuenta creada! Tu trabajo ya se guarda en la nube", 4000); } else { await ingresar(correo, clave); toast("¡Listo! Ya entraste"); }
      CTA.modo = ""; alEntrar(); }
    catch(e){ err(errorCta(e)); } finally{ const x = $("#kEntrar"); if(x === b){ b.disabled = false; b.textContent = n ? "Crear mi cuenta" : "Entrar"; } } };
  if($("#kOlv")) $("#kOlv").onclick = async ()=>{ const correo = $("#kCorreo").value.trim(); if(!correoOk(correo)){ err("Escribe tu correo arriba y vuelve a tocar «Olvidé mi contraseña»."); $("#kCorreo").focus(); return; } err("");
    try{ await conectar(); const { error } = await K.sb.auth.resetPasswordForEmail(correo, {redirectTo:URL_EVALEF}); if(error) throw error; LS.set("correoK", correo); err(`Si ${correo} tiene cuenta, le llegará un enlace. Se abre en Evaluaciones EF: ahí eliges la contraseña nueva, que también sirve aquí.`, true); }catch(e){ err(errorCta(e)); } }; }
/* true: quedó dentro. false: falta confirmar el correo */
async function crearCuenta(correo, clave){ await conectar(); const { data, error } = await K.sb.auth.signUp({email:correo, password:clave}); if(error) throw error;
  if(data && data.user && !data.session && Array.isArray(data.user.identities) && !data.user.identities.length) throw new Error("already registered");
  if(data && data.session){ await trasEntrar(data.user, correo); return true; } if(!data || !data.user) throw new Error("El servidor no creó la cuenta. Intenta de nuevo en un momento."); return false; }
