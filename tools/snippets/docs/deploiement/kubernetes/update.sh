kubectl set image deployment/mon-bot bot=registry.example.com/mon-bot:1.0.1
kubectl rollout status deployment/mon-bot
