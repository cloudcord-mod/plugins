from pathlib import Path
import subprocess,sys,re,shutil,hashlib
root=Path(sys.argv[1]).resolve()
sha=subprocess.check_output(['git','-C',root,'rev-parse','HEAD'],text=True).strip()
url='https://github.com/cloudcord-mod/hub/blob/'+sha+'/'
seen=set()
for page in sorted((root/'plugins').glob('*/*/*/*/README.md')):
    dest=page.relative_to(root/'plugins')
    assert dest.parts[0] in ('desktop','mobile')
    dest.parent.mkdir(parents=True,exist_ok=True)
    def link(match):
        target=match[1]
        original=url+target
        if not target.endswith('.cx'):
            return ']('+original+')'
        src=root/target
        local=dest.parent/src.name
        assert local not in seen
        seen.add(local)
        shutil.copyfile(src,local)
        assert local.read_bytes()==src.read_bytes()
        return ']('+src.name+') · [Source]('+original+')'
    text=re.sub(r'\]\(\.\./\.\./\.\./\.\./\.\./([^)]+)\)',link,page.read_text(encoding='utf8'))
    if dest.as_posix()=='mobile/larp/cloudcord/regular/README.md':
        text+='\n[Installable FakeOrbs build](../../../../builds/cloudcord.fakeorbs/)\n'
    if dest.as_posix()=='mobile/tools/nexpid/regular/README.md':
        text+='\n[CloudSync by nexpid](https://revenge.nexpid.xyz/cloud-sync/)\n'
    dest.write_text(text,encoding='utf8')
for notice in (root/'examples/cx/catalog/plugins').glob('*.NOTICE.md'):
    out=Path('credits')/notice.name
    out.parent.mkdir(exist_ok=True)
    out.write_text(notice.read_text(encoding="utf8").replace('../../../../desktop/',url+'desktop/'),encoding='utf8')
shutil.copyfile(root/'desktop/client/LICENSE','credits/GPL-3.0.txt')
shutil.copyfile(root/'license','credits/CloudCord.txt')
print(len(seen),'verified CX paths')

