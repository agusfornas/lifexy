/* eliminar-cuenta — el borrado que el cliente no puede hacer.
 *
 * Las cuatro tablas cuelgan de auth.users con `on delete cascade`, asi que
 * borrar la fila del usuario arrastra perfil, dias, cristales y aperturas de
 * una. Lo que no se puede desde el navegador es justamente esa fila: pide la
 * clave service_role, que es secreta y no puede vivir en el cliente. Por eso
 * existe esta funcion y por eso es lo unico que hace.
 *
 * Quien pide el borrado se identifica SIEMPRE con su propio token. El id nunca
 * se lee del body: si viniera de ahi, cualquiera con la clave anon podria
 * mandar el uuid de otra persona y borrarle la cuenta.
 *
 * SUPABASE_URL / SUPABASE_ANON_KEY / SUPABASE_SERVICE_ROLE_KEY las inyecta la
 * plataforma. No hay secretos que configurar a mano.
 */
import { createClient } from 'npm:@supabase/supabase-js@2';

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};

function json(cuerpo: unknown, status = 200) {
  return new Response(JSON.stringify(cuerpo), {
    status,
    headers: { ...CORS, 'Content-Type': 'application/json' },
  });
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: CORS });
  if (req.method !== 'POST') return json({ error: 'metodo_no_permitido' }, 405);

  const autorizacion = req.headers.get('Authorization') ?? '';
  if (!autorizacion.startsWith('Bearer ')) return json({ error: 'sin_sesion' }, 401);

  const url = Deno.env.get('SUPABASE_URL');
  const anon = Deno.env.get('SUPABASE_ANON_KEY');
  const service = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
  if (!url || !anon || !service) return json({ error: 'mal_configurada' }, 500);

  // Paso 1: quien sos, segun tu token y nada mas.
  const comoVos = createClient(url, anon, {
    global: { headers: { Authorization: autorizacion } },
    auth: { persistSession: false },
  });
  const { data, error } = await comoVos.auth.getUser();
  if (error || !data?.user) return json({ error: 'sin_sesion' }, 401);

  // Paso 2: borrarte. El cascade se lleva el resto.
  const admin = createClient(url, service, { auth: { persistSession: false } });
  const { error: fallo } = await admin.auth.admin.deleteUser(data.user.id);
  if (fallo) return json({ error: 'no_se_pudo_borrar', detalle: fallo.message }, 500);

  return json({ ok: true });
});
