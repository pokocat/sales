#!/bin/bash
# Emergency fix script for MiniAgentPurchase.tsx

FILE="components/miniapp/MiniAgentPurchase.tsx"
BACKUP="${FILE}.corrupted.bak"

echo "🚨 Emergency fix for corrupted file"
echo "Creating backup at: $BACKUP"
cp "$FILE" "$BACKUP"

echo "Removing corrupted lines 2224-2575..."
sed -i '2224,2575d' "$FILE"

echo "✅ Done! File has been fixed."
echo "Backup saved at: $BACKUP"
echo ""
echo "Lines removed: 352"
echo "If this doesn't work, restore from backup: cp $BACKUP $FILE"
