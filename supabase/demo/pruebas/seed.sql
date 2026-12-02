-- Datos ficticios para Tienda de Pruebas. Ejecutar como postgres con psql -v acceso=…
-- Modelo: supabase/demo/seed_demo.sql. No cambia el esquema ni las credenciales del owner.
\set ON_ERROR_STOP 1
\if :{?acceso}
\else
  \echo 'ERROR: falta -v acceso=<contraseña del personal>'
  \quit 1
\endif
begin;
set local timezone = 'America/Caracas';
-- La carga histórica puede tardar varios minutos en un proyecto gratuito.
set local statement_timeout = '0';
select setseed(0.42);
-- \gset consume el resultado para que psql nunca imprima la contraseña.
select set_config('pruebas.acceso', :'acceso', true) as pruebas_acceso_guardado
\gset
\unset pruebas_acceso_guardado
\unset acceso

do $$
begin
  if (select company_name from wm.settings where id = 1) is distinct from 'Tienda de Pruebas' then
    raise exception 'Esta base no es Tienda de Pruebas';
  end if;
  if exists (select 1 from wm.products) or exists (select 1 from wm.sales) then
    raise exception 'Ya hay productos o ventas: corre reset.sql primero';
  end if;
  if not exists (select 1 from wm.profiles where role = 'Super Admin' and user_id is not null
                 and status = 'Activo' and system_access) then
    raise exception 'Falta el owner Super Admin activo';
  end if;
  if length(current_setting('pruebas.acceso')) < 8 then
    raise exception 'La contraseña del personal debe tener al menos ocho caracteres';
  end if;
end $$;

-- 1. Empresa, sucursales y maestros ------------------------------------------------
update wm.settings set rif = 'J-00000000-0', fiscal_address = 'Av. Demostración, edificio Ficticio, local 0, Caracas',
  phone = '+582120000000', taxpayer_type = 'Ordinario' where id = 1;
update wm.online_settings set store_whatsapp = '+584120000000' where id = 1;
update wm.branches set name = 'Tienda Centro', city = 'Caracas', address = 'Av. Ejemplo, local ficticio 01',
  phone = '+582120000001', monthly_goal = 42000, color = '#0284C7', map_x = 58, map_y = 32,
  is_active = true, online_enabled = true where code = 'S01';
insert into wm.branches (code, name, city, address, phone, monthly_goal, color, map_x, map_y, is_active, online_enabled) values
 ('S02','Tienda Este','Caracas','Calle Demostración, local ficticio 02','+582120000002',32000,'#10B981',65,31,true,true),
 ('S03','Tienda Valencia','Valencia','Av. Prueba, local ficticio 03','+582410000003',22000,'#8B5CF6',44,38,true,false),
 ('S04','Tienda Maracay','Maracay','Calle Simulación, local ficticio 04','+582430000004',12000,'#F59E0B',51,35,false,false);
insert into wm.option_types (code,name,sort_order) values ('numero','Número de calzado',3);
insert into wm.option_values (option_type_id,label,slug,sort_order)
select t.id, n::text, n::text, n-34 from wm.option_types t cross join generate_series(35,44) n where t.code='numero';

-- Plantillas: departamento, categoría, nombre singular, opción, precio base, composición.
create temporary table prueba_categorias (
 n int primary key, dept text, dept_name text, slug text, name text, garment text,
 opt text, base numeric, composition text, required_gender boolean
) on commit drop;
insert into prueba_categorias values
 (1,'uniformes-medicos','Uniformes médicos','conjuntos','Conjuntos quirúrgicos','Conjunto quirúrgico','talla',42,'72% poliéster, 22% rayón, 6% spandex',true),
 (2,'uniformes-medicos','Uniformes médicos','blusas','Blusas quirúrgicas','Blusa quirúrgica','talla',24,'72% poliéster, 22% rayón, 6% spandex',true),
 (3,'uniformes-medicos','Uniformes médicos','pantalones','Pantalones quirúrgicos','Pantalón quirúrgico','talla',28,'72% poliéster, 22% rayón, 6% spandex',true),
 (4,'uniformes-medicos','Uniformes médicos','batas','Batas de laboratorio','Bata de laboratorio','talla',55,'65% poliéster, 35% algodón',true),
 (5,'uniformes-medicos','Uniformes médicos','chaquetas-termicas','Chaquetas térmicas','Chaqueta térmica','talla',48,'95% poliéster, 5% spandex',true),
 (6,'calzado-clinico','Calzado clínico','zuecos','Zuecos','Zueco clínico','numero',65,'EVA y caucho sintético',false),
 (7,'calzado-clinico','Calzado clínico','zapatos','Zapatos clínicos','Zapato clínico','numero',72,'Tejido sintético y suela de caucho',false),
 (8,'accesorios-medicos','Accesorios médicos','gorros','Gorros quirúrgicos','Gorro quirúrgico','amarre',10,'100% algodón',false),
 (9,'accesorios-medicos','Accesorios médicos','estetoscopios','Estetoscopios','Estetoscopio doble campana',null,95,'Acero inoxidable y tubo de PVC',false),
 (10,'accesorios-medicos','Accesorios médicos','medias-compresion','Medias de compresión','Media de compresión','talla',18,'80% nylon, 20% elastano',true),
 (11,'accesorios-medicos','Accesorios médicos','organizadores','Organizadores y porta carnet','Organizador & porta carnet',null,12,'Poliéster reforzado',false),
 (12,'ropa-deportiva','Ropa deportiva','leggings','Leggings','Legging deportivo','talla',32,'78% poliéster, 22% elastano',true),
 (13,'ropa-deportiva','Ropa deportiva','tops','Tops deportivos','Top deportivo','talla',24,'78% poliéster, 22% elastano',true),
 (14,'ropa-deportiva','Ropa deportiva','shorts','Shorts','Short deportivo','talla',22,'90% poliéster, 10% elastano',true),
 (15,'ropa-deportiva','Ropa deportiva','franelas','Franelas','Franela deportiva','talla',19,'92% poliéster, 8% elastano',true),
 (16,'ropa-deportiva','Ropa deportiva','sudaderas','Chaquetas y sudaderas','Sudadera deportiva','talla',43,'70% algodón, 30% poliéster',true),
 (17,'accesorios-deportivos','Accesorios deportivos','botellas','Botellas y termos','Termo deportivo',null,18,'Acero inoxidable',false),
 (18,'accesorios-deportivos','Accesorios deportivos','bolsos','Bolsos','Bolso de entrenamiento',null,28,'Poliéster reforzado',false),
 (19,'accesorios-deportivos','Accesorios deportivos','medias-deportivas','Medias deportivas','Media deportiva','talla',9,'75% algodón, 20% nylon, 5% elastano',true),
 (20,'accesorios-deportivos','Accesorios deportivos','esterillas','Esterillas de yoga','Esterilla de yoga',null,24,'TPE de doble capa',false);
insert into wm.categories (name,slug,sort_order)
select dept_name,dept,min(n) from prueba_categorias group by dept_name,dept;
insert into wm.categories (name,slug,parent_id,option_type_id,requires_color,sort_order)
select c.name,c.slug,d.id,t.id,c.n<>11,c.n from prueba_categorias c
join wm.categories d on d.slug=c.dept left join wm.option_types t on t.code=c.opt;
insert into wm.categories (name,slug,parent_id,option_type_id,requires_color,is_active,sort_order)
select x.name,x.slug,d.id,t.id,true,x.active,x.ord
from (values ('Temporada pasada','temporada-pasada',false,90),('Novedades por llegar','novedades-por-llegar',true,91)) x(name,slug,active,ord)
join wm.categories d on d.slug='ropa-deportiva' join wm.option_types t on t.code='talla';

create temporary table prueba_marcas (n int primary key,name text,slug text) on commit drop;
insert into prueba_marcas values
 (1,'Clínica Pro','clinica-pro'),(2,'MedWear','medwear'),(3,'Andes Salud','andes-salud'),
 (4,'NovaScrubs','novascrubs'),(5,'PasoFirme','pasofirme'),(6,'Pulso Activo','pulso-activo'),
 (7,'Vértice Sport','vertice-sport'),(8,'Ola Fit','ola-fit'),(9,'Cumbre Outdoor','cumbre-outdoor'),
 (10,'Horizonte Archivo','horizonte-archivo');
insert into wm.brands (name,slug,description,is_active)
select name,slug,'Marca ficticia de demostración. Diseño funcional para el uso diario.',n<>10 from prueba_marcas;
insert into wm.product_lines (brand_id,name,slug,sort_order)
select b.id,x.name,x.slug,x.n from wm.brands b cross join
 (values (1,'Esencial','esencial'),(2,'Movimiento','movimiento'),(3,'Avanzada','avanzada')) x(n,name,slug);

insert into wm.colors (name,slug,hex,family_id,sort_order)
select v.name,v.slug,v.hex,f.id,v.n from (values
 (1,'Azul marino','azul-marino','#183153','azules'),(2,'Azul océano','azul-oceano','#0369A1','azules'),
 (3,'Celeste','celeste','#7DD3FC','azules'),(4,'Azul acero','azul-acero','#64748B','azules'),
 (5,'Verde quirúrgico','verde-quirurgico','#2F855A','verdes'),(6,'Verde oliva','verde-oliva','#65743A','verdes'),
 (7,'Menta','menta','#A7F3D0','verdes'),(8,'Turquesa','turquesa','#14B8A6','verdes'),
 (9,'Vino','vino','#7F1D1D','rojos'),(10,'Rojo coral','rojo-coral','#F87171','rojos'),
 (11,'Rojo intenso','rojo-intenso','#DC2626','rojos'),(12,'Rosado','rosado','#F9A8D4','rosados'),
 (13,'Fucsia','fucsia','#C02678','rosados'),(14,'Rosa viejo','rosa-viejo','#B97989','rosados'),
 (15,'Lavanda','lavanda','#C4B5FD','morados'),(16,'Morado','morado','#6D28D9','morados'),
 (17,'Ciruela','ciruela','#701A75','morados'),(18,'Mostaza','mostaza','#D4A017','amarillos-y-naranjas'),
 (19,'Naranja','naranja','#EA580C','amarillos-y-naranjas'),(20,'Durazno','durazno','#FED7AA','amarillos-y-naranjas'),
 (21,'Negro','negro','#111827','neutros'),(22,'Blanco','blanco','#F9FAFB','neutros'),
 (23,'Gris perla','gris-perla','#D1D5DB','neutros'),(24,'Arena','arena','#D6C7A1','neutros'),
 (25,'Grafito','grafito','#374151','neutros'),(26,'Estampado botánico','estampado-botanico','#537B67','estampados'),
 (27,'Estampado geométrico','estampado-geometrico','#5E6FA5','estampados'),(28,'Estampado constelación','estampado-constelacion','#735689','estampados')
) v(n,name,slug,hex,fam) join wm.color_families f on f.slug=v.fam;
insert into wm.attributes (code,name,is_multi,sort_order) values
 ('genero','Género',false,1),('tela','Tela',false,2),('tecnologia','Tecnología',true,3),
 ('ajuste','Ajuste',false,4),('bolsillos','Bolsillos',false,5);
insert into wm.attribute_values (attribute_id,name,slug,sort_order)
select a.id,v.name,v.slug,v.n from (values
 ('genero','Dama','dama',1),('genero','Caballero','caballero',2),('genero','Unisex','unisex',3),
 ('tela','Algodón','algodon',1),('tela','Poliéster-rayón-spandex','poliester-rayon-spandex',2),
 ('tela','Antifluido','antifluido',3),('tela','Lycra','lycra',4),('tela','Dry-fit','dry-fit',5),
 ('tecnologia','Antibacterial','antibacterial',1),('tecnologia','Secado rápido','secado-rapido',2),
 ('tecnologia','Protección UV','proteccion-uv',3),('tecnologia','Repelente a fluidos','repelente-a-fluidos',4),
 ('tecnologia','Sin costuras','sin-costuras',5),('ajuste','Regular','regular',1),('ajuste','Slim','slim',2),
 ('ajuste','Jogger','jogger',3),('ajuste','Oversize','oversize',4),('bolsillos','2','2',1),
 ('bolsillos','4','4',2),('bolsillos','6 o más','6-o-mas',3)
) v(code,name,slug,n) join wm.attributes a on a.code=v.code;
insert into wm.category_attributes (category_id,attribute_id,is_required,sort_order)
select c.id,a.id,t.required_gender and a.code='genero',a.sort_order from prueba_categorias t
join wm.categories c on c.slug=t.slug cross join wm.attributes a
where a.code='genero' or (t.required_gender and (a.code<>'bolsillos' or t.n in (1,2,3,4,5,14,15,16)))
 or (t.n=8 and a.code='tela');
insert into wm.category_attributes (category_id,attribute_id,is_required,sort_order)
select c.id,a.id,a.code='genero',a.sort_order from wm.categories c cross join wm.attributes a
where c.slug='temporada-pasada';

-- 2. Productos: 120 de temporada + 2 archivados + 1 de marca inactiva ----------------
create temporary table prueba_productos (n int primary key,product_id uuid,cat_n int,base numeric,composition text) on commit drop;
do $$
declare v_n int; t record; b uuid; ln uuid; p uuid; cat uuid; nm text; tg text[];
begin
  for v_n in 1..123 loop
    select * into t from prueba_categorias where prueba_categorias.n = case when v_n>120 then 15 else (v_n-1)%20+1 end;
    select id into b from wm.brands where slug = (select slug from prueba_marcas where prueba_marcas.n =
      case when v_n=123 then 10 when t.n in (6,7) then 5 when t.n>=12 then 6+(v_n/20)%4 else 1+(v_n/20)%4 end);
    select id into ln from wm.product_lines where brand_id=b and sort_order=1+(v_n/20)%3;
    select id into cat from wm.categories where slug=case when v_n in (121,122) then 'temporada-pasada' else t.slug end;
    -- 24 modelos; el índice varía por categoría y es distinto en cada ronda (5·k mod 24).
    nm := t.garment || ' ' || (array['Aurora','Brisa','Élite','Ímpetu','Caña dulce','Nébula','Pulso','Ceiba',
      'Araguaney','Tepuy','Delta','Médano','Orquídea','Cumbre','Marea','Roraima','Sabana','Coral','Vértice',
      'Alba','Ávila','Morichal','Cardón','Edición "Catatumbo"'])[1+(t.n*7+((v_n-1)/20)*5)%24];
    if v_n in (119,120) then nm := 'Edición Ñandú & "Ritmo"'; end if;
    if v_n>120 then nm := t.garment || ' Archivo ' || v_n::text; end if;
    tg := array['demo:pruebas',case when t.n>=12 then 'tienda:join-active' else 'tienda:world-medics' end];
    tg := tg || array_remove(array[
      case when v_n<=8 then 'caso:incompleto' end,
      case when v_n between 9 and 12 then 'caso:inactivo' end,
      case when v_n between 13 and 15 then 'caso:oculto' end,
      case when v_n between 16 and 20 then 'caso:agotado' end,
      case when v_n between 21 and 24 then 'caso:solo-valencia' end,
      case when v_n between 25 and 36 then 'caso:sin-fotos' end,
      case when v_n between 37 and 44 then 'caso:solo-general' end,
      case when v_n between 45 and 50 or v_n in (52,53) then 'caso:solo-color' end,
      case when v_n between 53 and 60 then 'caso:variante-inactiva' end,
      case when v_n=60 then 'caso:precio-cero-inactivo' end,
      case when v_n in (121,122) then 'caso:categoria-inactiva' end,
      case when v_n=123 then 'caso:marca-inactiva' end,
      case when v_n in (119,120) then 'caso:nombre-repetido' end
    ],null::text);
    insert into wm.products (name,description,category_id,brand_id,line_id,is_active,visible_in_catalog,tags,specs)
    -- Descripción: apertura por departamento + rasgo + cierre, elegidos por hash del número.
    values (nm,case when v_n<=8 and (v_n%2=1 or t.n>5) then null else
      (case t.dept
        when 'uniformes-medicos' then (array['Pensado para turnos largos en clínica y hospital.','Corte profesional que se mantiene impecable toda la guardia.','Tela suave que acompaña cada movimiento en consulta.'])[1+abs(hashtext('a'||v_n))%3]
        when 'calzado-clinico' then (array['Plantilla acolchada para jornadas de pie.','Suela antideslizante pensada para pisos clínicos.','Ligero y fácil de limpiar al final del turno.'])[1+abs(hashtext('a'||v_n))%3]
        when 'accesorios-medicos' then (array['Complemento práctico para el día a día en consulta.','Accesorio resistente para el uso clínico diario.','Detalle funcional que completa tu uniforme.'])[1+abs(hashtext('a'||v_n))%3]
        when 'ropa-deportiva' then (array['Hecho para entrenar con libertad de movimiento.','Ajuste cómodo para gimnasio, carrera o yoga.','Tejido transpirable que te acompaña en cada serie.'])[1+abs(hashtext('a'||v_n))%3]
        else (array['Compañero ideal para tus entrenamientos.','Práctico y duradero para llevar a todas partes.','Diseño funcional para tu rutina activa.'])[1+abs(hashtext('a'||v_n))%3] end)
      || ' ' || (array['Costuras reforzadas y acabado de larga duración.','Colores que no se destiñen con el lavado.','Materiales seleccionados por su comodidad y resistencia.','Detalles cuidados que marcan la diferencia.'])[1+abs(hashtext('b'||v_n))%4]
      || ' Producto ficticio para pruebas.' end,
      cat,b,ln,not(v_n between 9 and 12),not(v_n between 13 and 15),tg,
      jsonb_build_array(jsonb_build_object('label','Composición'::text,'value',t.composition),
        jsonb_build_object('label','Cuidado'::text,'value',case when t.n in (6,7,9,17,20) then 'Limpiar con paño húmedo' else 'Lavar en frío, secar a la sombra' end),
        jsonb_build_object('label','Origen'::text,'value','Fabricación ficticia'::text),
        jsonb_build_object('label','Peso'::text,'value',case when t.n in (6,7) then '480 g por par' else '250 g aproximados' end))) returning id into p;
    insert into prueba_productos values(v_n,p,t.n,case when t.n=8 then 8+(v_n/20)%6 else t.base+((v_n/20)%6)*2 end,t.composition);
  end loop;
end $$;
-- Características aplicables; los incompletos pares de ropa no llevan Género.
insert into wm.product_attribute_values (product_id,attribute_value_id)
select p.product_id,av.id from prueba_productos p join wm.products prod on prod.id=p.product_id
join wm.category_attributes ca on ca.category_id=prod.category_id
join wm.attributes a on a.id=ca.attribute_id
join wm.attribute_values av on av.attribute_id=a.id and av.slug=case a.code
 when 'genero' then case when p.cat_n in (12,13) then 'dama' when p.cat_n not in (1,2,3,4,5,10,14,15,16,19) then 'unisex' else (array['unisex','dama','caballero'])[1+p.n%3] end
 when 'tela' then case when p.cat_n in (10,12,13) then 'lycra' when p.cat_n in (8,19) then 'algodon'
                      when p.cat_n>=14 then 'dry-fit' when p.cat_n=4 then 'antifluido' else 'poliester-rayon-spandex' end
 when 'ajuste' then case when p.cat_n in (3,14) then 'jogger' when p.cat_n=16 then 'oversize' else 'regular' end
 when 'bolsillos' then case when p.cat_n=1 then '6-o-mas' when p.cat_n in (3,4) then '4' else '2' end
 when 'tecnologia' then case when p.cat_n<=5 then 'repelente-a-fluidos' else 'secado-rapido' end end
where not (p.n<=8 and p.n%2=0 and a.code='genero');
insert into wm.product_attribute_values (product_id,attribute_value_id)
select p.product_id,av.id from prueba_productos p join wm.products prod on prod.id=p.product_id
join wm.category_attributes ca on ca.category_id=prod.category_id join wm.attributes a on a.id=ca.attribute_id and a.code='tecnologia'
join wm.attribute_values av on av.attribute_id=a.id and av.slug=case when p.cat_n<=5 then 'antibacterial' else 'proteccion-uv' end;

-- SKU: prefijo de categoría + número estable de producto + color + opción; mayúsculas.
insert into wm.product_variants (product_id,sku,price,cost,is_active,color_id,option_value_id,color,color_hex,size)
select p.product_id,upper(left(t.slug,3)||'-'||left(t.garment,3)||lpad(p.n::text,3,'0')||'-'||coalesce(c.slug,'general')||'-'||coalesce(ov.slug,'unica')),
 round((p.base+case when ov.slug='2xl' then 3 when ov.slug='3xl' then 5 else 0 end)::numeric,2),
 round((p.base+case when ov.slug='2xl' then 3 when ov.slug='3xl' then 5 else 0 end)*(0.45+(p.n%11)/100.0),2),
 not (p.n between 53 and 60 and coalesce(ov.slug,'')='xs'),c.id,ov.id,c.name,c.hex,ov.label
from prueba_productos p join prueba_categorias t on t.n=p.cat_n
left join wm.colors c on t.n<>11 and c.sort_order in (
 select 1+((p.n*3+k*5)%28) from generate_series(0,1+p.n%3+case when p.n%10=0 then 2 when p.n%3=0 then 1 else 0 end) k)
left join wm.option_types ot on ot.code=t.opt
left join wm.option_values ov on ov.option_type_id=ot.id and (
 t.opt<>'talla' or case when t.n in (10,19) then ov.slug in ('s-m','l-xl')
 when p.n%9=0 then ov.slug in ('xxs','xs','s','m','l','xl','2xl','3xl')
 else ov.slug in ('xs','s','m','l','xl','2xl') end);
-- Cada producto etiquetado tiene al menos una variante desactivada, aun sin tallas XS.
update wm.product_variants v set is_active=false from prueba_productos p
where p.product_id=v.product_id and p.n between 53 and 60
 and v.id=(select x.id from wm.product_variants x where x.product_id=p.product_id order by x.sku limit 1);
update wm.product_variants set price=0,is_active=false where id=(
 select v.id from wm.product_variants v join prueba_productos p on p.product_id=v.product_id where p.n=60 order by v.sku limit 1);
insert into wm.variant_sku_aliases (sku,variant_id)
select 'ANTERIOR-'||lpad(g.n::text,4,'0'),v.id from generate_series(1,6) g(n)
cross join lateral (select pv.id from wm.product_variants pv join prueba_productos p on p.product_id=pv.product_id
 where p.n=60+g.n order by pv.sku limit 1) v;
-- Stock de trabajo alto. Después de vender se fija el saldo final, respetando apartados vigentes.
insert into wm.inventory (variant_id,branch_id,quantity,reserved,min_stock)
select v.id,b.id,2000,0,3+(p.n%3) from wm.product_variants v
join prueba_productos p on p.product_id=v.product_id cross join wm.branches b where b.is_active;

-- 3. Proveedores y compras: no existe trigger SQL de recepción; sólo documentos -------
insert into wm.suppliers (name,contact,phone,email)
select (array['Textiles Ejemplo','Distribuidora Simulada','Calzado de Prueba','Insumos Ficticios',
 'Confecciones Demo','Deporte Modelo','Suministros Ensayo','Accesorios Muestra'])[n],
 'Contacto ficticio '||n,'+58412000'||lpad(n::text,4,'0'),'proveedor'||n||'@example.test' from generate_series(1,8)n;
do $$
declare n int; po uuid; dt date;
begin
 for n in 1..25 loop
  dt:=current_date-(26-n)*5;
  insert into wm.purchase_orders (supplier_id,branch_id,status,expected_date,created_at)
  values ((select id from wm.suppliers order by name offset ((n-1)%8) limit 1),
   (select id from wm.branches where code='S0'||(1+n%3)),
   case when n<=16 then 'Recibido' when n<=20 then 'En tránsito' when n<=23 then 'Confirmado' else 'Pendiente' end,
   case when n<=16 then dt+7 else current_date+(26-n) end,dt+time '10:00') returning id into po;
  insert into wm.purchase_order_items (po_id,variant_id,quantity,cost)
  select po,id,10+n%31,cost from wm.product_variants order by sku offset (n*17) limit (3+n%8);
  update wm.purchase_orders set total=(select sum(quantity*cost) from wm.purchase_order_items where po_id=po) where id=po;
 end loop;
end $$;
-- 180 tasas crecientes; pequeñas oscilaciones sobre la tendencia, hoy exactamente 930.
insert into wm.exchange_rates (source,rate,effective_date,fetched_at)
select 'BCV',round((520+410*d/179.0+case when d in (0,179) then 0 else sin(d*1.7)*1.5 end)::numeric,4),
 current_date-179+d,(current_date-179+d+time '08:00') at time zone 'America/Caracas' from generate_series(0,179)d;

-- 4. Clientes y personal -----------------------------------------------------------
create temporary table prueba_clientes (n int primary key,customer_id uuid) on commit drop;
with inserted as (
 insert into wm.customers (name,document,phone,email,city,branch_id,since,created_at,notes)
 select case when n>380 then 'Empresa Simulada '||lpad((n-380)::text,2,'0')||' C.A.' else
 (array['María','José','Ana','Luis','Carmen','Pedro','Luisa','Carlos','Gabriela','Andrés','Sofía','Daniela','Valentina','Miguel','Rosa','Jesús','Elena','Diego','Patricia','Ricardo'])[1+(n-1)%20]||' '||
 (array['Rojas','Pérez','Méndez','Silva','Ortega','Lugo','Torres','Salazar','Castillo','Rivas','Hernández','Fuentes','Aguilar','Suárez','Peña','Vásquez','Gómez','Núñez','Reyes','Mora','Díaz','Soto','León'])[1+((n-1)/20)%23] end,
 case when n>380 then 'J-'||(70000000+n)::text||'-'||(n%10) else case when n%17=0 then 'E-' else 'V-' end||(10000000+n)::text end,
 case when n%19=0 then null else '+58'||(array['412','414','424','416','426'])[1+n%5]||'000'||lpad(n::text,4,'0') end,
 case when n%5<3 then 'cliente'||n||'@example.test' end,
 (array['Caracas','Caracas','Valencia','Maracay','Los Teques','Guarenas'])[1+n%6],
 (select id from wm.branches where code='S0'||(1+n%3)),current_date-((n*137)%730),
 (current_date-((n*137)%730)+time '10:00') at time zone 'America/Caracas','Identidad ficticia generada para pruebas.'
 from generate_series(1,400)n returning id,document
) insert into prueba_clientes select (substring(document from '[0-9]+')::bigint % 100000)::int,id from inserted;

-- Homónimos intencionales; los documentos siguen siendo únicos.
update wm.customers c set name='María Rojas' from prueba_clientes p
where p.customer_id=c.id and p.n in (1,101,201,301);

-- Patrón Auth del seed_demo: contraseña sólo en GUC local con prefijo, nunca literal.
do $$
declare r record; u uuid;
begin
 for r in
  select 'Gerente general de prueba'::text full_name,'gerente.general@pruebas.test'::text email,'Gerente'::text role,null::uuid branch_id,null::text code,'Activo'::text status
  union all select 'Administrador de prueba','administrador.general@pruebas.test','Administrador',null,null,'Activo'
  union all select 'Cajero '||b.code,'cajero.'||lower(b.code)||'@pruebas.test','Cajero',b.id,null,'Activo' from wm.branches b where b.is_active
  union all select 'Vendedor '||n||' '||b.code,'vendedor'||n||'.'||lower(b.code)||'@pruebas.test','Vendedor',b.id,
   (1000+substring(b.code from 2)::int*10+n)::text,'Activo' from wm.branches b cross join generate_series(1,2)n where b.is_active
  union all select 'Inventario S01','inventario.s01@pruebas.test','Inventario',b.id,null,'Activo' from wm.branches b where b.code='S01'
  union all select 'Perfil inactivo de prueba','inactivo.s01@pruebas.test','Vendedor',b.id,'9899','Inactivo' from wm.branches b where b.code='S01'
 loop
  u:=gen_random_uuid();
  insert into auth.users (instance_id,id,aud,role,email,encrypted_password,email_confirmed_at,
   confirmation_token,recovery_token,email_change_token_new,email_change_token_current,email_change,email_change_confirm_status,
   reauthentication_token,phone_change,phone_change_token,is_sso_user,is_anonymous,raw_app_meta_data,raw_user_meta_data,created_at,updated_at)
  values ('00000000-0000-0000-0000-000000000000',u,'authenticated','authenticated',r.email,
   extensions.crypt(current_setting('pruebas.acceso'),extensions.gen_salt('bf')),now(),
   '','','','','',0,'','','',false,false,'{"provider":"email","providers":["email"]}'::jsonb,
   jsonb_build_object('full_name',r.full_name),now(),now());
  insert into auth.identities (id,provider_id,user_id,identity_data,provider,last_sign_in_at,created_at,updated_at)
  values (gen_random_uuid(),u::text,u,jsonb_build_object('sub',u::text,'email',r.email,'email_verified',true,'phone_verified',false),'email',now(),now(),now());
  insert into wm.profiles (full_name,email,role,status,system_access,user_id,branch_id,commission_pct,employee_code)
  values (r.full_name,r.email,r.role,r.status,true,u,r.branch_id,case when r.role='Vendedor' then 2+(right(r.code,1)::int%3)*0.5 else 0 end,r.code);
 end loop;
end $$;
insert into wm.profiles (id,full_name,role,status,system_access,branch_id,commission_pct,employee_code)
select ('70000000-0000-4000-8000-'||lpad(n::text,12,'0'))::uuid,'Vendedor externo ficticio '||n,
 'Vendedor','Activo',false,b.id,2.5,'990'||n from generate_series(1,2)n join wm.branches b on b.code='S0'||n;
update wm.branches set manager_id=(select id from wm.profiles where email='gerente.general@pruebas.test');

-- 5. Pedidos por el RPC público, todavía con stock de trabajo ------------------------
-- Cada teléfono es distinto; los clientes existentes conservan documento y teléfono.
create temporary table prueba_pedidos (
 n int primary key,order_id uuid,customer_id uuid,created_at timestamptz,sold_at timestamptz
) on commit drop;
create temporary table prueba_reloj on commit drop as
select (now() at time zone 'America/Caracas')::date as today,
 case when (now() at time zone 'America/Caracas')::time < time '09:01' then current_date-1 else current_date end as last_day;
do $$
declare v_n int; b record; v record; cust wm.customers; req jsonb; lines jsonb; response jsonb;
 oid uuid; ct timestamptz; sold timestamptz; last_day date;
begin
 select r.last_day into last_day from prueba_reloj r;
 for v_n in 1..60 loop
  cust:=null;
  if v_n%2=0 then
   select c.* into cust from wm.customers c join prueba_clientes pc on pc.customer_id=c.id where pc.n=v_n+40;
  end if;
  if cust.id is null then
   cust.name:='Cliente online ficticio '||v_n;
   cust.phone:='+58412009'||lpad(v_n::text,4,'0');
   cust.document:='V-'||(90000000+v_n)::text;
   cust.email:='online'||v_n||'@example.test';
   -- Los diez clientes nuevos de pedidos que se completarán se dan de alta para el POS.
   if v_n<=20 then
    insert into wm.customers (name,phone,document,email,city,branch_id,since,created_at,notes)
    values(cust.name,cust.phone,cust.document,cust.email,'Caracas',(select id from wm.branches where code='S01'),
     current_date-60,(current_date-60+time '09:00') at time zone 'America/Caracas','Alta ficticia para conversión online') returning * into cust;
   end if;
  end if;
  -- Evitar el caso intencional de cliente sin teléfono.
  if cust.phone is null then cust.phone:='+58412008'||lpad(v_n::text,4,'0'); end if;
  lines:='[]'::jsonb;
  for b in select * from wm.branches where code = case when v_n%2=0 then 'S02' else 'S01' end
           or (v_n%3=0 and code in ('S01','S02')) order by code loop
   select pv.* into v from wm.product_variants pv join wm.v_published_shop_products pub on pub.product_id=pv.product_id
   join wm.products p on p.id=pv.product_id
   where pv.is_active and pv.price>0 and not (p.tags && array['caso:agotado','caso:solo-valencia'])
   order by pv.sku offset (v_n*7) limit 1;
   if not found then raise exception 'No hay variante publicable para pedido %',v_n; end if;
   lines:=lines||jsonb_build_array(jsonb_build_object('variant_id',v.id::text,'branch_id',b.id::text,'quantity',1+v_n%2));
  end loop;
  req:=jsonb_build_object('request_id',gen_random_uuid()::text,
   'customer',jsonb_build_object('name',cust.name,'phone',cust.phone,'document',cust.document,'email',cust.email),
   'notes','Pedido ficticio de prueba '||v_n,'items',lines);
  response:=shop.crear_solicitud(req);
  if response->>'ok' is distinct from 'true' then raise exception 'Pedido % rechazado por RPC: %',v_n,response; end if;
  oid:=(response->'order'->>'order_id')::uuid;
  sold:=((last_day-(21-least(v_n,20))*2)+time '15:30') at time zone 'America/Caracas';
  ct:=case when v_n<=20 then sold-interval '1 day' when v_n between 21 and 30 then now()-interval '10 minutes'
       when v_n between 37 and 44 then now()-interval '2 hours' else now()-make_interval(days=>2+v_n%6) end;
  insert into prueba_pedidos values(v_n,oid,cust.id,ct,sold);
 end loop;
end $$;

select set_config('request.jwt.claims',json_build_object('sub',
 (select user_id from wm.profiles where role='Super Admin' and status='Activo' and system_access and user_id is not null order by created_at,id limit 1),
 'role','authenticated')::text,true);
grant select on prueba_pedidos to authenticated;
set local role authenticated;
do $$
declare r record;
begin
 for r in select * from pg_temp.prueba_pedidos order by n loop
  if r.n<=20 or r.n between 37 and 48 or r.n>=55 then perform wm.online_order_accept(r.order_id,'[]'::jsonb); end if;
  if r.n between 49 and 54 then perform wm.online_order_reject(r.order_id,'Solicitud ficticia rechazada: demostración.'); end if;
  if r.n>=55 then perform wm.online_order_cancel(r.order_id,'Cliente ficticio canceló el retiro.'); end if;
 end loop;
end $$;
reset role;

-- 6. Agenda única cronológica: 1.500 ventas físicas y una conversión por sucursal -------
create temporary table prueba_agenda (
 seq int primary key,retail_n int,branch_id uuid,order_id uuid,customer_id uuid,sold_at timestamptz
) on commit drop;
with days as (
 select d::date as day,
  (4+case when extract(isodow from d) in (6,7) then 4 else 0 end+
   case when d::date>=current_date-29 then 9 else 0 end)::numeric as weight
 from prueba_reloj r cross join lateral generate_series((r.today-179)::timestamp,r.last_day::timestamp,interval '1 day')d
), cumulative as (
 select day, sum(weight) over(order by day) as upto, sum(weight) over() as total from days
), chosen as (
 select n, (select day from cumulative where upto/total >= (n-0.5)/1500.0 order by day limit 1) as day
 from generate_series(1,1500)n
), numbered as (
 select *,row_number() over(partition by day order by n) as pos,count(*) over(partition by day) as cnt from chosen
), retail as (
 select n as retail_n,(select id from wm.branches where code='S0'||(1+case when n%10<5 then 0 when n%10<8 then 1 else 2 end)) as branch_id,
 null::uuid order_id,null::uuid customer_id,
 ((day+time '09:00') at time zone 'America/Caracas') +
 (least(35940,case when day=current_date then greatest(60,extract(epoch from ((now() at time zone 'America/Caracas')::time-time '09:00'))::int-30) else 35940 end)
  *pos/(cnt+1))*interval '1 second' as sold_at from numbered
), conversions as (
 select null::int retail_n,i.branch_id,p.order_id,p.customer_id,p.sold_at
 from prueba_pedidos p join wm.online_order_items i on i.order_id=p.order_id where p.n<=20 group by p.order_id,p.customer_id,p.sold_at,i.branch_id
), all_events as (select * from retail union all select * from conversions)
insert into prueba_agenda select row_number() over(order by sold_at,retail_n nulls last,branch_id)::int,* from all_events;
create temporary table prueba_ventas (sale_id uuid primary key,seq int,retail_n int,sold_at timestamptz) on commit drop;
grant select on prueba_agenda,prueba_productos,prueba_clientes to authenticated;
grant insert,select on prueba_ventas to authenticated;

-- Helper temporal SECURITY INVOKER: mismo recorrido RLS/JWT que el POS.
create function pg_temp.prueba_vender(p_seq int) returns void language plpgsql as $f$
declare a record; v record; cid uuid; seller uuid; it jsonb:='[]'::jsonb; pays jsonb; cs jsonb;
 rate numeric; discount numeric:=0; subtotal numeric:=0; total numeric; initial numeric;
 method text; currency text; ref text; qty int; k int; rank_n int; product uuid; candidates int;
 s wm.sales; roll int; half numeric;
begin
 select * into strict a from pg_temp.prueba_agenda where seq=p_seq;
 select er.rate into strict rate from wm.exchange_rates er where er.effective_date=(a.sold_at at time zone 'America/Caracas')::date;
 select id into seller from wm.profiles where branch_id=a.branch_id and role='Vendedor' and status='Activo' and system_access
 order by employee_code offset (p_seq%2) limit 1;
 if a.order_id is not null then
  cid:=a.customer_id;
  select jsonb_agg(jsonb_build_object('variant_id',oi.variant_id,'description',oi.product_name||' · '||oi.variant_label,
    'quantity',oi.quantity,'unit_price',oi.unit_price,'cost',pv.cost) order by oi.sku),sum(oi.quantity*oi.unit_price)
   into it,subtotal from wm.online_order_items oi join wm.product_variants pv on pv.id=oi.variant_id
   where oi.order_id=a.order_id and oi.branch_id=a.branch_id;
 else
  if a.retail_n%20<17 then
   select pc.customer_id into cid from pg_temp.prueba_clientes pc where pc.n=
    case when a.retail_n%25=0 then 381+a.retail_n%20
         when a.retail_n<=300 then 351+a.retail_n%50 else 1+floor(random()*350)::int end;
  end if;
  select count(*) into candidates from pg_temp.prueba_productos pp join wm.products p on p.id=pp.product_id where p.is_active;
  for k in 1..(1+floor(random()*4)::int) loop
   -- Zipf aproximado: el cubo concentra demanda en una colección completa/publicable.
   -- Los primeros puestos son conjuntos y prendas con fotos; los casos borde también reciben ventas.
   -- El orden por hash mezcla departamentos: ambos ecommerce tienen «más vendidos».
   rank_n:=floor(power(random(),2.5)*candidates)::int;
   select pp.product_id into product from pg_temp.prueba_productos pp join wm.products p on p.id=pp.product_id
    where p.is_active order by case when pp.n between 61 and 100 then 0 else 1 end,hashtext('demanda:'||pp.n),pp.n offset rank_n limit 1;
   qty:=case when exists(select 1 from wm.customers where id=cid and document like 'J-%') then 2+floor(random()*9)::int else 1+floor(random()*3)::int end;
   select pv.*,p.name into v from wm.product_variants pv join wm.products p on p.id=pv.product_id
    join wm.inventory i on i.variant_id=pv.id and i.branch_id=a.branch_id
    where pv.product_id=product and pv.is_active and pv.price>0 and i.quantity-wm.online_held(pv.id,a.branch_id)>=qty
    and not exists(select 1 from jsonb_array_elements(it) x where x->>'variant_id'=pv.id::text)
    order by random(),pv.sku limit 1;
   if not found then continue; end if;
   it:=it||jsonb_build_array(jsonb_build_object('variant_id',v.id,'description',concat_ws(' · ',v.name,v.color,v.size),
     'quantity',qty,'unit_price',v.price,'cost',v.cost));
   subtotal:=subtotal+qty*v.price;
  end loop;
  if jsonb_array_length(it)=0 then raise exception 'No se encontró stock para venta %',p_seq; end if;
  if a.retail_n%10=0 then discount:=case when a.retail_n%20=0 then 10 else 5 end; end if;
 end if;
 total:=round(subtotal-round(subtotal*discount/100,2),2);
 ref:='PRU-'||lpad(p_seq::text,7,'0');
 roll:=coalesce(a.retail_n,p_seq)%100;
 method:=case when roll<25 then 'Efectivo USD' when roll<50 then 'Pago Móvil' when roll<64 then 'Zelle'
  when roll<73 then 'Tarjeta débito' when roll<78 then 'Transferencia' when roll<82 then 'Efectivo VES'
  when roll<85 then 'Binance' when roll<93 then 'Mixto' else 'Cashea' end;
 if method='Mixto' then
  half:=round(total/2,2);
  pays:=jsonb_build_array(jsonb_build_object('method','Efectivo USD'::text,'currency','USD'::text,'amount',half,'amount_usd',half),
   jsonb_build_object('method','Pago Móvil'::text,'currency','VES'::text,'amount',round((total-half)*rate,2),'amount_usd',total-half,'reference',ref));
 elsif method='Cashea' then
  initial:=case when roll=99 and coalesce(a.retail_n,p_seq)%200=99 then total
                when roll in (94,95,98,99) then 0 else round(total*0.4,2) end;
  pays:='[]'::jsonb;
  if initial>0 then pays:=pays||jsonb_build_array(jsonb_build_object('method','Pago Móvil'::text,'currency','VES'::text,
    'amount',round(initial*rate,2),'amount_usd',initial,'reference',ref)); end if;
  if total>initial then pays:=pays||jsonb_build_array(jsonb_build_object('method','Cashea'::text,'currency','USD'::text,
    'amount',total-initial,'amount_usd',total-initial,'reference',ref)); end if;
  cs:=jsonb_build_object('reference',ref,'initial_amount',initial,'financed_amount',total-initial,
    'commission_pct',0,'channel',case when roll>=98 then 'online' else 'tienda' end);
 else
  select pm.currency into strict currency from wm.payment_methods pm where pm.name=method;
  pays:=jsonb_build_array(jsonb_build_object('method',method,'currency',currency,
   'amount',case when currency='VES' then round(total*rate,2) else total end,'amount_usd',total,'reference',ref));
 end if;
 s:=wm.create_sale(a.branch_id,cid,pays,discount,rate,it,'Pagada',cs,seller,null,a.order_id);
 insert into pg_temp.prueba_ventas values(s.id,p_seq,a.retail_n,a.sold_at);
end $f$;
set local role authenticated;
do $$
declare r record;
begin
 for r in select seq from pg_temp.prueba_agenda order by sold_at,seq loop perform pg_temp.prueba_vender(r.seq); end loop;
end $$;
reset role;

-- Fechas dependientes: sale_items no tiene created_at en el esquema actual.
update wm.sales s set created_at=v.sold_at from prueba_ventas v where v.sale_id=s.id;
update wm.sale_payments p set created_at=s.created_at from wm.sales s where s.id=p.sale_id;
update wm.cashea_orders c set created_at=s.created_at,
 settled_at=case when c.status='cobrada' then s.created_at else c.settled_at end from wm.sales s where s.id=c.sale_id;
update wm.customer_events e set occurred_at=s.created_at from wm.sales s where e.title='Compra '||s.invoice_number;
update wm.audit_log l set created_at=s.created_at from wm.sales s where l.action='Registró la venta '||s.invoice_number;
-- 23 anuladas (~1,5%) y 15 reembolsos (1%); el trigger anula sus órdenes Cashea.
update wm.sales s set status=case when v.retail_n%64=0 then 'Anulada' else 'Reembolso' end
 from prueba_ventas v where v.sale_id=s.id and (v.retail_n%64=0 or v.retail_n%100=95);
-- Conciliación idéntica a settleCasheaOrder: depósito = financiado − comisión; neto = depósito.
with pending as (
 select c.id,row_number() over(order by c.created_at,c.reference) as rn,count(*) over() as total
 from wm.cashea_orders c where c.status='pendiente' and c.created_at<now()-interval '15 days'
), amounts as (
 select c.id,case when c.channel='online' then 6::numeric else 4::numeric end as pct,
 round(c.financed_amount*(case when c.channel='online' then 0.06 else 0.04 end),2) as fee
 from wm.cashea_orders c join pending p on p.id=c.id where p.rn<=round(p.total*0.7)
)
update wm.cashea_orders c set status='cobrada',commission_pct=a.pct,commission_amount=a.fee,
 settled_amount=round(c.financed_amount-a.fee,2),net_amount=round(c.financed_amount-a.fee,2),
 settled_at=c.created_at+interval '12 days',notes='Depósito ficticio conciliado.' from amounts a where c.id=a.id;

-- Estado temporal de pedidos: los vigentes terminan con 24 h/48 h por delante.
update wm.online_orders o set created_at=p.created_at,
 accepted_at=case when o.accepted_at is not null then p.created_at+interval '20 minutes' end,
 soft_expires_at=case when p.n between 21 and 30 then now()+interval '24 hours' else p.created_at+interval '30 minutes' end,
 firm_expires_at=case when p.n<=20 then p.sold_at+interval '1 hour' when p.n between 37 and 44 then now()+interval '48 hours'
                     when o.accepted_at is not null then p.created_at+interval '24 hours' end,
 closed_at=case when p.n<=20 then p.sold_at when o.closed_at is not null then p.created_at+interval '1 hour' end,
 customer_id=p.customer_id from prueba_pedidos p where p.order_id=o.id;
update wm.online_order_items oi set created_at=o.created_at,
 released_at=case when oi.released_at is not null then o.closed_at end from wm.online_orders o where o.id=oi.order_id;
update wm.audit_log l set created_at=coalesce(o.closed_at,o.accepted_at,o.created_at)
 from wm.online_orders o where l.action in ('Aceptó el pedido online '||o.number,'Rechazó el pedido online '||o.number,'Canceló el pedido online '||o.number);

-- 7. Saldos finales: hash del SKU estable (no UUID), mínimos y casos borde ---------------
with desired as (
 select i.id, p.tags,b.code,
  (hashtextextended(v.sku||':'||b.code,42)&2147483647) as h
 from wm.inventory i join wm.product_variants v on v.id=i.variant_id
 join wm.products p on p.id=v.product_id join wm.branches b on b.id=i.branch_id
)
update wm.inventory i set reserved=0,quantity=case
 when 'caso:agotado'=any(d.tags) then 0
 when 'caso:solo-valencia'=any(d.tags) and d.code<>'S03' then 0
 when d.h%100<8 then 0
 when d.h%100<18 then 1+d.h%2
 else i.min_stock+(d.h%case when d.code='S01' then 21 when d.code='S02' then 11 else 8 end)::int end
from desired d where d.id=i.id;
-- Preservar todos los apartados vigentes (pedidos usan variantes distintas y pequeñas cantidades).
update wm.inventory i set quantity=greatest(i.quantity,h.held)
 from (select variant_id,branch_id,sum(held)::int held from wm.online_holds group by variant_id,branch_id)h
 where h.variant_id=i.variant_id and h.branch_id=i.branch_id;

-- El alta de un cliente precede a su primera compra, incluso al generar historia retroactiva.
with first_sales as (select customer_id,min(created_at) as first_sale from wm.sales where customer_id is not null group by customer_id)
update wm.customers c set since=least(c.since,(f.first_sale at time zone 'America/Caracas')::date-1),
 created_at=least(c.created_at,f.first_sale-interval '1 day') from first_sales f where f.customer_id=c.id;
-- Segmentos basados sólo en compras pagadas; nunca dar VIP por una venta anulada.
with totals as (
 select c.id,count(s.id) as count_sales,coalesce(sum(s.total),0) as spent,max(s.created_at) as last_sale
 from wm.customers c left join wm.sales s on s.customer_id=c.id and s.status='Pagada' group by c.id
)
update wm.customers c set segment=case when t.last_sale<now()-interval '90 days' then 'Inactivo'
 when t.spent>=700 then 'VIP' when t.count_sales>=3 then 'Frecuente' else 'Nuevo' end from totals t where t.id=c.id;

-- 8. Cierres: 43 días × S01/S02, después de conciliar y fechar todas las ventas ----------
set local role authenticated;
do $$
declare b record; d date; preview jsonb; counted jsonb; note text;
begin
 for b in select id from wm.branches where code in ('S01','S02') order by code loop
  for d in select current_date-n from generate_series(2,44)n order by 1 loop
   preview:=wm.daily_closure_preview(b.id,d);
   select jsonb_agg(jsonb_build_object('source',r->>'source','method',r->>'method','currency',r->>'currency',
    'amount',(r->>'expected')::numeric+case when extract(day from d)::int%10=0 and r->>'source'='sale'
     and r->>'method'='Efectivo USD' then 1::numeric else 0::numeric end)) into counted
   from jsonb_array_elements(preview->'rows')r;
   note:=case when extract(day from d)::int%10=0 then 'Diferencia ficticia de USD 1 en efectivo para revisar arqueo.' else 'Cierre ficticio sin novedades.' end;
   perform wm.close_daily(b.id,d,counted,note);
  end loop;
 end loop;
end $$;
reset role;
update wm.daily_closures set created_at=(business_date+time '19:30') at time zone 'America/Caracas',
 snapshot=jsonb_set(snapshot,'{captured_at}',to_jsonb((business_date+time '19:30') at time zone 'America/Caracas'));
update wm.audit_log l set created_at=c.created_at from wm.daily_closures c join wm.branches b on b.id=c.branch_id
 where l.action='Guardó cierre diario '||c.business_date::text||' para sucursal '||b.name;

-- Comprobaciones de los contratos de la propia muestra: un fallo revierte todo.
do $$
begin
 if (select count(*) from wm.products)<>123 or (select count(*) from wm.online_orders)<>60
    or (select count(*) from wm.product_variants)<>1952 or (select count(*) from wm.customers)<>410
    or (select count(*) from wm.sales)<>1526 then raise exception 'Conteos inesperados en el seed'; end if;
 if exists(select 1 from wm.products p join wm.v_published_shop_products pub on pub.product_id=p.id
           where p.tags && array['caso:incompleto','caso:inactivo','caso:oculto','caso:categoria-inactiva','caso:marca-inactiva']) then
  raise exception 'Un caso no publicable apareció publicado'; end if;
 if exists(select 1 from wm.inventory where quantity<0 or reserved<>0) then raise exception 'Saldo de inventario inválido'; end if;
 if (select count(*) from wm.online_orders where status='completada')<>20 then raise exception 'Faltan conversiones de pedidos'; end if;
 if (select count(*) from wm.daily_closures)<>86 then raise exception 'Faltan cierres'; end if;
 if exists(select 1 from (select created_at,lag(created_at) over(order by invoice_number) as previous from wm.sales)s
           where s.created_at<s.previous) then raise exception 'Facturas fuera de orden cronológico'; end if;
 if exists(select 1 from wm.products p where 'caso:variante-inactiva'=any(p.tags)
           and not exists(select 1 from wm.product_variants v where v.product_id=p.id and not v.is_active)) then
  raise exception 'Caso de variante inactiva sin variante desactivada'; end if;
 if exists(select 1 from wm.inventory i join wm.product_variants v on v.id=i.variant_id
           join wm.products p on p.id=v.product_id join wm.branches b on b.id=i.branch_id
           where ('caso:agotado'=any(p.tags) and i.quantity<>0)
              or ('caso:solo-valencia'=any(p.tags) and b.code<>'S03' and i.quantity<>0)) then
  raise exception 'Un caso de stock perdió su estado final'; end if;
 if (select count(*) from wm.v_online_orders where status='solicitada' and effective_status='solicitada')<>10
  or (select count(*) from wm.v_online_orders where status='solicitada' and effective_status='vencida')<>6
  or (select count(*) from wm.v_online_orders where status='aceptada' and effective_status='aceptada')<>8
  or (select count(*) from wm.v_online_orders where status='aceptada' and effective_status='vencida')<>4 then
  raise exception 'Distribución inesperada de pedidos vigentes/vencidos'; end if;
end $$;
analyze wm.products;
analyze wm.product_variants;
analyze wm.product_attribute_values;
analyze wm.inventory;
analyze wm.customers;
analyze wm.sales;
analyze wm.sale_items;
analyze wm.sale_payments;
analyze wm.customer_events;
analyze wm.online_orders;
analyze wm.online_order_items;
commit;
\echo 'Datos ficticios cargados. Ejecuta fotos.mjs para generar las imágenes.'
