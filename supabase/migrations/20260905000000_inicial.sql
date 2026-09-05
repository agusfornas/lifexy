-- LifeXY · esquema inicial
--
-- Regla de oro: cada persona ve y escribe SOLO lo suyo. Todo va con RLS
-- activado y politicas por usuario; no hay tabla compartida.

-- ---------- perfil ----------
-- 1:1 con auth.users. Guarda lo que hoy vive suelto en localStorage.
create table if not exists public.perfiles (
  id                uuid primary key references auth.users(id) on delete cascade,
  nombre            text,
  avatar            text,
  fecha_nacimiento  date,
  tier              text not null default 'free',
  genoma_estado     text not null default 'none',
  creado_en         timestamptz not null default now(),
  actualizado_en    timestamptz not null default now()
);

-- ---------- el dia ----------
-- Un registro por persona y fecha. Reemplaza lxy_last.
create table if not exists public.dias (
  usuario         uuid not null references auth.users(id) on delete cascade,
  fecha           date not null,
  gestos          jsonb not null default '[]'::jsonb,   -- [0,1,1,0,0,0]
  completo        boolean not null default false,
  cristal         text,
  actualizado_en  timestamptz not null default now(),
  primary key (usuario, fecha)
);

-- ---------- cristales ----------
-- El id lo genera el cliente (c_<timestamp>) para poder acunar sin conexion
-- y sincronizar despues sin duplicar.
create table if not exists public.cristales (
  id        text not null,
  usuario   uuid not null references auth.users(id) on delete cascade,
  tipo      text not null default 'dia_completo',
  grupo     text,
  titulo    text,
  dia       date,
  semilla   bigint,
  datos     jsonb not null default '{}'::jsonb,
  creado_en timestamptz not null default now(),
  primary key (usuario, id)
);

-- ---------- aperturas ----------
-- Materia prima de la regularidad horaria y de la ausencia que el Enlace mide.
create table if not exists public.aperturas (
  usuario  uuid not null references auth.users(id) on delete cascade,
  momento  timestamptz not null,
  primary key (usuario, momento)
);
create index if not exists aperturas_usuario_momento on public.aperturas (usuario, momento desc);

-- ---------- RLS ----------
alter table public.perfiles  enable row level security;
alter table public.dias      enable row level security;
alter table public.cristales enable row level security;
alter table public.aperturas enable row level security;

do $$
declare
  t text;
begin
  foreach t in array array['perfiles','dias','cristales','aperturas'] loop
    execute format('drop policy if exists %I on public.%I', t || '_propio', t);
  end loop;
end $$;

create policy perfiles_propio on public.perfiles
  for all using (auth.uid() = id) with check (auth.uid() = id);

create policy dias_propio on public.dias
  for all using (auth.uid() = usuario) with check (auth.uid() = usuario);

create policy cristales_propio on public.cristales
  for all using (auth.uid() = usuario) with check (auth.uid() = usuario);

create policy aperturas_propio on public.aperturas
  for all using (auth.uid() = usuario) with check (auth.uid() = usuario);

-- ---------- perfil automatico al registrarse ----------
-- Sin esto habria que crear el perfil desde el cliente, y un fallo de red
-- dejaria una cuenta sin perfil.
create or replace function public.crear_perfil()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.perfiles (id, nombre)
  values (new.id, new.raw_user_meta_data->>'nombre')
  on conflict (id) do nothing;
  return new;
end $$;

drop trigger if exists al_crear_usuario on auth.users;
create trigger al_crear_usuario
  after insert on auth.users
  for each row execute function public.crear_perfil();
