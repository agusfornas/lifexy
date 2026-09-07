-- Perfil: foto propia y nombre de GoCopilot
--
-- La foto viaja como data URL en una columna de texto, no en Storage. A 256px
-- son ~35KB por fila: entra sin problema, cruza de dispositivo con el mismo
-- pull/push que el resto del perfil, y evita un bucket con sus politicas para
-- lo que hoy es una miniatura. Si algun dia hay galeria o fotos grandes, ahi
-- si toca mudarlo a Storage.
--
-- OJO: lxy_avatar (onda/montana/arbol/cosmos/gota/sol) NO se toca. Ese simbolo
-- es parte de la semilla de personalidad de GoCopilot y tiene que sobrevivir
-- aunque la persona suba una foto. Por eso la foto vive en su propia columna
-- en vez de pisar al avatar.

alter table public.perfiles add column if not exists foto        text;
alter table public.perfiles add column if not exists goco_nombre text;
