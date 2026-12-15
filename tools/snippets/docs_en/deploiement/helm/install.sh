kubectl create secret generic my-bot-token --from-literal=TOKEN='your_token'
helm install my-bot ./my-bot --set existingSecret=my-bot-token
