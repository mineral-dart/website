docker stack deploy --with-registry-auth -c docker-stack.yml my-bot
docker service logs -f my-bot_bot
