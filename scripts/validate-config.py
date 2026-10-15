#!/usr/bin/env python3
import json,sys,re
from pathlib import Path
if len(sys.argv)!=2:
 print('Uso: python3 scripts/validate-config.py CONFIG.json');sys.exit(2)
data=json.loads(Path(sys.argv[1]).read_text(encoding='utf-8'))
errors=[]
for key in ('project','infrastructure','modules','workflow'):
 if not isinstance(data.get(key),dict):errors.append('Falta objeto '+key)
p=data.get('project',{});i=data.get('infrastructure',{});w=data.get('workflow',{});m=data.get('modules',{})
if not isinstance(p.get('name'),str) or len(p.get('name',''))<2:errors.append('Nombre inválido')
if not re.fullmatch(r'[a-z0-9]+(?:-[a-z0-9]+)*',p.get('slug','')):errors.append('Slug inválido')
if p.get('type') not in ('corporate','restaurant','services','catalog','other'):errors.append('Tipo inválido')
if i.get('database') not in ('supabase','postgresql','mysql'):errors.append('BD inválida')
if i.get('hosting') not in ('vercel','vps','other'):errors.append('Hosting inválido')
if i.get('repository')!='private':errors.append('Repo no privado')
if w.get('phase') not in ('questionnaire','infrastructure','base','validation','design','production'):errors.append('Fase inválida')
if not isinstance(w.get('designApproved'),bool):errors.append('Aprobación inválida')
if not isinstance(m,dict) or any(not isinstance(x,bool) for x in m.values()):errors.append('Módulos inválidos')
if m.get('qr_menu') and not m.get('restaurant_menu'):errors.append('QR necesita menú restaurante')
if any(x in json.dumps(data).lower() for x in ('service_role_key','private_key','api_token','secret_key')):errors.append('Posible secreto')
dependencies={'lead_management':['contact_forms'],'menu_whatsapp_share':['restaurant_menu','whatsapp_contact'],'guest_registration':['restaurant_menu'],'satisfaction_surveys':['guest_registration']}
for feature,deps in dependencies.items():
 if m.get(feature):
  for dep in deps:
   if not m.get(dep):errors.append(feature+' necesita '+dep)
if errors:print('ERROR: '+'; '.join(errors));sys.exit(1)
print('OK: configuración válida')
