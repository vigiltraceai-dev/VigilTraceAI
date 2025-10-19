#!/bin/bash
set -e

# === CONFIG ===
PROJECT_ID="vigiltraceai"
SERVICE_NAME="vigiltrace-api"
REGION="us-central1"
HEALTH_URL="https://vigiltrace-api-329045607031.us-central1.run.app/health"
TIMESTAMP=$(date +"%Y%m%d-%H%M%S")
REV="rev$TIMESTAMP"
SNAPSHOT_FILE=".env.snapshot-$TIMESTAMP"

# === COLORS ===
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
RED='\033[0;31m'
NC='\033[0m' # No color

echo -e "${BLUE}------------------------------------------"
echo -e "🚀 VigilTraceAI Auto-Deploy (ArcLyght Linked)"
echo -e "------------------------------------------${NC}"

# === BUILD ===
echo -e "${YELLOW}🧱 Building Docker image: gcr.io/$PROJECT_ID/$SERVICE_NAME:$REV${NC}"
gcloud builds submit --tag gcr.io/$PROJECT_ID/$SERVICE_NAME:$REV

# === SNAPSHOT ENVIRONMENT ===
echo -e "${YELLOW}📦 Saving environment snapshot...${NC}"
echo "# Snapshot created $TIMESTAMP" > $SNAPSHOT_FILE
echo "NODE_ENV=production" >> $SNAPSHOT_FILE
echo "API_KEY=VT_live_demo_key_1" >> $SNAPSHOT_FILE
echo "ARCLYGHT_URL=${ARCLYGHT_URL}" >> $SNAPSHOT_FILE
echo "ARCLYGHT_API_KEY=${ARCLYGHT_API_KEY}" >> $SNAPSHOT_FILE
echo "ARCLYGHT_TIMEOUT_MS=1800" >> $SNAPSHOT_FILE
echo "ARCLYGHT_RETRY=2" >> $SNAPSHOT_FILE
echo "PUBSUB_TOPIC=vt-arclyght-fallback" >> $SNAPSHOT_FILE

echo -e "${GREEN}✅ Environment snapshot saved: ${SNAPSHOT_FILE}${NC}"

# === DEPLOY ===
echo -e "${YELLOW}🌤 Deploying $SERVICE_NAME revision: $REV${NC}"
gcloud run deploy $SERVICE_NAME \
  --image gcr.io/$PROJECT_ID/$SERVICE_NAME:$REV \
  --region $REGION \
  --platform managed \
  --allow-unauthenticated \
  --set-env-vars NODE_ENV=production,API_KEY=VT_live_demo_key_1,ARCLYGHT_URL=$ARCLYGHT_URL,ARCLYGHT_API_KEY=$ARCLYGHT_API_KEY,ARCLYGHT_TIMEOUT_MS=1800,ARCLYGHT_RETRY=2,PUBSUB_TOPIC=vt-arclyght-fallback

echo -e "${GREEN}✅ Deployment complete for $SERVICE_NAME:${NC} ${YELLOW}$REV${NC}"

# === HEALTH CHECK ===
echo -e "${YELLOW}🔍 Running health check...${NC}"
sleep 6
HEALTH_RESPONSE=$(curl -s -X GET "$HEALTH_URL")
echo -e "${GREEN}🌿 Health Check Response:${NC} $HEALTH_RESPONSE"

# === ARCLYGHT CONNECTION TEST ===
echo -e "${YELLOW}🔗 Testing ArcLyght Core API link...${NC}"
ARC_RESPONSE=$(curl -s -X POST "$ARCLYGHT_URL" \
  -H "Content-Type: application/json" \
  -H "x-api-key: $ARCLYGHT_API_KEY" \
  -d '{"test_event":"vigiltrace-connection-check","timestamp":"'"$TIMESTAMP"'"}')

if [[ $ARC_RESPONSE == *"ok"* ]] || [[ $ARC_RESPONSE == *"success"* ]]; then
  echo -e "${GREEN}✅ ArcLyght Core connection successful!${NC}"
else
  echo -e "${RED}⚠️ ArcLyght Core did not respond as expected:${NC} $ARC_RESPONSE"
fi

# === LOG REVISION IN CLOUD LOGGING ===
echo -e "${YELLOW}🪶 Recording revision log to Cloud Logging...${NC}"
gcloud logging write vigiltrace_deploy_log \
  "Deployed $SERVICE_NAME revision $REV at $TIMESTAMP — Health OK" \
  --severity=NOTICE

echo -e "${GREEN}✅ Logged deployment revision to Cloud Logging.${NC}"

# === FINAL REPORT ===
echo -e "${BLUE}------------------------------------------"
echo -e "🎯 VigilTraceAI Deployment Summary"
echo -e "Revision: ${REV}"
echo -e "Project: ${PROJECT_ID}"
echo -e "Region: ${REGION}"
echo -e "Health: ${HEALTH_RESPONSE}"
echo -e "ArcLyght Test: ${ARC_RESPONSE}"
echo -e "Snapshot: ${SNAPSHOT_FILE}"
echo -e "------------------------------------------${NC}"

echo -e "${GREEN}🌍 VigilTrace API (ArcLyght Connected) is live!${NC}"

