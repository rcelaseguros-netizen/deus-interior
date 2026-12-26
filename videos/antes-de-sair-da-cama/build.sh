#!/bin/sh
# Refaz o filme. Com a sua voz: ponha os .wav em voz/ (nomes em lines.json) e rode: sh build.sh --tempo
set -e
P=$(cd "$(dirname "$0")" && pwd); export LIB=${LIB:-$HOME/lemo-opuscar}; PY="$LIB/.venv/bin/python"
cd "$P"; "$PY" voz.py $1 >/dev/null; node cues.mjs; "$PY" som.py & S=$!
wait $S; (cd "$LIB" && node core/render/video.mjs "$P" --fps 30 --size 1080x1920 --workers 4 --out "$P/out/video.mp4")
"$PY" srt.py
M=$(ffmpeg -hide_banner -i out/mix.wav -af loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json -f null - 2>&1 | tr -d '\n' | sed 's/.*{/{/;s/}.*/}/')
f() { echo "$M" | sed "s/.*\"$1\" : \"\([^\"]*\)\".*/\1/"; }
ffmpeg -y -loglevel error -i out/video.mp4 -i out/mix.wav -af "loudnorm=I=-14:TP=-1.5:LRA=11:measured_I=$(f input_i):measured_TP=$(f input_tp):measured_LRA=$(f input_lra):measured_thresh=$(f input_thresh):offset=$(f target_offset),aresample=48000" -c:v libx264 -crf 19 -preset fast -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart antes-de-sair-da-cama.mp4
ffmpeg -y -loglevel error -ss 1 -i antes-de-sair-da-cama.mp4 -frames:v 1 -q:v 2 poster.jpg
