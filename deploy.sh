#!/bin/bash
DEPLOYMENT_ID="AKfycbw12VsyyAP5YigIkagxkfs7Blcogs24lu7_X76wKKuQ9BWOLhF6La0eLpWA1B5amqMG"
MSG=${1:-"Mise à jour"}

clasp push
clasp deploy --deploymentId "$DEPLOYMENT_ID" -d "$MSG"
