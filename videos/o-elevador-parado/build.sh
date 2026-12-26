#!/bin/sh
# Refaz o filme. sh build.sh (voz provisória), sh build.sh narracao.m4a (a gravação fica no Drive, não aqui) ou sh build.sh --tempo (voz já cortada em voz/)
set -e
P=$(cd "$(dirname "$0")" && pwd); export LIB=${LIB:-$HOME/lemo-opuscar}; PY="$LIB/.venv/bin/python"
A=${1:-}; cd "$P"; mkdir -p voz out
if [ -n "$A" ] && [ "$A" != --tempo ]; then ffmpeg -loglevel error -y -i "$A" -ac 1 -ar 48000 -af "highpass=f=80,afftdn=nr=10:nf=-52,equalizer=f=300:t=q:w=1:g=-2,equalizer=f=3200:t=q:w=0.8:g=4,highshelf=f=6000:g=3,acompressor=threshold=-24dB:ratio=2.5:attack=10:release=160:makeup=2,deesser=i=0.3" out/voz.wav; A=out/voz.wav; fi
"$PY" voz.py $A >/dev/null; node cues.mjs; "$PY" som.py & S=$!
wait $S; (cd "$LIB" && node core/render/video.mjs "$P" --fps 30 --size 1080x1920 --workers 4 --out "$P/out/video.mp4")
"$PY" srt.py
M=$(ffmpeg -hide_banner -i out/mix.wav -af loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json -f null - 2>&1 | tr -d '\n' | sed 's/.*{/{/;s/}.*/}/')
f() { echo "$M" | sed "s/.*\"$1\" : \"\([^\"]*\)\".*/\1/"; }
ffmpeg -y -loglevel error -i out/video.mp4 -i out/mix.wav -af "loudnorm=I=-14:TP=-1.5:LRA=11:measured_I=$(f input_i):measured_TP=$(f input_tp):measured_LRA=$(f input_lra):measured_thresh=$(f input_thresh):offset=$(f target_offset),aresample=48000" -c:v libx264 -crf 19 -preset fast -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart o-elevador-parado.mp4
ffmpeg -y -loglevel error -ss 1 -i o-elevador-parado.mp4 -frames:v 1 -q:v 2 poster.jpg
