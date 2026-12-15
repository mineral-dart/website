docker build -t registry.example.com/my-bot:1.0.1 .
docker push registry.example.com/my-bot:1.0.1
docker service update --with-registry-auth --image registry.example.com/my-bot:1.0.1 my-bot_bot
