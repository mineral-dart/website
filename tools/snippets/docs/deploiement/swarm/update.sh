docker build -t registry.example.com/mon-bot:1.0.1 .
docker push registry.example.com/mon-bot:1.0.1
docker service update --image registry.example.com/mon-bot:1.0.1 mon-bot_bot
