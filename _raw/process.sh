#!/bin/zsh
# Cut web-ready muted loops + posters from downloaded films.
# Usage: ./process.sh   (run from _raw/)
set -e
OUT="../site/media"
mkdir -p "$OUT"
for f in ./*.mp4; do
  b="${f#./}"; id="${b%.mp4}"
  dur=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$f")
  w=$(ffprobe -v error -select_streams v:0 -show_entries stream=width -of csv=p=0 "$f")
  h=$(ffprobe -v error -select_streams v:0 -show_entries stream=height -of csv=p=0 "$f")
  # loop start: 30% in (min 1s), length 6s (or less for very short clips)
  start=$(python3 -c "d=$dur; print(max(1.0, round(d*0.3,2)) if d>9 else 0.5)")
  len=$(python3 -c "d=$dur; print(6 if d>8 else round(d-1,2))")
  if [ "$h" -gt "$w" ]; then scale="scale=540:-2"; else scale="scale=960:-2"; fi
  ffmpeg -v error -y -ss "$start" -i "$f" -t "$len" -an -vf "$scale,fps=24" \
    -c:v libx264 -preset slow -crf 30 -pix_fmt yuv420p -movflags +faststart "$OUT/$id.mp4"
  pstart=$(python3 -c "print($start + 1.5)")
  ffmpeg -v error -y -ss "$pstart" -i "$f" -frames:v 1 -vf "$scale" -q:v 4 "$OUT/$id.jpg"
  echo "$id ${w}x${h} dur=$dur -> $(du -h "$OUT/$id.mp4" | cut -f1)"
done
