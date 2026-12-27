// Puts the current mix on the pictures already rendered, without rendering or re-encoding them
import { execFileSync } from "child_process"; import fs from "fs";
for (const [v, o] of [["output/work/picture.mp4", "Master"], ["output/work/picture_light.mp4", "Upload"]]) {
  if (!fs.existsSync(v)) continue;
  execFileSync("ffmpeg", ["-y", "-v", "error", "-i", v, "-i", "assets/audio/master_mix.wav", "-map", "0:v:0", "-map", "1:a:0", "-c:v", "copy", "-bsf:v", "h264_metadata=colour_primaries=1:transfer_characteristics=1:matrix_coefficients=1:video_full_range_flag=0", "-c:a", "aac", "-b:a", "320k", "-ar", "48000", "-t", "90", "-metadata", "title=Google Search Console: 7 Powerful SEO Tricks", "-metadata:s:a:0", "language=hin", "-movflags", "+faststart", `output/Google_Search_Console_7_Tricks_${o}.mp4`]);
}
