"""make_thumb.py <frames_dir> <out_base> <static_idx> <video_start> <crop x,y,w,h> [video_crop x,y,w,h]"""
import sys, subprocess
from PIL import Image
d, out, si, vs, crop = sys.argv[1], sys.argv[2], int(sys.argv[3]), int(sys.argv[4]), sys.argv[5]
vcrop = sys.argv[6] if len(sys.argv) > 6 else crop
x, y, w, h = map(int, crop.split(','))
im = Image.open(f'{d}/f{si:04d}.png').convert('RGB').crop((x, y, x + w, y + h)).resize((1024, 1024), Image.LANCZOS)
im.save(out + '.png', optimize=True)
vx, vy, vw, vh = map(int, vcrop.split(','))
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-framerate', '30', '-start_number', str(vs), '-i', f'{d}/f%04d.png', '-frames:v', '150',
                '-vf', f'crop={vw}:{vh}:{vx}:{vy},scale=720:720:flags=lanczos,format=yuv420p',
                '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '21', '-movflags', '+faststart', '-an', out + '.mp4'], check=True)
print('ok', out)
