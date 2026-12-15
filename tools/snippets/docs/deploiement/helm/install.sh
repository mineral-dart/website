kubectl create secret generic mon-bot-token --from-literal=TOKEN='votre_token'
helm install mon-bot ./mon-bot --set existingSecret=mon-bot-token
