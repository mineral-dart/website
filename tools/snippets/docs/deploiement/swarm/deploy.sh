docker stack deploy --with-registry-auth -c docker-stack.yml mon-bot
docker service logs -f mon-bot_bot
