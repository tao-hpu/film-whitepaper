"""从三条获授权的 24 fps 影片提取例题。用法见 CLAUDE.md。区间右开，切点均为零起帧。"""
from pathlib import Path
import subprocess as sp, json, sys, itertools
from concurrent.futures import ThreadPoolExecutor

sources = dict(zip(('v2','v3','final'),sys.argv[1:],strict=True))
out=Path('public/clips')
out.mkdir(exist_ok=True,parents=True)
tasks={}
def add(name,pieces,audio=None):
    assert name not in tasks
    tasks[name]=(pieces,audio)
def render(name):
    pieces,audio=tasks[name]
    cmd=['ffmpeg','-nostdin','-v','error','-y']
    filters=[]
    lengths=[]
    for k,(src,first,end,*fx) in enumerate(pieces):
        count=end-first
        assert count>0
        lengths.append(count)
        cmd+=['-threads','2','-ss',str(first/24),'-t',str(count/24),'-i',sources[src]]
        filters.append(f'[{k}:v]trim=end_frame={count},setpts=PTS-STARTPTS,'+''.join(x+',' for x in fx)+f'scale=960:540:flags=lanczos,setsar=1[v{k}]')
    total=sum(lengths)
    filters.append(''.join(f'[v{i}]' for i in range(len(pieces)))+f'concat=n={len(pieces)}:v=1:a=0,setpts=N/(24*TB)[out]')
    if audio:
        src,start=audio
        cmd+=['-ss',str(start/24),'-t',str(total/24),'-i',sources[src]]
        filters.append(f'[{len(pieces)}:a]atrim=end_sample={total*2000},asetpts=PTS-STARTPTS,afade=t=in:d=0.012,afade=t=out:st={total/24-0.025}:d=0.025[sound]')
    cmd+=['-filter_complex_threads','2','-filter_complex',';'.join(filters),'-map','[out]']
    if audio:cmd+=['-map','[sound]','-c:a','aac','-b:a','144k']
    target=out/(name+'.mp4')
    sp.run(cmd+['-map_metadata','-1','-threads','3','-c:v','libx264','-g','12','-crf','20','-preset','veryfast','-pix_fmt','yuv420p','-r','24','-movflags','+faststart',str(target)],check=True)
    info=json.loads(sp.check_output(['ffprobe','-v','error','-show_entries','stream=nb_frames,duration,codec_type,avg_frame_rate','-of','json',str(target)]))['streams']
    assert int(info[0]['nb_frames'])==total and info[0]['avg_frame_rate']=='24/1' and len(info)==(2 if audio else 1),(info,name,total)
    assert all(abs(float(t['duration'])-total/24)<.002 for t in info),(info,name,total)
    print(name,total,flush=True)
    return name,{'n':total,'a':bool(audio)}
# 课堂示范保留声音的片内时点。比较节拍时，始终围绕同一刀覆盖画面。
for n in range(15):
    for edge in (['head','tail'] if n not in (0,14) else ['head']):
        first=1296-(n+1)//2
        start=1289 if edge=='head' else 1303-n
        add('look-'+str(n)+('t' if edge=='tail' else ''),
            [('v2',1248,first)]+([('v3',start,start+n)] if n else [])+[('v2',first+n,1332)],('v2',1248))
add('punch',[('v2',1248,1296),('v2',1296,1332,'crop=832:468:80:0')],('v2',1248))
for flip in (0,1):
    add('axis-'+str(flip),[('final',220,260),('final',260,309,'hflip' if flip else 'null')],('final',220))
for delta in [-6,0,6]:
    add('hat-'+str(delta+6),[('final',740,758),('final',758+delta,787,'crop=864:486:120:62')])
add('pov',[('final',36,220)],('final',36))
add('cup',[('final',4464,4612)])
add('nocup',[('final',4464,4500),('final',4547,4612)])
for at in [340,346,352,358]:
    add('j-'+str(at-340),[('final',309-(at-322),309),('final',at,406)],('final',322))
for at in [68,74,80,86]:
    add('l-'+str(92-at),[('final',36,at),('final',86,86+122-at)],('final',36))
shots={'a':(1971,2007),'b':(2028,2064),'c':(1879,1915)}
for order in itertools.permutations(shots):
    add('order-'+''.join(order),[('final',*shots[k]) for k in order])
add('horizon',[('final',2126,2310)])
add('glance',[('final',1965,2105)])
add('street',[('final',2310,2376)])
add('sunset',[('final',2376,2487)])
add('dodge',[('final',2680,2776)])
add('reveal',[('final',4327,4424)])
if __name__=='__main__':
    with ThreadPoolExecutor(max_workers=3) as pool:
        meta=dict(pool.map(render,tasks))
    Path('src/clips.json').write_text(json.dumps(meta,indent=2)+'\n')
