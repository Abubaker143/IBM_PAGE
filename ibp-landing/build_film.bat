@echo off
REM Optional: Merge vid_1..vid_4 into ONE normalized all-keyframe (-g 1) film_master.mp4
REM Requires ffmpeg installed: winget install ffmpeg

where ffmpeg >nul 2>nul
if errorlevel 1 (
  echo ffmpeg not found. Install it with: winget install ffmpeg
  exit /b 1
)

echo Merging vid_1.mp4 -^> vid_2.mp4 -^> vid_3.mp4 -^> vid_4.mp4 with smooth crossfade...
ffmpeg -y ^
  -i "media\vid_1.mp4" -i "media\vid_2.mp4" -i "media\vid_3.mp4" -i "media\vid_4.mp4" ^
  -filter_complex "^
    [0:v]crop=iw:ih*0.88,scale=1280:720:flags=lanczos,fps=24,setsar=1[v0];^
    [1:v]crop=iw:ih*0.88,scale=1280:720:flags=lanczos,fps=24,setsar=1[v1];^
    [2:v]crop=iw:ih*0.88,scale=1280:720:flags=lanczos,fps=24,setsar=1[v2];^
    [3:v]scale=1280:720:flags=lanczos,fps=24,setsar=1[v3];^
    [v0][v1]xfade=transition=fade:duration=0.3:offset=3.732[x1];^
    [x1][v2]xfade=transition=fade:duration=0.3:offset=7.464[x2];^
    [x2][v3]xfade=transition=fade:duration=0.3:offset=11.196[outv]" ^
  -map "[outv]" -an -c:v libx264 -g 1 -keyint_min 1 -crf 24 -preset slow -pix_fmt yuv420p -movflags +faststart "media\film_master.mp4"
echo Done! Output written to media\film_master.mp4
