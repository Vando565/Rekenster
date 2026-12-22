#!/bin/sh
# Bouwt index.html uit de losse delen in parts/
cd "$(dirname "$0")"
cat parts/01_head.html \
    parts/02_schermen.html \
    parts/03_kern.js \
    parts/04_getalbeeld.js \
    parts/05_pop.js \
    parts/05b_monster.js \
    parts/05c_raket.js \
    parts/06_winkelwaren.js \
    parts/07_rekenmotor.js \
    parts/08_modi.js \
    parts/09_studio.js \
    parts/10_ouders.js \
    parts/11_slot.html > index.html
sed -i "s/@BOUWSTEMPEL@/$(date +%Y%m%d-%H%M%S)/" index.html
echo "index.html gebouwd: $(wc -c < index.html) bytes"
