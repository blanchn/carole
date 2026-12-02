#!/bin/bash
DEPLOYMENT_ID="AKfycbw12VsyyAP5YigIkagxkfs7Blcogs24lu7_X76wKKuQ9BWOLhF6La0eLpWA1B5amqMG"
MSG=${1:-"Mise à jour"}

AUTH_FLAG=""
if [ -f ".clasprc.json" ]; then
  AUTH_FLAG="-A .clasprc.json"
fi

clasp $AUTH_FLAG deploy --deploymentId "$DEPLOYMENT_ID" -d "$MSG"
