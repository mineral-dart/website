docker stack deploy -c docker-stack.yml mon-bot
docker service logs -f mon-bot_bot
