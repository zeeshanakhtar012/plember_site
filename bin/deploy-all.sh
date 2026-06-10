#!/bin/bash
# Vercel deployment script for all 50 sites
# Prerequisites: vercel CLI installed (npm i -g vercel) and logged in
#
# Usage:
#   ./bin/deploy-all.sh              # Deploy all 50 sites
#   ./bin/deploy-all.sh <site-id>    # Deploy a single site

SITES=(
  "ruhrpottfix:ruhrpottfix.de"
  "kanalkoenig:kanalkoenig.ruhrpottfix.de"
  "rohrprofis:rohrprofis.ruhrpottfix.de"
  "abflussaktiv:abflussaktiv.ruhrpottfix.de"
  "drainmaster:drainmaster.ruhrpottfix.de"
  "rohrclean:rohrclean.ruhrpottfix.de"
  "pipehero:pipehero.ruhrpottfix.de"
  "abflussnotdienst:abflussnotdienst.ruhrpottfix.de"
  "rohrexpress:rohrexpress.ruhrpottfix.de"
  "kanalservice:kanalservice.ruhrpottfix.de"
  "rohrfix:rohrfix.ruhrpottfix.de"
  "drainpro:drainpro.ruhrpottfix.de"
  "rohrmeister:rohrmeister.ruhrpottfix.de"
  "abflusskoenig:abflusskoenig.ruhrpottfix.de"
  "kanalexpress:kanalexpress.ruhrpottfix.de"
  "drainprofi:drainprofi.ruhrpottfix.de"
  "kanalmeister:kanalmeister.ruhrpottfix.de"
  "rohrspezialist:rohrspezialist.ruhrpottfix.de"
  "abflussprofi:abflussprofi.ruhrpottfix.de"
  "drainhero:drainhero.ruhrpottfix.de"
  "pipeguard:pipeguard.ruhrpottfix.de"
  "flowmaster:flowmaster.ruhrpottfix.de"
  "klempnermeister:klempnermeister.ruhrpottfix.de"
  "rohrwaerter:rohrwaerter.ruhrpottfix.de"
  "wasserretter:wasserretter.ruhrpottfix.de"
  "rohrhammer:rohrhammer.ruhrpottfix.de"
  "abflussprofi24:abflussprofi24.ruhrpottfix.de"
  "kanalraeuber:kanalraeuber.ruhrpottfix.de"
  "rohrfeger:rohrfeger.ruhrpottfix.de"
  "drainhauer:drainhauer.ruhrpottfix.de"
  "gruenrohr:gruenrohr.ruhrpottfix.de"
  "naturrohr:naturrohr.ruhrpottfix.de"
  "oekorohr:oekorohr.ruhrpottfix.de"
  "biokanalservice:biokanalservice.ruhrpottfix.de"
  "gruenekanal:gruenekanal.ruhrpottfix.de"
  "luxrohr:luxrohr.ruhrpottfix.de"
  "edelrohr:edelrohr.ruhrpottfix.de"
  "vipkanal:vipkanal.ruhrpottfix.de"
  "adelsrohr:adelsrohr.ruhrpottfix.de"
  "kavaliersrohr:kavaliersrohr.ruhrpottfix.de"
  "sonnenrohr:sonnenrohr.ruhrpottfix.de"
  "warmwasser:warmwasser.ruhrpottfix.de"
  "heimrohr:heimrohr.ruhrpottfix.de"
  "hausdrain:hausdrain.ruhrpottfix.de"
  "behaglichrohr:behaglichrohr.ruhrpottfix.de"
  "cityrohr:cityrohr.ruhrpottfix.de"
  "prokanal:prokanal.ruhrpottfix.de"
  "businessrohr:businessrohr.ruhrpottfix.de"
  "firmenrohr:firmenrohr.ruhrpottfix.de"
  "gewerberohr:gewerberohr.ruhrpottfix.de"
)

deploy_site() {
  local id="$1"
  local domain="$2"
  local project="klempner-${id}"

  echo "=== Deploying $id → $domain ==="

  # Create or update the Vercel project
  vercel project add "$project" --scope=personal 2>/dev/null || true

  # Link the project to this repo
  vercel link --project "$project" --yes 2>/dev/null || true

  # Set the environment variable
  echo "Setting NEXT_PUBLIC_SITE_ID=$id"
  echo "$id" | vercel env add NEXT_PUBLIC_SITE_ID production --yes --project "$project" 2>/dev/null || \
    vercel env add NEXT_PUBLIC_SITE_ID production --yes 2>/dev/null || true

  # Deploy
  NEXT_PUBLIC_SITE_ID="$id" vercel deploy --prod --yes

  echo "=== $id deployed at https://$domain ==="
  echo ""
}

if [ -n "$1" ]; then
  for site in "${SITES[@]}"; do
    id="${site%%:*}"
    if [ "$id" = "$1" ]; then
      domain="${site#*:}"
      deploy_site "$id" "$domain"
      exit 0
    fi
  done
  echo "Unknown site: $1"
  exit 1
fi

for site in "${SITES[@]}"; do
  id="${site%%:*}"
  domain="${site#*:}"
  deploy_site "$id" "$domain"
done

echo ""
echo "=== All sites deployed! ==="
