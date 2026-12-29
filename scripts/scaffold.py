#!/usr/bin/env python3
import argparse,json,shutil,subprocess,sys
from pathlib import Path
a=argparse.ArgumentParser()
a.add_argument('--config',required=True);a.add_argument('--output',required=True)
args=a.parse_args()
root=Path(__file__).resolve().parent.parent
r=subprocess.run([sys.executable,str(root/'scripts/validate-config.py'),args.config])
if r.returncode:sys.exit(r.returncode)
dest=Path(args.output).resolve()
if dest.exists():sys.exit('Destino existente; no sobrescribir')
shutil.copytree(root/'starter',dest)
config=json.loads(Path(args.config).read_text(encoding='utf-8'))
(dest/'project.config.json').write_text(json.dumps(config,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
identity={'name':config['project']['name'],'locale':config['project'].get('locale','es-CL')}
(dest/'identity.json').write_text(json.dumps(identity,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
(dest/'docs').mkdir(exist_ok=True)
(dest/'docs/STATUS.md').write_text('# Estado\n\nStarter técnico creado; falta implementar autenticación, CMS y módulos. No apto para producción.\n')
p=dest/'package.json';package=json.loads(p.read_text());package['name']=config['project']['slug'];p.write_text(json.dumps(package,indent=2)+'\n')
print('Starter creado en',dest)
