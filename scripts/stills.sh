#!/bin/sh
set -eu
mkdir -p public/stills
still(){
  ffmpeg -nostdin -loglevel error -y -ss "$2" -i "public/clips/$1.mp4" -frames:v 1 -q:v 2 "public/stills/$3.jpg"
}
still horizon 6.375 cover
still look-14 1.42 01
still axis-0 2.6 02
still hat-6 0.4 03
still pov 3.52 04
still j-12 1.6 05
still look-14 2.21 06
still order-abc 0.48 07
still cup 3.1 08
still street 0.94 09
still dodge 2.5 10
ffmpeg -nostdin -v error -y -i public/clips/horizon.mp4 -vf 'fps=1.3,scale=160:90,tile=10x1' -frames:v 1 -q:v 3 public/stills/strip.jpg
