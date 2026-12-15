kubectl set image deployment/my-bot bot=registry.example.com/my-bot:1.0.1
kubectl rollout status deployment/my-bot
