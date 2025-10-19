
# VigilTrace API — Cloud Run Deployment Kit

## Enable services
```bash
gcloud services enable run.googleapis.com cloudbuild.googleapis.com secretmanager.googleapis.com
```

## Build & deploy with Cloud Build
```bash
gcloud builds submit --config cloudbuild.yaml --substitutions=_REGION=us-central1,_SERVICE=vigiltrace-api
```

## Secrets (API_KEYS)
```bash
gcloud secrets create API_KEYS --replication-policy="automatic"
echo -n "VT_live_demo_key_1,VT_live_demo_key_2" | gcloud secrets versions add API_KEYS --data-file=-
gcloud run services update vigiltrace-api --region us-central1 --set-secrets=API_KEYS=API_KEYS:latest
```

## Firebase Hosting rewrite to Cloud Run
Add to firebase.json:
```json
{
  "hosting": {
    "rewrites": [
      { "source": "/v1/**", "run": { "serviceId": "vigiltrace-api", "region": "us-central1" } },
      { "source": "/developer-hub", "destination": "/developer-hub.html" }
    ]
  }
}
```

## Test
```bash
curl -s https://<CLOUD-RUN-URL>/v1/scan-message  -H "x-api-key: VT_live_demo_key_1"  -H "Content-Type: application/json"  -d '{ "message_text": "hey beautiful, quick favor…" }'

# VigilTraceAI
Core VigilTrace AI Engine – powered by ArcLyght Core, enabling digital identity security and fraud prevention.

